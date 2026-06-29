import {
  SiPython,
  SiFastapi,
  SiPostgresql,
  SiFlask,
  SiDocker,
  SiSelenium,
  SiScrapy,
  SiPandas,
  SiNumpy,
  SiScikitlearn,
  SiTensorflow,
  SiPytorch,
  SiSpacy,
  SiOpenai,
  SiMysql,
  SiFlutter,
} from 'react-icons/si'
import { Database, TestTube2, Bot as BotIcon, Workflow, Clock, Network, Webhook } from 'lucide-react'

// Brand-accurate colors per official logo guidelines.
// Icons with no Simple-Icons brand mark fall back to a lucide glyph tinted with our theme accent.
const TECH_ICON_MAP = {
  Python: { Icon: SiPython, color: '#3776AB' },
  FastAPI: { Icon: SiFastapi, color: '#009688' },
  PostgreSQL: { Icon: SiPostgresql, color: '#4169E1' },
  'SQL Server': { Icon: Database, color: '#CC2927' },
  Flask: { Icon: SiFlask, color: '#FFFFFF' },
  Flutter: { Icon: SiFlutter, color: '#02569B' },
  Docker: { Icon: SiDocker, color: '#2496ED' },
  Selenium: { Icon: SiSelenium, color: '#43B02A' },
  Scrapy: { Icon: SiScrapy, color: '#60A839' },
  BeautifulSoup: { Icon: Workflow, color: '#39E6E0' },
  Playwright: { Icon: TestTube2, color: '#2EAD33' },
  aiohttp: { Icon: Workflow, color: '#2C5BB4' },
  Pandas: { Icon: SiPandas, color: '#150458', dark: true },
  NumPy: { Icon: SiNumpy, color: '#4DABCF' },
  'Scikit-learn': { Icon: SiScikitlearn, color: '#F7931E' },
  TensorFlow: { Icon: SiTensorflow, color: '#FF6F00' },
  PyTorch: { Icon: SiPytorch, color: '#EE4C2C' },
  SpaCy: { Icon: SiSpacy, color: '#09A3D5' },
  NLTK: { Icon: BotIcon, color: '#39E6E0' },
  Transformers: { Icon: SiOpenai, color: '#39E6E0' },
  // concept tags used in project/service pills — theme-tinted, not brand-colored
  'Web Scraping': { Icon: Workflow, color: '#39E6E0' },
  'Cron Jobs': { Icon: Clock, color: '#7C5CFC' },
  'Cron Pipelines': { Icon: Clock, color: '#7C5CFC' },
  'Cron Automation': { Icon: Clock, color: '#7C5CFC' },
  'Data Pipelines': { Icon: Network, color: '#39E6E0' },
  'Async Pipelines': { Icon: Network, color: '#39E6E0' },
  'AI Pipelines': { Icon: Network, color: '#7C5CFC' },
  'REST APIs': { Icon: Webhook, color: '#7C5CFC' },
}

export default function TechIcon({ name, size = 16 }) {
  const entry = TECH_ICON_MAP[name]
  if (!entry) return null
  const { Icon, color } = entry
  return <Icon size={size} style={{ color }} aria-hidden="true" />
}

export { TECH_ICON_MAP }
