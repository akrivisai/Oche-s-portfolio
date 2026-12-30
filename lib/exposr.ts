// Content for the Exposr case study (home "Featured build" section and /work/exposr).
// Exposr is a personal build, so the stack and figures are shared; nothing here
// names internal URLs, project ids or private data.

export const EXPOSR = {
  name: 'Exposr',
  eyebrow: 'Featured build · 2026',
  headline: 'My AI research routines, one tap from the home screen.',
  summary:
    'Seven AI routines researched for me every night, and their work sat in seven separate places, mostly long text, behind a chat tool. Exposr turns all of it into one picture-first phone app: story rings, video, a reels feed and one-tap actions that flow back to the source systems overnight. It has since grown a way to act on what I learn: three real missions a week, each handed in with proof.',
  tags: ['Product strategy', 'UX design', 'AI agents', 'Next.js', 'Supabase', 'PWA'],
  stats: [
    { value: '7', label: 'Nightly routines in one app' },
    { value: '6', label: 'Tabs, from Today to Do' },
    { value: '369', label: 'Historical records migrated' },
    { value: '8', label: 'Research routines feeding one Inbox' },
  ],
  meta: [
    { label: 'Role', value: 'Product owner, PM and designer' },
    { label: 'Shipped', value: '25 November 2026, last release 3 December' },
    { label: 'Platform', value: 'Next.js PWA · Supabase · scheduled AI agents' },
    { label: 'Built with', value: 'Claude Code as engineering partner' },
  ],
};

export type Shot = { src: string; width: number; height: number; alt: string; caption: string };

export const SHOTS: Record<'morning' | 'reels' | 'plan' | 'doing' | 'desktop', Shot> = {
  morning: {
    src: '/work/exposr/morning.png',
    width: 1984,
    height: 1322,
    alt: 'Three phone screens: the Today tab with story rings and a lesson video card, a Morning Brief story slide, and the Watch tab with chapter chips.',
    caption: 'The morning ritual, as first released: Today, a Morning Brief story slide, and Watch with chapter chips that jump to the key moments.',
  },
  reels: {
    src: '/work/exposr/reels.png',
    width: 1984,
    height: 1322,
    alt: 'Three phone screens: a reels card recalling a story lesson, a founder-concept reel with its formula and a worked example, and the searchable Founder Glossary.',
    caption: 'Reels: a story lesson returned as a recall card, a founder concept with its formula and a naira example, and the Founder Glossary of 41 concepts.',
  },
  plan: {
    src: '/work/exposr/plan.png',
    width: 1304,
    height: 1322,
    alt: 'Two phone screens: a month calendar with a dot per drop and a day’s reports listed, and the Grow profile with the 26-week path.',
    caption: 'Calendar shows a dot per drop and lists a day’s reports; Grow shows the profile and the 26-week path to technical PM.',
  },
  doing: {
    src: '/work/exposr/do.png',
    width: 1984,
    height: 1322,
    alt: 'Three phone screens: the Do tab with this week’s missions and a question about what happened after the last one, a suggested mission with steps and a finish line, and Watch paused until the week’s missions are picked.',
    caption: 'Do, with sample missions: the week at a glance, a mission with its steps and finish line, and Watch paused until three missions are picked.',
  },
  desktop: {
    src: '/work/exposr/desktop.png',
    width: 2392,
    height: 1446,
    alt: 'The Do tab on a laptop: a sidebar with every section, this week’s missions on the left, and on the right what has shipped and each can-do with its stage.',
    caption: 'On a laptop, a sidebar replaces the tabs and Do uses two columns. Each can-do shows whether it’s learned, rehearsed, applied or proven.',
  },
};

export const PROBLEM = {
  lead: 'My AI routines produced valuable work every night, and I was using only a fraction of it.',
  points: [
    { b: 'Seven places to check.', t: 'A morning brief, a PM lesson built from a YouTube video, a founder story, an agency newsletter, an opportunity scan with drafts to send, an exposure scan and a market pulse each lived in its own artifact.' },
    { b: 'Text-heavy and phone-hostile.', t: 'A five-minute morning check became a 30-minute read, or got skipped.' },
    { b: 'Reading didn’t turn into doing.', t: 'Drafts sat unsent and lessons went unwatched, because the work and the action lived in different places.' },
    { b: 'No single view of progress.', t: 'Nothing answered “am I on track this week?” against my actual goals.' },
  ],
};

