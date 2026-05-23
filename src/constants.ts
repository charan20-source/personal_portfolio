/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Project {
  title: string;
  description: string;
  stack: string[];
  contextTag?: string;
}

export interface Bridge {
  to: string;
  context: string;
}

export interface DomainData {
  id: string;
  name: string;
  displayName?: string;
  color: string;
  tagline: string;
  hiringQuery: string;
  skills: string[];
  projects: Project[];
  internship?: {
    role: string;
    company: string;
    period: string;
    highlights: string[];
  };
  certifications: string[];
  whatIBring: string[];
  bridges?: Bridge[];
}

export const DOMAINS: DomainData[] = [
  {
    id: 'tech',
    name: 'Tech',
    displayName: 'AI / ML, Data',
    color: '#D08C60',
    tagline: 'I architect intelligent brains and robust data pipelines.',
    hiringQuery: 'LOOKING FOR A TECH-DRIVEN ARCHITECT?',
    skills: ['Python', 'TensorFlow', 'PyTorch', 'RAG', 'SQL', 'Power BI', 'ETL', 'EDA', 'U-Net', 'CNN-Transformer'],
    projects: [
      {
        title: 'FinSight RAG Platform',
        description: 'Production-ready RAG platform for financial intelligence with multi-agent orchestration and hybrid search.',
        stack: ['Python', 'FastAPI', 'PGVector', 'LangChain']
      },
      {
        title: 'Predictive Medical Imaging',
        description: 'Engineered a U-Net deep learning model for automated lung CT-scan segmentation using DICOM datasets.',
        stack: ['Python', 'SimpleITK', 'NumPy', 'U-Net']
      },
      {
        title: 'Image Captioning',
        description: 'Optimized CNN-Transformer architecture with attention mechanism, achieving 0.6 BLEU-1 score on MS COCO.',
        stack: ['TensorFlow', 'Deep Learning', 'Attention']
      }
    ],
    certifications: ['Deep Learning', 'System Design', 'SQL Workbench', 'Power BI Master'],
    whatIBring: [
      "I don't just model — I ask if the model should exist",
      'I can think and design systems at scale',
      'I understand the pipeline from raw ingestion to model inference.'
    ]
  },
  {
    id: 'business-product',
    name: 'Business & Product',
    displayName: 'Business & Product',
    color: '#D08C60',
    tagline: "haven't worked anywhere yet. just spent that time learning how everything fits together",
    hiringQuery: 'PRODUCT THINKING THAT WORKS ANYWHERE.',
    skills: ['Consumer Analytics', 'Market Research', 'Strategy', 'Prioritization', 'User Research', 'System Design', 'Behavioral Analysis'],
    bridges: [
      { to: 'TECH', context: 'knows what to build before anyone touches a keyboard' },
      { to: 'FINANCE', context: 'reminds the spreadsheet that real people are involved' },
      { to: 'NON-TECH', context: 'turns the strategy slide into actual next steps' }
    ],
    projects: [
      {
        title: 'Fast Fashion Market Analysis',
        description: 'Survey-based research on 300+ students to analyze price sensitivity and brand loyalty trends in retail.',
        stack: ['Python', 'Power BI', 'Market Research'],
        contextTag: '↗ BEHAVIORAL INSIGHT APPLIED TO PRODUCT'
      },
      {
        title: 'Retail Analytics Case Study',
        description: 'Full-stack retail analytics solution with SQL-based ETL and interactive Power BI dashboards.',
        stack: ['SQL', 'Power BI', 'Excel', 'ETL'],
        contextTag: '↗ BUSINESS DECISION SUPPORT'
      }
    ],
    certifications: ['Organization Development', 'Service Operations', 'Operations Strategy', 'Compensation Management'],
    whatIBring: [
      "I find the problem before anyone's named it",
      "I've studied how orgs break — and started something to fix one",
      "I think in systems, not just solutions"
    ]
  },
  {
    id: 'finance',
    name: 'Finance',
    displayName: 'Finance',
    color: '#D08C60',
    tagline: 'Risk-adjusted thinking, applied everywhere.',
    hiringQuery: 'FINANCE THAT MAKES EVERYTHING ELSE SHARPER.',
    skills: [],
    bridges: [
      { to: 'AI/ML', context: 'knows when the model is confidently wrong' },
      { to: 'PRODUCT', context: 'asks "at what cost" before "sounds cool"' },
      { to: 'BUSINESS', context: 'makes sure the vision doesn\'t run out of runway' }
    ],
    projects: [
      {
        title: 'FinSight',
        description: 'Production-ready RAG platform for financial market intelligence with multi-agent orchestration.',
        stack: ['PostgreSQL', 'PGVector', 'LangChain', 'FastAPI'],
        contextTag: 'Applied in AI/ML pipelines'
      },
      {
        title: 'Quantitative Trading Engine',
        description: 'Engineered a feature engineering and risk-scoring layer on structured financial time-series data.',
        stack: ['Python', 'Signal Generation', 'Risk Modeling'],
        contextTag: 'Risk modeling for data-driven decisions'
      }
    ],
    certifications: [],
    whatIBring: []
  }
];
