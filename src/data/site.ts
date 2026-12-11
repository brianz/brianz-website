// All site content lives here. Edit this file to add talks, events, or links.

export const person = {
  name: 'Brian Zambrano',
  role: 'Staff Solutions Architect, Temporal',
  location: 'Fort Collins, Colorado',
  linkedin: 'https://www.linkedin.com/in/brianzambrano/',
  github: 'https://github.com/brianz',
};

/** Hard problems shown as pink hotspot stickies in the hero. */
export const hotspots = [
  'Agent dies on step 37 of 40',
  'Events lost between services',
  'Retries that charge the card twice',
  'The pilot that never ships',
];

export type Lane = 'career' | 'built' | 'speaking';

export interface TimelineLink {
  label: string;
  href: string;
  /** 'watch' shows a play mark; anything else shows the external-link mark. */
  kind?: 'watch' | 'visit';
}

export interface TimelineEvent {
  lane: Lane;
  text: string;
  detail?: string;
  links?: TimelineLink[];
}

const yt = (id: string) => `https://www.youtube.com/watch?v=${id}`;

export interface TimelineColumn {
  year: string;
  /** Marks a pivotal event: a tape line is drawn before this column. */
  pivot?: string;
  events: TimelineEvent[];
}

export const lanes: { id: Lane; label: string }[] = [
  { id: 'career', label: 'Career' },
  { id: 'built', label: 'Built' },
  { id: 'speaking', label: 'Speaking' },
];

