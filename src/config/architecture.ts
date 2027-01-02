import type { ArchitectureStage } from '../types.ts'

/** The data engineering lifecycle. Each example is taken from the Veyro project. */
export const stages: ArchitectureStage[] = [
  {
    name: 'Data sources', icon: 'database',
    purpose: 'Where the data starts: databases, files, APIs and events.',
    activities: ['Agree what each source means', 'Find who owns it and how often it changes'],
    tools: ['SQL Server', 'Oracle', 'JSON and CSV files', 'REST APIs'],
    example: 'A web app that books rides, plus JSON files with 2,000 past rides and six lookup lists.',
  },
  {
    name: 'Ingestion', icon: 'workflow',
    purpose: 'Brings new data in once, whether it arrives in batches or as events.',
    activities: ['Load only what is new', 'Start by itself when data arrives'],
    tools: ['Auto Loader', 'Azure Data Factory', 'Databricks Jobs'],
    example: 'A booking is saved as a file. The file starts a Databricks job, and Auto Loader reads it exactly once.',
  },
  {
    name: 'Bronze layer', icon: 'layers',
    purpose: 'Keeps the raw data as it arrived, so any later step can be rebuilt.',
    activities: ['Store the original text', 'Record the source file'],
    tools: ['Delta Lake', 'Unity Catalog'],
    example: 'Two ride tables and six lookup tables. Dropping the live table and running again reloaded every booking.',
  },
  {
    name: 'Silver layer', icon: 'filter',
    purpose: 'Turns raw records into clean, typed and unique rows.',
    activities: ['Remove duplicates', 'Set unreadable records aside', 'Add names from lookups'],
    tools: ['PySpark', 'Spark SQL'],
    example: 'The same ride sent twice counts once, and a booking that cannot be read goes to a quarantine table.',
  },
  {
    name: 'Gold layer', icon: 'star',
    purpose: 'Shapes the data for questions: facts, dimensions and history.',
    activities: ['Build a star schema', 'Keep changes as history', 'Reconcile with the source'],
    tools: ['Delta Lake', 'SCD Type 2', 'Reconciliation checks'],
    example: 'One fact table, six dimensions and 24 checks. Moving $10 between two rides was caught, although the total stayed equal.',
  },
  {
    name: 'Semantic model', icon: 'chart',
    purpose: 'Gives every metric one definition that all reports share.',
    activities: ['Define measures in DAX', 'Set relationships and hierarchies'],
    tools: ['Power BI', 'DAX', 'Power Query'],
    example: 'Seven reporting views feed a Power BI model with shared measures for rides, revenue and fares.',
  },
  {
    name: 'Power BI, Genie and AI', icon: 'sparkles',
    purpose: 'Puts answers in front of people, as reports or in conversation.',
    activities: ['Design reports for a decision', 'Test AI answers against known results'],
    tools: ['Power BI Service', 'Databricks Genie'],
    example: 'A 4-page report, and a Genie chat that scored 20 of 20 on its latest benchmark run.',
  },
]
