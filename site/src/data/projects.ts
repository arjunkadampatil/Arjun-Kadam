import type { ImageMetadata } from 'astro';
import team33 from '../assets/screens/team33-ats.webp';
import clinicms from '../assets/screens/clinicms.webp';
import eventsphere from '../assets/screens/eventsphere.webp';
import edusaathi from '../assets/screens/edusaathi.webp';
import stocksense from '../assets/screens/stocksense.webp';
import docmind from '../assets/screens/docmind.webp';
import careerpath from '../assets/screens/careerpath-ai.webp';
import miniSearch from '../assets/screens/mini-search-engine.webp';
import gan from '../assets/screens/gan-medaug.webp';
import speek from '../assets/screens/speek-lang.webp';
import campus from '../assets/screens/campus-network-graph.webp';
import soTrends from '../assets/screens/stackoverflow-trends.webp';
import matrix from '../assets/screens/matrix-lab.webp';
import library from '../assets/screens/library-lending-tdd.webp';
import karigari from '../assets/screens/karigari-andaz.webp';

export const categories = [
  'Full-stack',
  'Backend & APIs',
  'Java / Spring Boot',
  'ML / DL',
  'GenAI & RAG',
  'Data Science',
  'Search & IR',
  'Algorithms & DSA',
  'Databases',
  'Languages & Compilers',
  'DevOps & Testing',
  'Startup',
] as const;

export type Category = (typeof categories)[number];

export interface Project {
  slug: string;
  title: string;
  impact: string;
  stack: string[];
  metrics: { value: string; label: string }[];
  categories: Category[];
  live?: string;
  liveLabel?: string;
  code?: string;
  image: ImageMetadata;
  badge?: 'Team project' | 'Rebuilt from a team project' | 'Co-founder';
  note?: string;
  credit?: string;
}

const gh = (repo: string) => `https://github.com/arjunkadampatil/${repo}`;