export const timeline: TimelineColumn[] = [
  { year: '2001', events: [{ lane: 'career', text: 'Joined eBay', detail: 'Test automation for the eBay API' }] },
  { year: '2005', events: [{ lane: 'career', text: 'Joined IronPort', detail: 'Real-time map-reduce for anti-spam; pattern discovery sped up 100×' }] },
  { year: '2008', events: [{ lane: 'career', text: 'Joined Nominum', detail: 'Admin and monitoring for distributed DNS' }] },
  {
    year: '2009',
    events: [
      { lane: 'career', text: 'Joined Eventbrite', detail: 'Hadoop pipelines, real-time event cache' },
      { lane: 'built', text: 'RoastLog Founded', detail: 'Roasting software for specialty coffee', links: [{ label: 'roastlog.com', href: 'https://roastlog.com' }] },
    ],
  },
  { year: '2010', events: [{ lane: 'built', text: 'Best New Product Won', detail: 'Specialty Coffee Association of America' }] },
  { year: '2014', events: [{ lane: 'career', text: 'Monolith Split into Services', detail: 'Lead Architect, Clearcare; first payments service moved $1M/day' }] },
  { year: '2016', events: [{ lane: 'career', text: 'Cloud Practice Lead Named', detail: 'Very: serverless, data pipelines, Alexa prototypes' }] },
  { year: '2018', events: [{ lane: 'built', text: 'Book Published', detail: 'Serverless Design Patterns and Best Practices (Packt)', links: [{ label: 'The book', href: 'https://www.amazon.com/Serverless-Design-Patterns-Best-Practices-ebook/dp/B0773M31S5' }] }] },
  {
    year: '2019',
    pivot: 'Joined AWS',
    events: [
      { lane: 'career', text: 'Joined AWS', detail: 'Software Development Engineer' },
      { lane: 'built', text: 'Real-Time Collab App Shipped', detail: 'CRDT-based; used by 20,000+ Amazon employees' },
    ],
  },
  {
    year: '2022',
    events: [
      { lane: 'career', text: 'Serverless Specialist Named', detail: 'Led technical GTM for event-driven architecture', links: [{ label: 'AWS EDA', href: 'https://aws.amazon.com/event-driven-architecture/' }] },
      { lane: 'speaking', text: 'First re:Invent Talk Given', detail: 'API205: parallelism with Step Functions and Lambda', links: [{ label: 'Watch', href: yt('SG6_oy72hh4'), kind: 'watch' }] },
    ],
  },
  {
    year: '2023',
    events: [
      { lane: 'built', text: 'EventStorming Working Group Led', detail: 'Built it inside AWS; 150+ facilitators trained' },
      { lane: 'speaking', text: 'NoCo AWS Meetup Founded', detail: 'Monthly, Northern Colorado', links: [{ label: 'Meetup', href: 'https://www.meetup.com/noco-aws-meetup/' }] },
      { lane: 'speaking', text: 'GOTO Talk Given', detail: 'Accelerating EDA with Domain-Driven Design', links: [{ label: 'Watch', href: yt('FG4UOoEJvBc'), kind: 'watch' }] },
    ],
  },
  {
    year: '2024',
    events: [
      { lane: 'career', text: 'GenAI Innovation Center Joined', detail: 'Sr. Deep Learning Architect, AWS' },
      { lane: 'speaking', text: 'Two re:Invent Talks Given', detail: 'API307 and API208', links: [{ label: 'API307', href: yt('dy7UXS7ur14'), kind: 'watch' }, { label: 'API208', href: yt('CLBlmazHeIE'), kind: 'watch' }] },
    ],
  },
  {
    year: '2025',
    events: [
      { lane: 'built', text: 'FAST Open-Sourced', detail: 'Fullstack AgentCore Solution Template', links: [{ label: 'GitHub', href: 'https://github.com/awslabs/fullstack-solution-template-for-agentcore' }] },
      { lane: 'speaking', text: 'Two re:Invent Talks Given', detail: 'API312 and CNS373', links: [{ label: 'API312', href: yt('CepG9H-aFLk'), kind: 'watch' }, { label: 'CNS373', href: yt('mc-xgXdVEhc'), kind: 'watch' }] },
    ],
  },
  {
    year: '2026',
    pivot: 'Joined Temporal',
    events: [
      { lane: 'built', text: 'PickleCraft Preview Launched', detail: 'AI training for pickleball students', links: [{ label: 'picklecraft.ai', href: 'https://picklecraft.ai' }] },
      { lane: 'speaking', text: 'DC Summit Talk Given', detail: 'AIM302: foundations for agentic apps' },
      { lane: 'speaking', text: 'Explore DDD Workshop Run', detail: 'You Inherited the EventStorming Board. Now What?', links: [{ label: 'exploreddd.com', href: 'https://exploreddd.com/' }] },
      { lane: 'career', text: 'Joined Temporal', detail: 'Staff Solutions Architect, Named Growth', links: [{ label: 'temporal.io', href: 'https://temporal.io' }] },
    ],
  },
];

export interface Proof {
  label: string;
  href?: string;
  note?: string;
}

export interface Practice {
  id: string;
  title: string;
  policy: string;
  body: string;
  outcomes: string[];
  proof: Proof[];
}

