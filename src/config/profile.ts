/** Personal details, links and file paths. Everything about identity is changed here. */
export const site = {
  /** The public address. Links, previews and the sitemap follow it, so change it here when the repository is renamed. */
  url: 'https://pavankumarm1998.github.io/PavanKumar-Portfolio/',
  title: 'Pavan Kumar | Data Engineering, BI and AI Portfolio',
  description:
    'Pavan Kumar is a Power BI developer and data engineer in Bengaluru with 7+ years of experience in SQL, Power BI, Microsoft Fabric, Databricks and Python.',
}

export const profile = {
  brand: 'PAVAN KUMAR',
  name: 'M Pavan Kumar',
  role: 'Consultant – Power BI Developer',
  company: 'KPMG',
  location: 'Bengaluru, India',
  email: 'pavankumar.m1432@gmail.com',
  linkedin: 'https://www.linkedin.com/in/pavankumar-data-analyst',
  github: 'https://github.com/pavankumarM1998',
  availability: 'Open to new conversations',
  photo: { src: 'images/pavan.webp', width: 720, height: 960 },
  /** To use another file, replace the PDF in public/resume or change this path. */
  resume: 'resume/Pavan-Kumar-Resume.pdf',
  education: 'B.Tech in Computer Science and Engineering, JNTU Anantapur, 2015 – 2019',
}

/**
 * Contact form. Without an endpoint the form opens the visitor's own email app.
 * With one (for example a Formspree form URL) it sends the message directly.
 * Form endpoints are public addresses. Never put an API key here.
 */
export const contact: { endpoint: string | null } = { endpoint: null }

export const hero = {
  eyebrow: ['AI Engineering', 'Data Engineering', 'Business Intelligence'],
  heading: 'Turning Data Into Intelligence.',
  text: 'I build scalable data platforms, enterprise analytics solutions and intelligent applications that transform complex data into meaningful business outcomes.',
  facts: [
    { label: 'Now', value: 'Consultant – Power BI Developer at KPMG' },
    { label: 'Certified', value: 'Microsoft Fabric Data Engineer and Power BI Data Analyst' },
    { label: 'Experience', value: '7+ years in SQL, BI and data engineering' },
  ],
}

export const about = {
  heading: 'Beyond Data. Building Intelligence.',
  intro: [
    'I am a Power BI developer and data engineer with 7+ years of experience. I work on the layer between raw data and the people who decide with it: SQL, pipelines, semantic models and the reports on top.',
    'I spent more than four years on US healthcare data at Cognizant, and I now build enterprise reporting at KPMG. In my own time I build data platforms on Databricks and apps that use AI.',
  ],
  cards: [
    { icon: 'chart' as const, title: 'Career focus', text: 'Semantic models and Power BI reporting, moving further into data engineering with Databricks, Microsoft Fabric and PySpark.' },
    { icon: 'shield' as const, title: 'Engineering philosophy', text: 'A number is only useful when people trust it. I build validation and reconciliation into the pipeline, so mistakes are caught before a report is opened.' },
    { icon: 'sparkles' as const, title: 'Technical interests', text: 'Conversational analytics with Genie, generative AI inside real products, and streaming data that stays simple to run.' },
  ],
  domains: [
    { name: 'Healthcare', text: 'Claims, eligibility, benefits and provider data' },
    { name: 'Banking', text: 'SQL and reporting on Oracle and SQL Server' },
    { name: 'Business intelligence', text: 'DAX, semantic models and Power BI delivery' },
    { name: 'Data engineering', text: 'Databricks, Fabric, Data Factory and PySpark' },
  ],
}
