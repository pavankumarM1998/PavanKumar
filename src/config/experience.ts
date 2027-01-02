import type { Role } from '../types.ts'

export const roles: Role[] = [
  {
    company: 'KPMG',
    title: 'Consultant – Power BI Developer',
    start: 'Mar 2026',
    end: 'Present',
    location: 'Bengaluru, India',
    summary: 'Enterprise BI on SQL Server, Oracle, Power BI and Microsoft Fabric.',
    contributions: [
      'Build analytical models across 20+ datasets and tables with SQL Server, Oracle SQL, Power BI and Microsoft Fabric.',
      'Develop dimensional models and reusable semantic models with DAX and Power Query.',
      'Integrate, transform and validate data with SQL scripts, Azure Data Factory pipelines and Python/PySpark.',
      'Connect generative AI, retrieval-augmented generation (RAG) and AI-agent workflows to enterprise data pipelines.',
      'Use trend, correlation and regression analysis to find what drives performance.',
    ],
    achievements: [
      'Support 100+ Power BI reports and leadership dashboards.',
      'Coordinated 58 live report migrations across DEV, TEST and PROD with Git, GitHub and Azure DevOps.',
    ],
    tools: ['SQL Server', 'Oracle SQL', 'Power BI Desktop', 'Power BI Service', 'DAX', 'Power Query', 'Microsoft Fabric', 'Azure Data Factory', 'PySpark', 'Azure DevOps'],
  },
  {
    company: 'Cognizant',
    title: 'Product Specialist',
    start: 'Aug 2021',
    end: 'Mar 2026',
    location: 'Bengaluru, India',
    summary: 'Healthcare analytics: claims, eligibility, benefits and provider data.',
    contributions: [
      'Designed SQL datasets and data models for healthcare claims, member eligibility, benefits and provider information.',
      'Built interactive Power BI dashboards with DAX, Power Query, SQL and Python.',
      'Automated ETL workflows, data quality checks and reporting with Azure Data Factory, Python and SQL.',
      'Tuned queries with execution plans, indexing and stored procedure changes.',
    ],
    achievements: [
      'Processed 10M+ healthcare records for operational and business decisions.',
      'Delivered 15+ interactive Power BI dashboards.',
      'Improved query performance by up to 30% and data accuracy by up to 35%.',
      'Reduced manual reporting effort by up to 40%.',
    ],
    tools: ['SQL', 'Python', 'Power BI', 'DAX', 'Power Query', 'Azure Data Factory', 'ETL', 'Data modeling'],
  },
  {
    company: 'Happay',
    title: 'Customer Support Executive / SQL Developer',
    start: 'Jul 2019',
    end: 'May 2021',
    location: 'Bengaluru, India',
    summary: 'SQL reporting and reconciliation on financial transactions.',
    contributions: [
      'Wrote SQL with complex joins, CTEs, window functions, stored procedures and views.',
      'Replaced one-off extracts with reusable queries and structured data extracts.',
      'Validated and reconciled transaction data, and investigated exceptions.',
    ],
    achievements: [
      'Analyzed 50K+ financial transactions a month.',
      'Standardized 20+ recurring reports.',
      'Reduced manual reporting effort by up to 60%.',
    ],
    tools: ['SQL', 'Stored procedures', 'Window functions', 'Reconciliation', 'Excel'],
  },
]

/** Practices used across these roles, shown above the timeline. */
export const practices = [
  'SQL development', 'Oracle and SQL Server', 'Power BI Desktop and Service', 'DAX and Power Query', 'Import and DirectQuery',
  'Semantic models', 'ETL and data transformations', 'Enterprise reporting', 'Data modeling', 'Materialized views',
]
