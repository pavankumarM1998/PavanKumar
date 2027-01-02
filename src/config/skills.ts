import type { SkillCategory } from '../types.ts'

const veyro = { label: 'Veyro', slug: 'veyro' }
const c360 = { label: 'Customer 360 CDC', slug: 'customer-360' }
const fraud = { label: 'Fraud detection', slug: 'fraud-detection' }
const bi360 = { label: 'Business Insights 360', slug: 'business-insights-360' }
const adf = { label: 'Azure Data Factory pipelines', slug: 'adf-pipelines' }
const pitch = { label: 'PitchXI', slug: 'pitchxi' }
const kpmg = { label: 'KPMG' }
const cognizant = { label: 'Cognizant' }
const happay = { label: 'Happay' }

export const skillCategories: SkillCategory[] = [
  {
    id: 'bi', name: 'Business Intelligence', color: '#00D5FF',
    skills: [
      { name: 'Power BI', related: ['DAX', 'Power Query', 'Tabular Models', 'Microsoft Fabric', 'Databricks'], usedIn: [kpmg, cognizant, veyro, bi360] },
      { name: 'DAX', related: ['Power BI', 'Tabular Models'], usedIn: [kpmg, cognizant, veyro, bi360] },
      { name: 'Tableau', related: ['Power BI'], usedIn: [] },
    ],
  },
  {
    id: 'de', name: 'Data Engineering', color: '#246BFD',
    skills: [
      { name: 'Databricks', related: ['PySpark', 'Python', 'Power BI', 'ETL'], usedIn: [veyro, c360, fraud] },
      { name: 'Microsoft Fabric', related: ['Power BI', 'PySpark', 'ETL'], usedIn: [kpmg] },
      { name: 'PySpark', related: ['Databricks', 'Python', 'Microsoft Fabric'], usedIn: [kpmg, veyro, c360, fraud] },
      { name: 'Delta Lake', related: ['Databricks', 'PySpark'], usedIn: [veyro, c360, fraud] },
      { name: 'Azure Data Factory', related: ['ETL', 'SQL Server'], usedIn: [kpmg, cognizant, adf] },
      { name: 'SSIS', related: ['ETL', 'SQL Server'], usedIn: [] },
      { name: 'ETL', related: ['Databricks', 'SSIS', 'Azure Data Factory', 'Microsoft Fabric'], usedIn: [cognizant, veyro, c360, adf] },
    ],
  },
  {
    id: 'db', name: 'Database', color: '#8B5CF6',
    skills: [
      { name: 'SQL Server', related: ['T-SQL', 'SSIS', 'Schema Design', 'Azure Data Factory'], usedIn: [kpmg, cognizant] },
      { name: 'Oracle', related: ['PL/SQL'], usedIn: [kpmg] },
      { name: 'MySQL', related: ['Schema Design'], usedIn: [bi360] },
      { name: 'T-SQL', related: ['SQL Server'], usedIn: [cognizant, happay] },
      { name: 'PL/SQL', related: ['Oracle'], usedIn: [] },
    ],
  },
  {
    id: 'model', name: 'Data Modeling', color: '#38BDF8',
    skills: [
      { name: 'Tabular Models', related: ['DAX', 'Power BI'], usedIn: [kpmg, veyro, bi360] },
      { name: 'Schema Design', related: ['SQL Server', 'MySQL', 'Tabular Models'], usedIn: [kpmg, cognizant, veyro, bi360] },
      { name: 'Power Query', related: ['Power BI'], usedIn: [kpmg, cognizant, bi360] },
    ],
  },
  {
    id: 'prog', name: 'Programming', color: '#22D3EE',
    skills: [
      { name: 'Python', related: ['Pandas', 'NumPy', 'PySpark', 'Databricks'], usedIn: [kpmg, cognizant, veyro, fraud, pitch] },
      { name: 'Pandas', related: ['Python', 'NumPy'], usedIn: [cognizant] },
      { name: 'FastAPI', related: ['Python', 'Databricks'], usedIn: [veyro, fraud] },
      { name: 'NumPy', related: ['Python', 'Pandas'], usedIn: [cognizant] },
    ],
  },
  {
    id: 'ai', name: 'AI and Development', color: '#A78BFA',
    skills: [
      { name: 'ChatGPT', related: ['Claude'], usedIn: [] },
      { name: 'Claude', related: ['ChatGPT', 'VS Code'], usedIn: [] },
      { name: 'MLflow', related: ['Databricks', 'Python'], usedIn: [fraud] },
      { name: 'GitHub', related: ['VS Code'], usedIn: [kpmg, veyro, c360, fraud, pitch] },
      { name: 'VS Code', related: ['GitHub', 'Claude', 'Python'], usedIn: [] },
    ],
  },
]
