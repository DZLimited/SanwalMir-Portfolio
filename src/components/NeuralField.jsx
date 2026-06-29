import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const VIOLET = new THREE.Color('#7C5CFC')
const CYAN = new THREE.Color('#39E6E0')
const DIM = new THREE.Color('#2A2F52')

// Build a layered neural-net topology: layers of nodes, each connected to several in the next layer
function buildNetwork() {
  const layerSizes = [5, 8, 10, 8, 5]
  const layerSpacing = 2.6
  const nodes = []
  const edges = []

  layerSizes.forEach((size, li) => {
    const x = (li - (layerSizes.length - 1) / 2) * layerSpacing
    for (let i = 0; i < size; i++) {
      const y = (i - (size - 1) / 2) * 0.62
      const z = (Math.random() - 0.5) * 0.9
      nodes.push({ pos: [x, y, z], layer: li })
    }
  })

  let offsetA = 0
  for (let li = 0; li < layerSizes.length - 1; li++) {
    const sizeA = layerSizes[li]
    const sizeB = layerSizes[li + 1]
    const offsetB = offsetA + sizeA
    for (let a = 0; a < sizeA; a++) {
      const connections = 2 + Math.floor(Math.random() * 2)
      for (let c = 0; c < connections; c++) {
        const b = Math.floor(Math.random() * sizeB)
        edges.push([offsetA + a, offsetB + b])
      }
    }
    offsetA += sizeA
  }

  return { nodes, edges }
}

function Network() {
  const groupRef = useRef()
  const { nodes, edges } = useMemo(buildNetwork, [])

  const nodePositions = useMemo(() => {
    const arr = new Float32Array(nodes.length * 3)
    nodes.forEach((n, i) => {
      arr[i * 3] = n.pos[0]
      arr[i * 3 + 1] = n.pos[1]
      arr[i * 3 + 2] = n.pos[2]
    })
    return arr
  }, [nodes])

  const nodeColors = useMemo(() => new Float32Array(nodes.length * 3), [nodes])

  const linePositions = useMemo(() => {
    const arr = new Float32Array(edges.length * 2 * 3)
    edges.forEach(([a, b], i) => {
      arr[i * 6] = nodes[a].pos[0]
      arr[i * 6 + 1] = nodes[a].pos[1]
      arr[i * 6 + 2] = nodes[a].pos[2]
      arr[i * 6 + 3] = nodes[b].pos[0]
      arr[i * 6 + 4] = nodes[b].pos[1]
      arr[i * 6 + 5] = nodes[b].pos[2]
    })
    return arr
  }, [nodes, edges])

  const lineColors = useMemo(() => new Float32Array(edges.length * 2 * 3), [edges])

  // pulse travelers: each pulse rides one edge, looping
  const pulses = useMemo(
    () =>
      edges.map((e, i) => ({
        edge: e,
        offset: Math.random(),
        speed: 0.25 + Math.random() * 0.25,
        active: Math.random() > 0.4,
      })),
    [edges]
  )
  const pulseGeomRef = useRef()
  const pulsePositions = useMemo(() => new Float32Array(pulses.length * 3), [pulses])

  const nodesRef = useRef()
  const linesRef = useRef()
  const pulsePointsRef = useRef()

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime

    // gentle whole-network rotation, responsive to pointer
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.06) * 0.1 + state.pointer.x * 0.18
      groupRef.current.rotation.x = state.pointer.y * 0.08
    }

    // node color: idle dim, brighten on a slow traveling "activation wave" by layer
    const nodeColAttr = nodesRef.current.geometry.attributes.color
    nodes.forEach((n, i) => {
      const wave = Math.sin(t * 0.8 - n.layer * 0.9) * 0.5 + 0.5
      const flicker = Math.sin(t * 3 + i * 1.7) * 0.15
      const intensity = Math.max(0, Math.min(1, wave * 0.8 + flicker))
      const c = DIM.clone().lerp(n.layer % 2 === 0 ? VIOLET : CYAN, 0.35 + intensity * 0.65)
      nodeColAttr.array[i * 3] = c.r
      nodeColAttr.array[i * 3 + 1] = c.g
      nodeColAttr.array[i * 3 + 2] = c.b
    })
    nodeColAttr.needsUpdate = true

    // edges: dim static base color
    const lineColAttr = linesRef.current.geometry.attributes.color
    for (let i = 0; i < edges.length * 2; i++) {
      lineColAttr.array[i * 3] = DIM.r
      lineColAttr.array[i * 3 + 1] = DIM.g
      lineColAttr.array[i * 3 + 2] = DIM.b
    }
    lineColAttr.needsUpdate = true

    // pulses traveling along their edge
    const pulsePosAttr = pulsePointsRef.current.geometry.attributes.position
    const pulseColAttr = pulsePointsRef.current.geometry.attributes.color
    pulses.forEach((p, i) => {
      if (!p.active) {
        pulsePosAttr.array[i * 3] = 9999
        pulsePosAttr.array[i * 3 + 1] = 9999
        pulsePosAttr.array[i * 3 + 2] = 9999
        return
      }
      p.offset = (p.offset + delta * p.speed) % 1
      const [a, b] = p.edge
      const na = nodes[a].pos
      const nb = nodes[b].pos
      const x = na[0] + (nb[0] - na[0]) * p.offset
      const y = na[1] + (nb[1] - na[1]) * p.offset
      const z = na[2] + (nb[2] - na[2]) * p.offset
      pulsePosAttr.array[i * 3] = x
      pulsePosAttr.array[i * 3 + 1] = y
      pulsePosAttr.array[i * 3 + 2] = z
      const c = VIOLET.clone().lerp(CYAN, p.offset)
      pulseColAttr.array[i * 3] = c.r
      pulseColAttr.array[i * 3 + 1] = c.g
      pulseColAttr.array[i * 3 + 2] = c.b
    })
    pulsePosAttr.needsUpdate = true
    pulseColAttr.needsUpdate = true
  })

  return (
    <group ref={groupRef}>
      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
          <bufferAttribute attach="attributes-color" args={[lineColors, 3]} />
        </bufferGeometry>
        <lineBasicMaterial vertexColors transparent opacity={0.35} />
      </lineSegments>

      <points ref={nodesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[nodePositions, 3]} />
          <bufferAttribute attach="attributes-color" args={[nodeColors, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.16} vertexColors sizeAttenuation transparent opacity={0.95} depthWrite={false} />
      </points>

      <points ref={pulsePointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[pulsePositions, 3]} />
          <bufferAttribute attach="attributes-color" args={[new Float32Array(pulses.length * 3), 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.1} vertexColors sizeAttenuation transparent opacity={1} depthWrite={false} />
      </points>
    </group>
  )
}

export default function NeuralField() {
  return (
    <Canvas
      camera={{ position: [0, 0, 9], fov: 42 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
      style={{ position: 'absolute', inset: 0 }}
    >
      <Network />
    </Canvas>
  )
}
