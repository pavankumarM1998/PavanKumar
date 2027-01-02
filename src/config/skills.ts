import type { SkillCategory } from '../types.ts'

const veyro = { label: 'Veyro', slug: 'veyro' }
const c360 = { label: 'Customer 360 CDC', slug: 'customer-360' }
const fraud = { label: 'Fraud detection', slug: 'fraud-detection' }
const bi360 = { label: 'Business Insights 360', slug: 'business-insights-360' }
const adf = { label: 'Azure Data Factory pipelines', slug: 'adf-pipelines' }
const pitch = { label: 'PitchXI', slug: 'pitchxi' }
const shop = { label: 'ShopSphere', slug: 'shopsphere' }
const banking = { label: 'Banking BI', slug: 'banking-bi' }
const health = { label: 'Healthcare analytics', slug: 'healthcare-analytics' }
const kpmg = { label: 'KPMG' }
const cognizant = { label: 'Cognizant' }
const happay = { label: 'Happay' }

export const skillCategories: SkillCategory[] = [
  {
    id: 'bi', name: 'Business Intelligence', x: 20, y: 31, color: '#00D5FF',
    skills: [
      { name: 'Power BI', x: 8, y: 14, related: ['DAX', 'Power Query', 'Tabular Models', 'Microsoft Fabric', 'Databricks'], usedIn: [kpmg, cognizant, veyro, bi360] },
      { name: 'DAX', x: 23, y: 9, related: ['Power BI', 'Tabular Models'], usedIn: [kpmg, cognizant, veyro, bi360] },
      { name: 'Tableau', x: 7, y: 38, related: ['Power BI'], usedIn: [] },
    ],
  },
  {
    id: 'de', name: 'Data Engineering', x: 50, y: 24, color: '#246BFD',
    skills: [
      { name: 'Databricks', x: 38, y: 7, related: ['PySpark', 'Python', 'Power BI', 'ETL'], usedIn: [veyro, c360, fraud, shop] },
      { name: 'Microsoft Fabric', x: 53, y: 5, related: ['Power BI', 'PySpark', 'ETL'], usedIn: [kpmg] },
      { name: 'PySpark', x: 65, y: 16, related: ['Databricks', 'Python', 'Microsoft Fabric'], usedIn: [kpmg, veyro, c360, fraud] },
      { name: 'Delta Lake', x: 52, y: 37, related: ['Databricks', 'PySpark'], usedIn: [veyro, c360, fraud] },
      { name: 'Azure Data Factory', x: 37, y: 38, related: ['ETL', 'SQL Server'], usedIn: [kpmg, cognizant, adf] },
      { name: 'SSIS', x: 34, y: 22, related: ['ETL', 'SQL Server'], usedIn: [] },
      { name: 'ETL', x: 63, y: 38, related: ['Databricks', 'SSIS', 'Azure Data Factory', 'Microsoft Fabric'], usedIn: [cognizant, veyro, c360, adf] },
    ],
  },
  {
    id: 'db', name: 'Database', x: 80, y: 31, color: '#8B5CF6',
    skills: [
      { name: 'SQL Server', x: 78, y: 9, related: ['T-SQL', 'SSIS', 'Schema Design', 'Azure Data Factory'], usedIn: [kpmg, banking] },
      { name: 'Oracle', x: 92, y: 15, related: ['PL/SQL'], usedIn: [kpmg, banking] },
      { name: 'MySQL', x: 94, y: 31, related: ['Schema Design'], usedIn: [bi360] },
      { name: 'T-SQL', x: 91, y: 46, related: ['SQL Server'], usedIn: [cognizant, happay, health] },
      { name: 'PL/SQL', x: 77, y: 48, related: ['Oracle'], usedIn: [] },
    ],
  },
  {
    id: 'model', name: 'Data Modeling', x: 20, y: 70, color: '#38BDF8',
    skills: [
      { name: 'Tabular Models', x: 8, y: 58, related: ['DAX', 'Power BI'], usedIn: [kpmg, veyro, bi360] },
      { name: 'Schema Design', x: 8, y: 82, related: ['SQL Server', 'MySQL', 'Tabular Models'], usedIn: [kpmg, cognizant, veyro, bi360] },
      { name: 'Power Query', x: 24, y: 91, related: ['Power BI'], usedIn: [kpmg, cognizant, bi360] },
    ],
  },
  {
    id: 'prog', name: 'Programming', x: 50, y: 75, color: '#22D3EE',
    skills: [
      { name: 'Python', x: 40, y: 92, related: ['Pandas', 'NumPy', 'PySpark', 'Databricks'], usedIn: [kpmg, cognizant, veyro, fraud, pitch] },
      { name: 'Pandas', x: 54, y: 94, related: ['Python', 'NumPy'], usedIn: [cognizant] },
      { name: 'FastAPI', x: 36, y: 79, related: ['Python', 'Databricks'], usedIn: [veyro, fraud] },
      { name: 'NumPy', x: 65, y: 83, related: ['Python', 'Pandas'], usedIn: [cognizant] },
    ],
  },
  {
    id: 'ai', name: 'AI and Development', x: 80, y: 70, color: '#A78BFA',
    skills: [
      { name: 'ChatGPT', x: 92, y: 60, related: ['Claude'], usedIn: [] },
      { name: 'Claude', x: 94, y: 76, related: ['ChatGPT', 'VS Code'], usedIn: [] },
      { name: 'MLflow', x: 66, y: 62, related: ['Databricks', 'Python'], usedIn: [fraud] },
      { name: 'GitHub', x: 87, y: 91, related: ['VS Code'], usedIn: [kpmg, veyro, c360, fraud, pitch] },
      { name: 'VS Code', x: 75, y: 92, related: ['GitHub', 'Claude', 'Python'], usedIn: [] },
    ],
  },
]