export const practices: Practice[] = [
  {
    id: 'durable',
    title: 'Durable execution',
    policy: 'Whenever a process can’t afford to lose its place, make it durable.',
    body:
      'At Temporal I work with some of the largest companies in the world as the technical counterpart to their account teams, helping them make long-running business processes and AI agents survive crashes, deploys and outages. It’s the problem I have been circling for 25 years, now with the right primitive.',
    outcomes: ['Joined Temporal, Oct 2026', 'Orchestration talks since 2022'],
    proof: [
      { label: 'Temporal', href: 'https://temporal.io' },
      { label: 're:Invent 2022 · Step Functions parallelism', href: 'https://youtu.be/SG6_oy72hh4' },
    ],
  },
  {
    id: 'agents',
    title: 'Generative AI & agents',
    policy: 'Whenever an agent heads to production, treat it like the distributed system it is.',
    body:
      'In the AWS Generative AI Innovation Center I took customer problems from whiteboard to working system: document processing, assessment engines and multi-modal agents. I build with coding agents every day and teach teams to do the same.',
    outcomes: [
      'EPA review time cut 85%, 250 documents for $40',
      'Zero Trust assessment engine listed on AWS Marketplace',
      'Voice + text scheduling agent, 100% tool-calling accuracy',
      'FAST open-sourced for production AgentCore apps',
    ],
    proof: [
      { label: 'AWS blog · EPA’s document processing journey', href: 'https://aws.amazon.com/blogs/publicsector/accelerating-workflows-with-generative-ai-epas-document-processing-journey/' },
      { label: 'AWS Marketplace · CGI Zero Trust assessment', href: 'https://aws.amazon.com/marketplace/pp/prodview-qe5badsmn3m3a' },
      { label: 'GitHub · FAST template', href: 'https://github.com/awslabs/fullstack-solution-template-for-agentcore' },
      { label: 're:Invent 2025 · Kiro and MCP servers', href: 'https://youtu.be/mc-xgXdVEhc' },
    ],
  },
  {
    id: 'eda',
    title: 'Serverless & event-driven architecture',
    policy: 'Whenever a system has to absorb millions of events, design it around the events.',
    body:
      'I wrote a book on serverless design patterns in 2018, then spent years at AWS leading the technical go-to-market for event-driven architecture and teaching teams to find their events before they write code.',
    outcomes: [
      '150+ EventStorming facilitators trained',
      'EDA strategy for 250+ AWS practitioners',
      '1,800+ attendees at re:Invent sessions',
    ],
    proof: [
      { label: 'Book · Serverless Design Patterns and Best Practices', href: 'https://www.amazon.com/Serverless-Design-Patterns-Best-Practices-ebook/dp/B0773M31S5' },
      { label: 're:Invent 2024 · EDA at scale', href: 'https://youtu.be/dy7UXS7ur14' },
      { label: 'GOTO 2023 · EDA with DDD', href: 'https://www.youtube.com/watch?v=FG4UOoEJvBc' },
    ],
  },
];

export interface Talk {
  code: string;
  title: string;
  venue: string;
  date: string;
  youtube?: string;
  with?: string;
  note?: string;
}

export const talks: Talk[] = [
  { code: 'AIM302', title: 'Building a Well-Architected Foundation for Scaling Generative AI and Agentic Apps', venue: 'AWS DC Summit', date: '2026', with: 'Kate Zimmerman', note: 'Not recorded' },
  { code: 'WKSHP', title: 'You Inherited the EventStorming Board. Now What?', venue: 'Explore DDD', date: '2026', note: 'Workshop, not recorded' },
  { code: 'SOH', title: 'Building Apps with AI + MCP Servers', venue: 'Serverless Office Hours', date: 'May 2026', youtube: 'mUhYA_Obh-4' },
  { code: 'SOH', title: 'Building Real-Time Applications at Scale', venue: 'Serverless Office Hours', date: 'Mar 2026', youtube: 'BEYav6kl0vM' },
  { code: 'API312', title: 'From Zero to Millions: Building Real-Time Applications at Scale', venue: 'AWS re:Invent', date: '2025', youtube: 'CepG9H-aFLk', with: 'Kim Wendt' },
  { code: 'CNS373', title: 'Accelerate Building Serverless Apps with Kiro and MCP Servers', venue: 'AWS re:Invent', date: '2025', youtube: 'mc-xgXdVEhc', with: 'Sean Kendall' },
  { code: 'CSW', title: 'Prioritizing GenAI Use Cases (executive roundtable)', venue: 'Colorado Startup Week', date: '2025', note: 'Roundtable' },
  { code: 'API307', title: 'Event-Driven Architectures at Scale: Manage Millions of Events', venue: 'AWS re:Invent', date: '2024', youtube: 'dy7UXS7ur14', with: 'Eric Johnson' },
  { code: 'API208', title: 'Building an Integration Strategy for the Future', venue: 'AWS re:Invent', date: '2024', youtube: 'CLBlmazHeIE', with: 'Justin Callison, Tom Soderstrom' },
  { code: 'SOH', title: '2023: Year in Review', venue: 'Serverless Office Hours', date: '2023', youtube: '_gf4rxXfu9w' },
  { code: 'GOTO', title: 'Accelerating Event-Driven Architecture with Domain-Driven Design', venue: 'GOTO', date: '2023', youtube: 'FG4UOoEJvBc' },
  { code: 'SOH', title: 'Serverless CI/CD', venue: 'Serverless Office Hours', date: '2022', youtube: 'hjg2mYeknDA' },
  { code: 'API205', title: 'Accelerate Workloads Using Parallelism with Step Functions and Lambda', venue: 'AWS re:Invent', date: '2022', youtube: 'SG6_oy72hh4', with: 'Justin Callison, Adam Wagner' },
];