export const JOBS = [
  { job: 'See what matters today', when: 'First thing, under 5 minutes', done: 'Skim the day’s drops on one screen without reading a report' },
  { job: 'Learn the craft daily', when: 'Commute or a short break', done: 'Watch the key moment, take the quiz, mark it done' },
  { job: 'Act on opportunities', when: 'When a draft or lead lands', done: 'Copy, send and tick “I sent it” in under a minute' },
  { job: 'Stay honest about progress', when: 'Weekly', done: 'One glance at asks sent, things shipped and lessons done' },
  { job: 'Grow mind and spirit', when: 'Idle moments', done: 'A feed of short, verified, goal-aligned content' },
];

export const INSIGHT =
  'The routines didn’t need more content. They needed a better surface. People already take in information fast on a phone through stories, thumbnails and vertical reels. Pointing those formats at goal-aligned content, with an action attached to each item, turns an idle scroll into progress.';

export const GOALS = [
  'One tap from the home screen to today; no chat tool in the loop.',
  'Pictures and video first; any text is a headline plus three lines, with the full text one tap away.',
  'Every action is one tap, and it is written back to the source systems.',
  'Private by default: money, drafts and plans never ship in a public bundle.',
  'Keeps working on a bad connection, or if the database is down.',
];

export const NON_GOALS = [
  'Accounts, sharing or social features: it’s built for one person.',
  'Streaks or points that reset. A missed day never wipes out progress.',
  'Rebuilding the routines. Exposr is the surface; the routines stay the engine.',
];

export const METRICS = [
  { metric: 'Morning check time', target: 'Under 5 minutes' },
  { metric: 'Days opened per week', target: '6 of 7' },
  { metric: 'Drafts sent within 48 hours', target: '70% or more' },
  { metric: 'Lessons completed on their day', target: '5 of 7' },
  { metric: 'Opens that need the chat tool', target: 'Zero' },
];

export const RESEARCH = [
  { product: 'Instagram Stories', borrow: 'Today’s drops as story rings, 2 to 6 big-type slides each' },
  { product: 'YouTube', borrow: 'Thumbnails first, and chapter chips from each lesson’s real timestamps' },
  { product: 'TikTok and Reels', borrow: 'A vertical feed that re-weights from save, “more” and “less”' },
  { product: 'LinkedIn profile', borrow: 'Identity, trajectory and proof in one scroll on the Grow tab' },
  { product: 'Sunsama', borrow: 'Show only what’s due today; fold the backlog into one “catch up” row' },
  { product: 'Readwise Daily Review', borrow: '“Remember this”: past story lessons resurfaced daily' },
  { product: 'Apple Activity rings', borrow: 'One glance answers “am I on track this week?”' },
];

export const RESEARCH_NOTE =
  'Most “Life OS” content online is template marketing with little evidence behind it. The best-supported patterns were a short daily ritual, spaced resurfacing and visible progress, so the product is built around those three instead of a dashboard of everything. Mobile data costs in Nigeria pushed the platform towards a PWA, which installs from a link and needs far less storage and data than a store app.';

export const TABS = [
  { name: 'Today', like: 'Instagram', what: 'Story rings for the day’s drops, today’s lesson as a video card, the week’s scoreboard, habit tiles, drafts ready to send and a visual feed.' },
  { name: 'Do', like: 'a sprint board', what: 'What I finish learning becomes a can-do. I pick three missions a week, each with a day and an if-then plan, and hand in proof. A week later the app asks what happened.' },
  { name: 'Watch', like: 'YouTube', what: 'Today’s lesson with chapter chips that jump to the key moments, plus what’s coming up and what came before.' },
  { name: 'Reels', like: 'TikTok', what: 'A full-screen feed across eight pillars: faith, worship, mind, money, character, craft, builder and founder. A pause card every 15 reels asks what I’ll act on.' },
  { name: 'Calendar', like: 'GitHub’s contribution graph', what: 'A dot per kind of drop, open to-dos and habits; tap a day to see its reports.' },
  { name: 'Grow', like: 'LinkedIn', what: 'Profile, the 26-week path to technical PM, two bets, every draft, the idea board, courses built on request and a 41-concept Founder Glossary.' },
];

