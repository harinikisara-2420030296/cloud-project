// =========================================================
// Types
// =========================================================

export type AppStatus = 'active' | 'beta' | 'maintenance' | 'deprecated';
export type CloudProvider = 'AWS' | 'Azure' | 'GCP' | 'Multi-Cloud' | 'On-Premise' | 'Other';
export type AppCategory =
  | 'Compute' | 'Storage' | 'Networking' | 'Database'
  | 'Security' | 'AI/ML' | 'DevOps' | 'Analytics'
  | 'Monitoring' | 'Communication';

export interface CloudApp {
  id: string;
  name: string;
  version: string;
  category: AppCategory;
  status: AppStatus;
  description: string;
  provider: CloudProvider;
  usage: number;
  tags: string[];
  dependencies: string[]; // array of app ids
  versions: string[];
  addedDate: string; // ISO date string
}

// =========================================================
// Constants
// =========================================================

export const CATEGORY_EMOJIS: Record<AppCategory, string> = {
  Compute:       '⚡',
  Storage:       '💾',
  Networking:    '🌐',
  Database:      '🗄️',
  Security:      '🔒',
  'AI/ML':       '🤖',
  DevOps:        '⚙️',
  Analytics:     '📊',
  Monitoring:    '📡',
  Communication: '💬',
};

export const CATEGORY_COLORS: Record<AppCategory, string> = {
  Compute:       '#6366f1',
  Storage:       '#f59e0b',
  Networking:    '#3b82f6',
  Database:      '#10b981',
  Security:      '#ef4444',
  'AI/ML':       '#8b5cf6',
  DevOps:        '#f97316',
  Analytics:     '#06b6d4',
  Monitoring:    '#ec4899',
  Communication: '#84cc16',
};

export const ALL_CATEGORIES: AppCategory[] = [
  'Compute','Storage','Networking','Database',
  'Security','AI/ML','DevOps','Analytics','Monitoring','Communication',
];

export const ALL_PROVIDERS: CloudProvider[] = [
  'AWS','Azure','GCP','Multi-Cloud','On-Premise','Other',
];

