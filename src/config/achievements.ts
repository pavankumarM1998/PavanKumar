import type { Certification, Metric } from '../types.ts'

/** Only figures stated in the resume. Each one names where it comes from. */
export const metrics: Metric[] = [
  { value: 100, suffix: '+', label: 'Power BI reports supported', source: 'KPMG' },
  { value: 58, suffix: '', label: 'live reports migrated across DEV, TEST and PROD', source: 'KPMG' },
  { value: 10, suffix: 'M+', label: 'healthcare records processed', source: 'Cognizant' },
  { value: 15, suffix: '+', label: 'interactive dashboards delivered', source: 'Cognizant' },
  { value: 50, suffix: 'K+', label: 'financial transactions analyzed each month', source: 'Happay' },
  { value: 20, suffix: '+', label: 'recurring reports standardized', source: 'Happay' },
]

export const certifications: Certification[] = [
  { name: 'Fabric Data Engineer Associate', issuer: 'Microsoft', code: 'DP-700', href: 'https://learn.microsoft.com/credentials/certifications/fabric-data-engineer-associate/' },
  { name: 'Power BI Data Analyst Associate', issuer: 'Microsoft', code: 'PL-300', href: 'https://learn.microsoft.com/credentials/certifications/data-analyst-associate/' },
  { name: 'Power BI Data Analytics for All Levels 3.0', issuer: 'Codebasics', code: 'CB-49-579515', href: 'https://codebasics.io/certificate/CB-49-579515' },
  { name: 'SQL Beginner to Advanced', issuer: 'Codebasics', code: 'CB-50-579515', href: 'https://codebasics.io/certificate/CB-50-579515' },
  { name: 'Excel: Mother of Business Intelligence', issuer: 'Codebasics', code: 'CB-51-579515', href: 'https://codebasics.io/certificate/CB-51-579515' },
]
