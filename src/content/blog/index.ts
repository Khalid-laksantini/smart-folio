export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tags: string[];
  content: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'building-data-pipelines-with-python',
    title: 'Building Data Pipelines That Do Not Break at 2 AM',
    excerpt:
      'Lessons from production: schema contracts, idempotency, observability, and the tooling that makes sleep possible.',
    date: '2026-07-15',
    readTime: '6 min',
    tags: ['Data Engineering', 'Python'],
    content: `# Building Data Pipelines That Do Not Break at 2 AM

Data pipelines are easy to start and hard to finish. This post covers the patterns I rely on: idempotent writes, explicit schema contracts, and observability hooks that catch drift before it becomes a page.`,
  },
  {
    slug: 'multi-agent-ai-assistants',
    title: 'How I Build Multi-Agent AI Assistants with LlamaIndex',
    excerpt:
      'A practical breakdown of routing, memory, and tool-calling for agentic systems that answer grounded questions.',
    date: '2026-06-22',
    readTime: '8 min',
    tags: ['AI', 'LlamaIndex', 'Python'],
    content: `# How I Build Multi-Agent AI Assistants with LlamaIndex

Agentic systems are only as good as their routing and memory. Here is the pattern I use to split work across agents, keep context coherent, and ground answers in real documents.`,
  },
  {
    slug: 'from-on-prem-to-cloud',
    title: 'From On-Premise to Cloud: A Migration Checklist',
    excerpt:
      'The real work is not lifting servers; it is rethinking networking, cost, security, and team habits.',
    date: '2026-05-10',
    readTime: '7 min',
    tags: ['Cloud', 'AWS', 'Azure', 'GCP'],
    content: `# From On-Premise to Cloud: A Migration Checklist

Moving infrastructure to the cloud is not a copy-paste exercise. I wrote down the checklist I use for networking, identity, cost controls, and the soft parts of the move.`,
  },
];
