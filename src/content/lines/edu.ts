import { COL } from '../map';
import type { Line } from '../types';

export const edu: Line = {
  id: 'edu',
  code: 'EDU',
  name: 'EduVault',
  role: 'My own product',
  color: 'var(--l-edu)',
  ink: 'var(--l-edu-ink)',
  y: 280,
  period: 'Jan 2026 → now',
  stack: [
    'NestJS',
    'Better Auth',
    'Kysely',
    'PostgreSQL',
    'zod',
    'React',
    'TanStack',
    'Nx',
    'Docker',
  ],
  service: {
    title: 'School management and fees software I designed and built',
    status: 'running',
    since: '2026-01',
    bullets: [
      'Designed and built all of it: the API, the staff admin app, the parent portal and the code they share, on a database with 40 versioned migrations.',
      'Many schools and campuses run on one copy. A person can hold a different role in each school, and every request is checked against the database, so removing access takes effect at once.',
      'Built the books as an append-only, balanced ledger: no money record is edited, mistakes are reversed, and a retried request can never move the same money twice.',
      'Added online wallet top-ups through Monnify, confirmed with the provider before any money shows, plus a platform console, audit trail, Sentry, Prometheus metrics and load tests.',
    ],
  },
  summary:
    'A school management system I designed and built, used by many schools at once with each seeing only its own data. Staff run admissions, classes, fees, payments, the uniform and book store, approvals and leave. Parents use a separate portal for results, fees and a prepaid wallet they top up online. Behind it sits an append-only ledger where money is never edited and never counted twice.',
  shots: [
    {
      src: '/work/eduvault-signin.webp',
      alt: 'EduVault staff sign-in screen',
      caption: 'Staff sign in with the email their school added',
    },
    {
      src: '/work/eduvault-dashboard.webp',
      alt: 'EduVault dashboard showing students, fees charged, received and owed, approvals and school accounts',
      caption:
        'The owner’s dashboard: who owes, what came in, what needs a decision',
    },
    {
      src: '/work/eduvault-approvals.webp',
      alt: 'EduVault approvals queue with discounts, write-offs, payment cancellations and leave',
      caption: 'Money corrections need a second person to approve them',
    },
    {
      src: '/work/eduvault-portal-wallet.webp',
      alt: 'EduVault parent portal showing a family wallet with balance, auto-pay and top up',
      caption:
        'The parent portal: a family wallet with top-up, set-aside and auto-pay',
    },
  ],
  stations: [
    {
      x: COL.data,
      label: 'PostgreSQL',
      interchange: 'postgres',
      name: 'PostgreSQL',
      detail:
        'One database for every school. Every record carries its school, and campuses are checked with composite keys, so one school can never reach another’s rows.',
    },
    {
      x: COL.schema,
      label: 'Migrations',
      name: 'Database changes',
      detail:
        'Plain SQL migrations, 40 so far, applied in order. Database triggers refuse any edit to a ledger row, and check at commit that debits equal credits.',
    },
    {
      x: COL.node,
      label: 'Node.js',
      interchange: 'node',
      name: 'The API',
      detail:
        'A NestJS API behind both apps. Sign-in is Better Auth, and permissions are read from the database on every request, so a role change applies immediately.',
    },
    {
      x: COL.server1,
      label: 'Data\nseparation',
      name: 'Keeping schools separate',
      detail:
        'A school is an organisation and a campus is a team, so one person can be a teacher at one school and an administrator at another. Anything outside your school or campus answers “not found”, so ids never leak.',
    },
    {
      x: COL.server2,
      label: 'Wallet',
      name: 'The wallet',
      detail:
        'Each family has one wallet, worked out from the ledger rather than stored. Every posting carries a unique reference, so a retried request or a double click posts once. Refunds and cancellations need a second person to approve.',
    },
    {
      x: COL.shared1,
      label: 'Shared\nvalidation',
      detail:
        'One zod contract shared by the API and both apps, so they always agree on what valid data looks like. Amounts are whole kobo, never floats.',
    },
    {
      x: COL.shared2,
      label: 'Design\nsystem',
      name: 'Shared design',
      detail:
        'One set of components and styles, built on Tailwind, used by both apps.',
    },
    {
      x: COL.react,
      label: 'React',
      interchange: 'react',
      name: 'React',
      detail:
        'Both apps are React and TypeScript, using TanStack Router and Query, with more than 500 test files across the repo.',
    },
    {
      x: COL.screen1,
      label: 'Admin\napp',
      detail:
        'Where schools run admissions, classes, fees, payments, the store, approvals and leave. Each person sees only what their role allows. A platform console lets me support a school with every action audited.',
    },
    {
      x: COL.screen2,
      label: 'Parent\nportal',
      terminus: true,
      detail:
        'Parents see their children’s fees and purchases, top up the wallet and set money aside for one child. Online top-ups arrive through Monnify and are confirmed with it before the money shows.',
    },
  ],
};