export const writing: Proof[] = [
  { label: 'Serverless Design Patterns and Best Practices', note: 'Book · Packt · 2018', href: 'https://www.amazon.com/Serverless-Design-Patterns-Best-Practices-ebook/dp/B0773M31S5' },
  { label: 'Accelerating workflows with generative AI: EPA’s document processing journey', note: 'AWS Public Sector Blog', href: 'https://aws.amazon.com/blogs/publicsector/accelerating-workflows-with-generative-ai-epas-document-processing-journey/' },
  { label: 'Securing CI/CD pipelines with AWS SAM Pipelines and OIDC', note: 'AWS Compute Blog', href: 'https://aws.amazon.com/blogs/compute/securing-ci-cd-pipelines-with-aws-sam-pipelines-and-oidc/' },
  { label: 'Speeding up incremental changes with AWS SAM Accelerate and nested stacks', note: 'AWS Compute Blog', href: 'https://aws.amazon.com/blogs/compute/speeding-up-incremental-changes-with-aws-sam-accelerate-and-nested-stacks/' },
  { label: 'Introducing cross-account Amazon ECR access for AWS Lambda', note: 'AWS Compute Blog', href: 'https://aws.amazon.com/blogs/compute/introducing-cross-account-amazon-ecr-access-for-aws-lambda/' },
  { label: 'Building private cross-account APIs using Amazon API Gateway and AWS PrivateLink', note: 'AWS Compute Blog', href: 'https://aws.amazon.com/blogs/compute/building-private-cross-account-apis-using-amazon-api-gateway-and-aws-privatelink/' },
];

export interface Product {
  id: string;
  name: string;
  url: string;
  role: string;
  summary: string;
  events: string[];
  /** Visible placeholders for facts not supplied yet. Remove entries as real content arrives. */
  placeholders?: string[];
}

export const products: Product[] = [
  {
    id: 'roastlog',
    name: 'RoastLog',
    url: 'https://roastlog.com',
    role: 'Founder & CTO · since 2009',
    summary:
      'Roasting software for specialty coffee roasters: live roast profiling, green inventory, cupping and reporting, plus Data Bridge hardware I designed that streams thermocouple readings straight into the browser over Web Serial and Web Bluetooth.',
    events: [
      'Best New Product Won · SCAA 2010',
      '$1M+ Revenue Earned over 15 years',
      '75+ Roasteries Served on 4 Continents',
      '1.5M+ Roasts Logged',
    ],
  },
  {
    id: 'picklecraft',
    name: 'PickleCraft.ai',
    url: 'https://picklecraft.ai',
    role: 'Co-founder, technology · with PPA pro Eli Steiner',
    summary:
      'A training platform where pickleball students and their coaches get better together. Lessons are recorded and summarized by AI, coach feedback lives in one place, and AI builds drill sessions matched to each player’s game. On the web and iOS.',
    events: ['Lesson Recorded', 'Summary Generated', 'Drill Session Built'],
    placeholders: ['Traction: players, coaches, sessions', 'How it’s built'],
  },
];