export const projects: Project[] = [
  {
    slug: 'team33-ats',
    title: 'Team33 ATS',
    impact:
      'Multi-tenant applicant tracking system. My part: TF-IDF cosine ranking of applicants behind GET /api/jobs/:id/ranking, a parameterised candidate-search fix, and a CI-gated deploy that runs migrations and a health check.',
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Supabase', 'Vercel'],
    metrics: [
      { value: '48 / 148', label: 'commits on main' },
      { value: '23', label: 'merged PRs' },
      { value: '18', label: 'PRs reviewed' },
    ],
    categories: ['Full-stack', 'Backend & APIs', 'Databases', 'DevOps & Testing'],
    live: 'https://team33-ats-arjunkadam.vercel.app',
    code: gh('team33-ats'),
    image: team33,
    badge: 'Team project',
    note: 'Redesigned UI (Rankloop) by Arjun; original team app built in the CPS course.',
    credit:
      'Creative Problem Solving course, Sitare University. 4-person team with Anand Singh, Bhagwati and Maneesh Sakhwar; the LLM ranking and secret-scan CI were teammates’ work.',
  },
  {
    slug: 'clinicms',
    title: 'ClinicMS',
    impact:
      'Clinic management for small practices: conflict-free booking, front-desk queue, digital prescriptions, automatic invoices and role dashboards.',
    stack: ['Python', 'Django', 'DRF', 'PostgreSQL', 'Tailwind CSS', 'pytest'],
    metrics: [
      { value: '118', label: 'tests' },
      { value: '95%', label: 'coverage' },
      { value: '17', label: 'REST API operations' },
    ],
    categories: ['Full-stack', 'Backend & APIs', 'Databases', 'DevOps & Testing'],
    live: 'https://clinicms-sigma.vercel.app',
    code: gh('clinicms'),
    image: clinicms,
    badge: 'Team project',
    credit:
      'Started in the InternPro internship (Jul–Sep 2025) with Himanshu Kumar, Puneet Kumar and Dhanalaxmi. v2 rebuilt by Arjun.',
  },
  {
    slug: 'eventsphere',
    title: 'EventSphere',
    impact:
      'University event platform: discover events, register, carry a QR ticket, get live announcements and download certificates.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.IO'],
    metrics: [
      { value: '78', label: 'tests' },
      { value: '92%', label: 'server line coverage' },
      { value: '8 → 3', label: 'concurrent sign-ups for 3 seats: exactly 3 registered' },
    ],
    categories: ['Full-stack', 'Backend & APIs'],
    live: 'https://eventsphere-arjunkadam.vercel.app',
    code: gh('eventsphere'),
    image: eventsphere,
    badge: 'Rebuilt from a team project',
    credit: 'Started as a team project in 2025 with Rohitprasad95albert. v2 rebuilt by Arjun.',
  },
  {
    slug: 'edusaathi',
    title: 'eduSaathi',
    impact:
      'Free bilingual (English/Hindi) platform connecting small-town students with mentors, tutors, NCERT books and exam notices.',
    stack: ['React', 'Node.js', 'Express', 'Supabase', 'Socket.IO', 'Gemini API'],
    metrics: [
      { value: '95', label: 'tests' },
      { value: '90%', label: 'API line coverage' },
      { value: '194', label: 'NCERT textbooks linked' },
    ],
    categories: ['Full-stack', 'Backend & APIs', 'Databases'],
    live: 'https://edusaathi-arjunkadam.vercel.app',
    code: gh('eduSaathi'),
    image: edusaathi,
    badge: 'Rebuilt from a team project',
    credit:
      'Original group project by Ajay Kumar, Nikhil Raj Soni, Rajiv Kumar, Himanshu Kumar and Nikhil Yadav. v2 rebuilt by Arjun.',
  },
  {
    slug: 'stocksense',
    title: 'StockSense',
    impact:
      'Inventory and order management for small manufacturers: an append-only stock ledger across stores, orders and low-stock alerts.',
    stack: ['Java 21', 'Spring Boot', 'PostgreSQL', 'Flyway', 'React', 'Testcontainers'],
    metrics: [
      { value: '63', label: 'API tests' },
      { value: '95.9%', label: 'line coverage' },
      { value: '40 → 10', label: 'parallel stock-outs on 10 in stock: exactly 10 succeed' },
    ],
    categories: ['Full-stack', 'Backend & APIs', 'Java / Spring Boot', 'Databases', 'DevOps & Testing'],
    live: 'https://stocksense-arjunkadam.vercel.app',
    code: gh('stocksense'),
    image: stocksense,
  },
  {
    slug: 'docmind',
    title: 'DocMind (RAG)',
    impact:
      'Upload PDFs, Word, Markdown or web pages and get answers that cite exact passages. Embeddings run in the browser, so documents stay on the device.',
    stack: ['React', 'TypeScript', 'transformers.js', 'IndexedDB', 'Gemini API'],
    metrics: [
      { value: '0.827', label: 'hybrid retrieval MRR (25-question eval)' },
      { value: '25 / 25', label: 'answers found in top 6' },
      { value: '129', label: 'tests, 97% coverage' },
    ],
    categories: ['GenAI & RAG', 'ML / DL', 'Search & IR'],
    live: 'https://docmind-arjunkadam.vercel.app',
    code: gh('docmind'),
    image: docmind,
  },
  {
    slug: 'careerpath-ai',
    title: 'CareerPath AI',
    impact:
      'In-browser resume analyzer and job matcher: ATS-style match score, missing skills, best-fit roles and stronger bullet points.',
    stack: ['React', 'TypeScript', 'transformers.js', 'Recharts', 'Gemini API'],
    metrics: [
      { value: '970', label: 'skills in the taxonomy (1,543 aliases)' },
      { value: '785,741', label: 'job postings analysed' },
      { value: '94.6%', label: 'line coverage' },
    ],
    categories: ['GenAI & RAG', 'ML / DL'],
    live: 'https://careerpath-arjunkadam.vercel.app',
    code: gh('careerpath-ai'),
    image: careerpath,
  },
  {
    slug: 'mini-search-engine',
    title: 'Mini Search Engine',
    impact:
      'Search engine built from scratch over Wikipedia CS articles: crawler, inverted index, and BM25/TF-IDF ranking with PageRank.',
    stack: ['Python', 'SQLite', 'FastAPI', 'React', 'Docker'],
    metrics: [
      { value: '0.776', label: 'BM25 nDCG@10 (TF-IDF 0.513)' },
      { value: '41 ms', label: 'p95 query latency' },
      { value: '4,949', label: 'articles indexed' },
    ],
    categories: ['Search & IR', 'Algorithms & DSA', 'Backend & APIs'],
    live: 'https://mini-search-arjunkadam.vercel.app',
    code: gh('mini-search-engine'),
    image: miniSearch,
  },
  {
    slug: 'gan-medaug',
    title: 'GAN MedAug',
    impact:
      'Class-conditional DCGAN for small MedMNIST datasets, with a multi-seed study of whether synthetic images help a CNN. Finding: they did not raise macro F1.',
    stack: ['PyTorch', 'ONNX Runtime Web', 'React', 'Gradio'],
    metrics: [
      { value: '0.976', label: 'best AUC (PneumoniaMNIST)' },
      { value: '0.922', label: 'best AUC (BreastMNIST)' },
      { value: '58', label: 'tests' },
    ],
    categories: ['ML / DL'],
    live: 'https://gan-medical-augmentation.vercel.app',
    code: gh('GAN-medicalAugmentation'),
    image: gan,
    badge: 'Team project',
    credit:
      'Deep Learning course, Sitare University, with Bhagwati, Maneesh Sakhwar and Anand Singh. Arjun: augmentation pipeline, integration and testing, CI, demo app, report.',
  },
  {
    slug: 'speek-lang',
    title: 'SPEEK Playground',
    impact:
      'English-like scripting language with a hand-written Java interpreter and a web playground that shows tokens, the syntax tree and output.',
    stack: ['Java 17', 'Spring Boot', 'React', 'CodeMirror 6', 'Docker'],
    metrics: [
      { value: '112', label: 'interpreter tests' },
      { value: '97.8%', label: 'core line coverage' },
      { value: '98', label: 'Lighthouse mobile performance' },
    ],
    categories: ['Languages & Compilers', 'Java / Spring Boot', 'Backend & APIs'],
    live: 'https://speek-lang.vercel.app',
    code: gh('speek-lang'),
    image: speek,
    badge: 'Team project',
    credit:
      'Advanced OOP in Java course, Sitare University, with Hiranya Patil and Guman Singh Rajpoot. Arjun: AST nodes, instruction classes, interpreter.',
  },
  {
    slug: 'campus-network-graph',
    title: 'Campus Network Graph',
    impact:
      'Anonymised network analysis of how 126 classmates connect on LinkedIn, with an interactive explorer.',
    stack: ['Python', 'NetworkX', 'pandas', 'SciPy', 'React', 'd3-force'],
    metrics: [
      { value: '28,418', label: 'nodes, 100,324 links' },
      { value: '95.3%', label: 'of linked student pairs are mutual' },
      { value: '66', label: 'tests, 97% coverage' },
    ],
    categories: ['Data Science', 'Algorithms & DSA'],
    live: 'https://campus-network-arjunkadam.vercel.app',
    code: gh('campus-network-graph'),
    image: campus,
  },
  {
    slug: 'stackoverflow-trends',
    title: 'StackOverflow Trends',
    impact:
      'Monthly Stack Overflow question trends for 65 technologies since 2009, with a leaderboard, co-tag network and forecasts.',
    stack: ['Python', 'pandas', 'statsmodels', 'React', 'Recharts'],
    metrics: [
      { value: '65', label: 'technologies tracked' },
      { value: '−38%', label: 'questions in the 12 months after ChatGPT' },
      { value: '44', label: 'pipeline tests' },
    ],
    categories: ['Data Science'],
    live: 'https://so-trends-arjunkadam.vercel.app',
    code: gh('stackoverflow-trends'),
    image: soTrends,
  },
  {
    slug: 'matrix-lab',
    title: 'Matrix Decomposition Lab',
    impact:
      'Step-by-step LU, LDU, Cholesky and QR calculator with exact fractions and verified factors, built on a from-scratch exact-arithmetic library.',
    stack: ['React', 'TypeScript', 'KaTeX', 'fast-check'],
    metrics: [
      { value: '39', label: 'property-based tests' },
      { value: '89.6%', label: 'line coverage' },
      { value: '100', label: 'Lighthouse accessibility' },
    ],
    categories: ['Algorithms & DSA'],
    live: 'https://matrix-lab-arjunkadam.vercel.app',
    code: gh('matrix-decomposition-lab'),
    image: matrix,
    badge: 'Rebuilt from a team project',
    credit:
      'v1 was a first-semester ITC group project by Sauhard Rai, Rohit Malviya and Rakshita K Biradar. v2 is a solo rebuild.',
  },
  {
    slug: 'library-lending-tdd',
    title: 'Library Lending (TDD)',
    impact:
      'Library lending app with a Spring Boot REST API and a React front end. Every feature was written test-first, and both suites run on every push.',
    stack: ['Java 17', 'Spring Boot', 'Spring Data JPA', 'React', 'Vitest'],
    metrics: [],
    categories: ['Java / Spring Boot', 'Backend & APIs', 'DevOps & Testing'],
    code: gh('library-lending-tdd'),
    image: library,
  },
  {
    slug: 'karigari-andaz',
    title: 'Karigari Andaz',
    impact:
      'Shopify storefront for hand-embroidered Lucknow chikankari: wholesale and export enquiries, custom orders, artisan onboarding, multi-currency prices and UPI, card or COD payment.',
    stack: ['Shopify'],
    metrics: [
      { value: '25', label: 'products' },
      { value: '10', label: 'collections' },
      { value: '~20', label: 'workshops and shops visited for research' },
    ],
    categories: ['Startup'],
    live: 'https://karigariandaz.myshopify.com',
    liveLabel: 'Visit store',
    image: karigari,
    badge: 'Co-founder',
    credit: 'Co-founder & Tech Lead, Jun 2026 – present.',
  },
];