export const DECISIONS = [
  {
    decision: 'How the app gets the data',
    chose: 'A nightly mirror into Supabase',
    why: 'The routines’ databases are readable only from inside the AI tool, so a scheduled agent copies what changed each night. The cost is data up to a day old, which is fine for a morning ritual.',
  },
  {
    decision: 'How much to sync',
    chose: 'A content-hash diff',
    why: 'Each record is hashed, and only changed records are sent: about 10 a night instead of 369.',
  },
  {
    decision: 'Where history lives',
    chose: 'Bundled with the app, with live rows overriding',
    why: 'Pushing about 1 MB through agent tool calls would be slow and costly. As a bonus, the app still works if the database is down.',
  },
  {
    decision: 'Stack',
    chose: 'Next.js server rendering and Supabase',
    why: 'This data includes money, drafts and plans, so it must never ship in a public bundle. Server rendering keeps it behind the passcode, and the phone downloads finished pages.',
  },
  {
    decision: 'Auth and secrets',
    chose: 'Passcode, then a passkey or authenticator code',
    why: 'One user doesn’t need accounts, but the app holds private things. A second step is asked for every seven days on each device, with one-time recovery codes as the way back in. Row-level security is on with no public access, and secrets never pass through the AI chat: they’re set directly in the platform.',
  },
  {
    decision: 'Reports in the app',
    chose: 'Convert HTML to a meaning-only tree',
    why: 'Embedding third-party HTML is a security and design risk, and rebuilding each report type doesn’t scale. Keeping only meaning lets every report take on the app’s design.',
  },
  {
    decision: 'Feed ranking',
    chose: 'A weighted interleave with a daily seed',
    why: 'Reactions shift pillar weights, no two reels in a row share a pillar, and the order holds steady for the day. It’s explainable, with no cold-start problem.',
  },
  {
    decision: 'Engagement',
    chose: 'Calm progress over streaks',
    why: 'Rings and dots never reset, and a pause card asks what I’ll act on. The aim is progress, not time spent.',
  },
  {
    decision: 'Turning learning into action',
    chose: 'A lock, not a nudge',
    why: 'New lessons, Watch and Reels pause until I’ve picked three missions for the week, or when three are overdue. Review, the Inbox and the faith pages never lock, and nothing locks if the database can’t be reached.',
  },
  {
    decision: 'Where the speech models run',
    chose: 'On the phone',
    why: 'Whisper can transcribe a recording on the phone itself, and Piper reads aloud. The first voice model took over 45 seconds a question on my phone; Piper is about five times faster.',
  },
  {
    decision: 'Research on a free tier',
    chose: 'Many small jobs, spread across models',
    why: 'Free limits differ by model and change often, so each job tries a list of models and spaces out its calls. About 18 requests a day run eight research routines.',
  },
];

export const FLOW = [
  { name: 'Nightly AI routines', note: 'Brief, PM lesson, stories, agency desk, ideas and scans: seven drops a day, each written to its own database.' },
  { name: 'Sync agent · 03:47 and 08:47', note: 'Copies only changed records, re-sets report HTML as a safe tree, and writes my ticks and answers back to the source apps.' },
  { name: 'Builder agents · 02:51 to 04:13', note: 'A course builder stays three lessons ahead, a coach checks my proof and suggests missions, a curator adds about 12 verified reels, and each founder story becomes a carousel.' },
  { name: 'Research routines · through the day', note: 'Eight routines search, score each find against my brief and post it to the Inbox with a key I can revoke.' },
  { name: 'Supabase Postgres', note: 'A mirror of every record, an outbox of my actions, reels, courses, missions and the Inbox. Row-level security is on, and only the server can call it.' },
  { name: 'Next.js server on Vercel', note: 'Merges the bundled history with live rows and builds each screen behind two-step sign-in.' },
  { name: 'Phone · installable PWA', note: 'Stories, reels, readers and one-tap ticks, with an offline copy via the service worker.' },
];

export const DESIGN_CHANGES = [
  { problem: 'Many competing colours, red everywhere', fix: 'A neutral ramp with one accent blue; red only for “late”' },
  { problem: 'Emoji and mixed icon styles', fix: 'One icon set with a consistent stroke' },
  { problem: 'Flat, generic type', fix: 'Geist for the interface, Geist Mono for numbers, Newsreader serif for reading' },
  { problem: 'A muddy dark mode', fix: 'A graphite palette designed on its own terms, with a lighter accent for contrast' },
  { problem: 'A forgettable icon', fix: 'An “E” drawn as an open lens with an accent dot: exposure, focus' },
];