export const SEED_APPS: CloudApp[] = [
  {
    id:'app_1', name:'AWS Lambda', version:'3.2.1',
    category:'Compute', status:'active',
    description:'Serverless compute service that runs code in response to events, automatically manages the underlying compute resources, and enables true pay-per-use billing.',
    provider:'AWS', usage:1240, tags:['serverless','faas','event-driven','scalable'],
    dependencies:['app_4','app_3'],
    versions:['1.0.0','2.0.0','2.5.0','3.0.0','3.2.1'], addedDate:'2024-01-15',
  },
  {
    id:'app_2', name:'Azure Blob Storage', version:'12.14.0',
    category:'Storage', status:'active',
    description:'Massively scalable and secure object storage for cloud-native workloads, archives, data lakes, high-performance computing, and machine learning pipelines.',
    provider:'Azure', usage:980, tags:['object-storage','scalable','blob','managed'],
    dependencies:[],
    versions:['10.0.0','11.0.0','12.0.0','12.14.0'], addedDate:'2024-01-20',
  },
  {
    id:'app_3', name:'Google Cloud IAM', version:'2.1.0',
    category:'Security', status:'active',
    description:'Fine-grained identity and access management for Google Cloud resources, providing unified control over who has access to what within your organization.',
    provider:'GCP', usage:875, tags:['iam','security','access-control','identity'],
    dependencies:[],
    versions:['1.0.0','1.5.0','2.0.0','2.1.0'], addedDate:'2024-02-01',
  },
  {
    id:'app_4', name:'Amazon DynamoDB', version:'4.0.0',
    category:'Database', status:'active',
    description:'Fully managed NoSQL database service that provides fast and predictable performance with seamless scalability for any workload size.',
    provider:'AWS', usage:760, tags:['nosql','database','serverless','key-value'],
    dependencies:['app_3'],
    versions:['2.0.0','3.0.0','3.5.0','4.0.0'], addedDate:'2024-02-10',
  },
  {
    id:'app_5', name:'Kubernetes Engine', version:'1.27.5',
    category:'DevOps', status:'active',
    description:'Managed Kubernetes service for deploying, managing, and scaling containerized applications using Google infrastructure with auto-upgrades and auto-repair.',
    provider:'GCP', usage:690, tags:['kubernetes','containers','orchestration','devops'],
    dependencies:['app_3','app_8'],
    versions:['1.24.0','1.25.0','1.26.0','1.27.5'], addedDate:'2024-02-15',
  },
  {
    id:'app_6', name:'Azure Cognitive Services', version:'5.0.0',
    category:'AI/ML', status:'beta',
    description:'Suite of AI services and APIs to build intelligent applications using pre-built models for vision, speech, language understanding, and decision-making.',
    provider:'Azure', usage:420, tags:['ai','ml','cognitive','nlp','vision'],
    dependencies:['app_2'],
    versions:['3.0.0','4.0.0','5.0.0'], addedDate:'2024-03-01',
  },
  {
    id:'app_7', name:'Datadog APM', version:'7.45.0',
    category:'Monitoring', status:'active',
    description:'Full-stack observability platform with distributed tracing, infrastructure monitoring, log management, and real-user monitoring all in one place.',
    provider:'Multi-Cloud', usage:530, tags:['monitoring','apm','observability','tracing'],
    dependencies:[],
    versions:['5.0.0','6.0.0','7.0.0','7.45.0'], addedDate:'2024-03-10',
  },
  {
    id:'app_8', name:'AWS CloudWatch', version:'2.0.0',
    category:'Monitoring', status:'active',
    description:'Monitoring and observability service built for DevOps engineers, developers, site reliability engineers, and IT managers on the AWS platform.',
    provider:'AWS', usage:610, tags:['monitoring','logs','metrics','alerts','aws'],
    dependencies:[],
    versions:['1.0.0','1.5.0','2.0.0'], addedDate:'2024-03-15',
  },
  {
    id:'app_9', name:'Snowflake Analytics', version:'7.30.0',
    category:'Analytics', status:'active',
    description:'Cloud data platform enabling data storage, processing, and analytics at scale with seamless data sharing and near-zero maintenance.',
    provider:'Multi-Cloud', usage:380, tags:['analytics','data-warehouse','sql','etl'],
    dependencies:['app_2','app_4'],
    versions:['6.0.0','7.0.0','7.30.0'], addedDate:'2024-03-20',
  },
  {
    id:'app_10', name:'Azure Virtual Network', version:'3.5.0',
    category:'Networking', status:'active',
    description:'Enables Azure resources to securely communicate with each other, the internet, and on-premises networks with full isolation and policy control.',
    provider:'Azure', usage:445, tags:['networking','vnet','connectivity','private'],
    dependencies:[],
    versions:['2.0.0','3.0.0','3.5.0'], addedDate:'2024-04-01',
  },
  {
    id:'app_11', name:'AWS SageMaker', version:'2.195.0',
    category:'AI/ML', status:'active',
    description:'Fully managed ML service for data scientists and developers to build, train, and deploy machine learning models at scale without infrastructure headaches.',
    provider:'AWS', usage:320, tags:['ml','ai','training','deployment','managed'],
    dependencies:['app_1','app_4','app_3'],
    versions:['1.0.0','2.0.0','2.100.0','2.195.0'], addedDate:'2024-04-05',
  },
  {
    id:'app_12', name:'HashiCorp Vault', version:'1.14.0',
    category:'Security', status:'active',
    description:'Securely access secrets: API keys, passwords, certificates, and encryption keys with tight access control and a detailed audit log.',
    provider:'Multi-Cloud', usage:270, tags:['secrets','security','vault','encryption'],
    dependencies:[],
    versions:['1.10.0','1.12.0','1.13.0','1.14.0'], addedDate:'2024-04-10',
  },
  {
    id:'app_13', name:'Slack Integration API', version:'9.0.0',
    category:'Communication', status:'beta',
    description:'Build powerful Slack apps and bots to automate workflows, integrate with services, and bring teams together with rich interactive messaging.',
    provider:'Other', usage:180, tags:['communication','slack','api','messaging'],
    dependencies:[],
    versions:['7.0.0','8.0.0','9.0.0'], addedDate:'2024-04-15',
  },
  {
    id:'app_14', name:'Legacy RDS MySQL', version:'5.7.0',
    category:'Database', status:'deprecated',
    description:'Managed relational database running MySQL 5.7. Deprecated — please migrate to RDS MySQL 8.0 before end of support.',
    provider:'AWS', usage:90, tags:['mysql','rds','relational','sql','legacy'],
    dependencies:[],
    versions:['5.6.0','5.7.0'], addedDate:'2023-06-01',
  },
  {
    id:'app_15', name:'GCP Pub/Sub', version:'2.20.0',
    category:'Networking', status:'active',
    description:'Asynchronous and scalable messaging service that decouples services producing messages from services processing those messages in real-time.',
    provider:'GCP', usage:340, tags:['messaging','pub-sub','streaming','async'],
    dependencies:[],
    versions:['1.0.0','2.0.0','2.20.0'], addedDate:'2024-05-01',
  },
];

// =========================================================
// Storage
// =========================================================

const STORAGE_KEY = 'cloudcatalog_apps_v3';

export function loadApps(): CloudApp[] {
  if (typeof window === 'undefined') return SEED_APPS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
    const apps = SEED_APPS;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(apps));
    return apps;
  } catch {
    return SEED_APPS;
  }
}

export function saveApps(apps: CloudApp[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(apps));
}

export function generateId(): string {
  return 'app_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7);
}

// =========================================================
// Helpers
// =========================================================

export function capitalize(s: string): string {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : '';
}

export function formatDate(d: string): string {
  if (!d) return '—';
  return new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export type SortKey = 'name' | 'usage' | 'date' | 'version';

export function filterAndSort(apps: CloudApp[], opts: {
  search?: string; category?: string; status?: string; tag?: string; sort?: SortKey;
}): CloudApp[] {
  const { search = '', category = '', status = '', tag = '', sort = 'name' } = opts;
  let result = [...apps];
  if (search) {
    const q = search.toLowerCase();
    result = result.filter(a =>
      a.name.toLowerCase().includes(q) ||
      a.description.toLowerCase().includes(q) ||
      a.tags.some(t => t.toLowerCase().includes(q)) ||
      a.category.toLowerCase().includes(q)
    );
  }
  if (category) result = result.filter(a => a.category === category);
  if (status)   result = result.filter(a => a.status === status);
  if (tag)      result = result.filter(a => a.tags.includes(tag));
  result.sort((a, b) => {
    if (sort === 'name')    return a.name.localeCompare(b.name);
    if (sort === 'usage')   return (b.usage || 0) - (a.usage || 0);
    if (sort === 'date')    return new Date(b.addedDate).getTime() - new Date(a.addedDate).getTime();
    if (sort === 'version') return b.version.localeCompare(a.version);
    return 0;
  });
  return result;
}