export const RELEASES = [
  { name: 'Command centre', what: 'Four tabs, story rings, the database mirror, nightly sync, passcode auth and the installable app.', why: 'The original problem' },
  { name: 'Redesign', what: 'A new design system, mark, type, icons and dark mode.', why: 'My own critique that v1 looked generic' },
  { name: 'Reels, glossary, everything in-app', what: 'The reels feed across eight pillars, a curator agent, 41 founder concepts, a native report reader, and in-app quizzes and answers.', why: 'Some drops still opened the chat tool, and I wanted founder literacy alongside PM skills' },
  { name: 'Recall, not re-reading', what: 'Daily review cards scheduled with FSRS, warm-up questions before each lesson, weekly work critiqued against a rubric, voice practice with feedback, and opt-in reminders.', why: 'Research into how people learn. Seeing something again isn’t the same as remembering it' },
  { name: 'Courses and stories', what: 'Name a topic and get a visual course, one lesson a day. Each night’s founder story is also set as a LinkedIn carousel, with licence-checked photos.', why: 'Topics the nightly PM lessons didn’t cover' },
  { name: 'Inbox and two-step sign-in', what: 'Every update in one place, scored, with repeats dropped and deadlines first. Passkeys, an authenticator app and recovery codes at the door.', why: 'The app icon showed a 4, and nothing in the app said what the four were' },
  { name: 'Do, and a desktop layout', what: 'Can-dos, three missions a week, proof checked overnight, and the lock. On a laptop, a sidebar replaces the tabs.', why: 'The app was teaching me more than I was using' },
];

export const HOW_I_RAN_IT = [
  { b: 'Problem first.', t: 'Goals and research came before code, and every decision is written down in the repo.' },
  { b: 'Review, don’t rubber-stamp.', t: 'Each release ended with me testing on my phone and writing a critique. Release 2 exists because I rejected release 1’s look.' },
  { b: 'Scope by outcome.', t: '“Everything in the app” became a testable requirement: zero links that open the chat tool, verified on real reports.' },
  { b: 'Guardrails over speed.', t: 'Secrets never passed through the chat, private data is never copied, and each release was verified end to end before it shipped.' },
];

export const RESULTS = [
  'All 369 historical records from five source apps render in the app, and nothing opens the chat tool.',
  'The write-back loop works: a habit ticked on the phone is saved at once and written back to its source app overnight.',
  'Real morning briefs, exposure scans and opportunity scans render natively, with playable video.',
  'The nightly sync runs on schedule and sends only what changed.',
  'The execution loop has run end to end: a mission picked, done, handed in with proof and checked overnight.',
];

export const RESULTS_NOTE =
  'Exposr went live on 25 November 2026, and it’s still running. Usage against the targets above is the next thing to report.';

export const NEXT = [
  { b: 'Usage against the targets:', t: 'the morning check, days opened and drafts sent, measured since launch.' },
  { b: 'Search across everything', t: 'with Postgres full-text search. Only the Inbox has search today.' },
];

export const SAAS_NOTE =
  'Could Exposr become a product where anyone states who they’re becoming and gets their own command centre? I scored the idea with the same rubric I use for every venture idea. It’s a strong fit, but it has no outside traction yet and real build risk: per-user data isolation, content rights, quote verification and per-user AI cost. So I parked it. The cheapest next test is a four-week concierge pilot with five people.';

export const LEARNED = [
  { b: 'The surface is the product.', t: 'The routines already produced the value; the gain came from changing where and how it showed up.' },
  { b: 'Constraints make the architecture.', t: 'Data readable only inside the AI tool, no secrets in chat and costly mobile data each forced a decision that beat the obvious path.' },
  { b: 'Hold the design bar early.', t: 'Rejecting v1’s look on day one was cheaper than polishing it later, and a written design system kept every later feature consistent.' },
  { b: 'AI-native delivery changes the PM’s job.', t: 'With an agent writing code, the bottleneck becomes clear requirements, fast review and taste.' },
  { b: 'Score your own ideas.', t: 'Running the SaaS idea through the same rubric as everything else kept a third bet from quietly eating time.' },
];
