export type Reading = { value: string; label: string };

export type Project = {
  id: string;
  name: string;
  kind: string;
  period: string;
  summary: string;
  points: string[];
  stack: string[];
  readings: Reading[];
  link?: { href: string; label: string };
  note?: string;
};

export const projects: Project[] = [
  {
    id: 'lens',
    name: 'Mindsett Lens',
    kind: 'Internal analytics platform at Mindsett',
    period: '2026',
    summary:
      'Mindsett’s platform for reading the health of a whole estate of monitored building equipment: which assets have started behaving differently, why, and what that costs a site. It started as a local testbench and now runs in production behind company sign-in.',
    points: [
      'Scores every asset from 0 to 100 against its own clean baseline, using robust statistics and drivers weighted for each class of equipment. It treats switched-off equipment as a state rather than a fault, and says whether a drop comes from how the asset is used or from the weather.',
      'Ranks the whole estate worst-first. Scoring for the shortlist runs in six set-based queries instead of about eleven per asset.',
      'Reads ClickHouse live over a slow private link, so every query aggregates on the server and returns only a few rows. One translation layer converts the app’s queries to ClickHouse, which caught a sampling median that would have quietly shifted every baseline.',
      'Writes each site’s energy report (carbon, savings, out-of-hours use), emails it on a schedule, and exports energy data for BI tools.',
    ],
    stack: ['FastAPI', 'ClickHouse', 'PostgreSQL', 'React', 'Recharts', 'Docker', 'Kubernetes', 'Azure Pipelines'],
    readings: [
      { value: '144M', label: 'rows read live' },
      { value: '13k+', label: 'assets scored' },
      { value: 'v1.38', label: 'current release' },
    ],
    note: 'Internal tool, so there is no public link.',
  },
  {
    id: 'knowledge',
    name: 'Mindsett Knowledge',
    kind: 'Data lineage map, led at Mindsett',
    period: '2026',
    summary:
      'An interactive map of the company’s PostgreSQL and TimescaleDB warehouse. It shows how every schema, table, view, column and metric connects, in plain English, so nobody has to read SQL to find out where a number comes from.',
    points: [
      'Builds the graph from the database’s own catalogue (view dependencies, foreign keys, materialised views, hypertables), then adds a curated layer of metric definitions.',
      'A snapshot taken at build time is baked into static JSON, so the deployed app never touches the database.',
      'Estimates the storage cost of each column and how much it is used across the view chain, then flags the heavy columns that are rarely used.',
      'A timeline scrubber shows when each part of the warehouse first appeared.',
    ],
    stack: ['React', 'TypeScript', 'd3-force', 'FastAPI', 'PostgreSQL', 'Kubernetes', 'Azure Pipelines'],
    readings: [
      { value: '2,231', label: 'nodes mapped' },
      { value: '2,442', label: 'relationships' },
      { value: '21', label: 'releases' },
    ],
    note: 'Internal tool, so there is no public link.',
  },
  {
    id: 'herdtrail',
    name: 'Herdtrail',
    kind: 'My own product, live',
    period: '2026',
    summary:
      'Livestock and poultry records for small farms. It is built for the phone in a farmer’s pocket and works in a field with no signal.',
    points: [
      'Offline first: changes wait in an outbox and replay once with an idempotency key, and syncing pulls only what changed since the last visit.',
      'Each farm’s data is kept separate by the database itself, using composite foreign keys, and a dedicated test suite checks it.',
      'Withdrawal-period countdowns tell a farmer when a treated animal is safe to sell.',
      'QR ear tags let anyone who finds a stray animal report it straight to the farm.',
    ],
    stack: ['React 19', 'TypeScript', 'Hono', 'Cloudflare Workers', 'D1', 'R2', 'Capacitor'],
    readings: [
      { value: '~240', label: 'automated tests' },
      { value: '16', label: 'database migrations' },
      { value: '90 KB', label: 'home page JS budget' },
    ],
    link: { href: 'https://herdtrail.com', label: 'herdtrail.com' },
  },
  {
    id: 'tickmybill',
    name: 'TickMyBill',
    kind: 'My own product, live',
    period: '2026',
    summary:
      'A free, private bill checker for homes and small businesses in Great Britain. It explains where the money goes, compares the bill with the average, adds it up again and writes a letter if something looks wrong.',
    points: [
      'Reads photos and PDFs of bills with OCR inside the browser, so a bill is never uploaded.',
      'Covers energy, council tax, water, broadband, mobile, parking tickets and business bills. Every price and rule links to its official source, such as Ofgem.',
      'Averages from bills people chose to share appear only once at least 20 bills back them, and businesses can read them through a keyed API.',
      'Runs on Cloudflare’s free plan, with usage and storage caps enforced in code so it can never run up a bill.',
    ],
    stack: ['React', 'TypeScript', 'Cloudflare Workers', 'D1', 'tesseract.js', 'pdf.js', 'Playwright'],
    readings: [
      { value: '~600', label: 'automated tests' },
      { value: '10', label: 'kinds of bill checked' },
      { value: '£0', label: 'monthly running cost' },
    ],
    link: { href: 'https://tickmybill.com', label: 'tickmybill.com' },
  },
  {
    id: 'cavaliers',
    name: 'Colchester Cavaliers',
    kind: 'Cricket club platform, live',
    period: '2025 to now',
    summary:
      'The club’s home online: fixtures, league tables, player stats, payments, a shop and sponsor pages, all kept up to date by an automated data pipeline.',
    points: [
      'An ingestor pulls match data from PlayCricket into Postgres twice a week. Writes are idempotent, failed matches go to a retry queue, and the cursor only moves on after a clean run.',
      'An early version pulled in about 160,000 unrelated matches and hit the database’s storage limit. I narrowed it to the club’s own matches and divisions.',
      'Player and league statistics are calculated inside Postgres functions, and sponsor visit counters update live.',
      'Player and fixture cards can be saved as images to share.',
    ],
    stack: ['React', 'TypeScript', 'Supabase', 'PostgreSQL', 'GitHub Actions', 'Cloudflare Pages'],
    readings: [
      { value: '255', label: 'commits' },
      { value: '78', label: 'migrations' },
      { value: '23', label: 'pages' },
    ],
    link: { href: 'https://www.colchestercavaliers.cc', label: 'colchestercavaliers.cc' },
  },
  {
    id: 'dispatch',
    name: 'Hackney dispatch',
    kind: 'Prototype',
    period: '2026',
    summary:
      'A job board for hackney carriage drivers. Rides are broadcast live, and exactly one driver wins each job.',
    points: [
      'New jobs go out to every online driver over WebSockets. Once a job is taken, it greys out on every other phone at the same moment.',
      'Each ride runs as its own single-threaded state machine, so two drivers accepting at once get a clean conflict instead of a double booking.',
      'Separate customer, driver and admin apps share one common package.',
    ],
    stack: ['React', 'Cloudflare Workers', 'Durable Objects', 'D1', 'Hono'],
    readings: [
      { value: '3', label: 'installable web apps' },
      { value: '2', label: 'Durable Objects' },
    ],
  },
  {
    id: 'motor-medic',
    name: 'AA Motor Medic',
    kind: 'Client website, live',
    period: '2025 to 2026',
    summary: 'The website and booking system for an independent MOT and repair garage in Ipswich.',
    points: [
      'A live MOT history lookup using the DVSA API. The OAuth exchange happens in a serverless function, so the credentials never reach the browser.',
      'Online booking that emails both the garage and the customer.',
      'Local-business structured data, plus conversion tracking for calls and bookings.',
    ],
    stack: ['React', 'TypeScript', 'Tailwind', 'Cloudflare Pages Functions'],
    readings: [
      { value: '8', label: 'pages' },
      { value: '10+', label: 'services listed' },
    ],
    link: { href: 'https://www.aamotormedic.com', label: 'aamotormedic.com' },
  },
];

export type Role = {
  org: string;
  title: string;
  place: string;
  from: string;
  to: string;
  points: string[];
};

export const roles: Role[] = [
  {
    org: 'Mindsett (Cloud FM)',
    title: 'Data Scientist',
    place: 'Colchester, UK',
    from: 'Jan 2022',
    to: 'now',
    points: [
      'Built and tuned end-to-end pipelines in Azure Synapse, Databricks and Logic Apps, cutting processing time by 40%.',
      'Designed lakehouse workflows for ingesting, transforming and serving telemetry from 200+ building assets.',
      'Developed an asset health algorithm based on power factor, harmonic distortion and anomaly scoring, improving predictive reliability by 30%.',
      'Built an assistant for asset engineers, running on local Ollama models, that suggests likely faults and fixes from an asset’s details.',
      'Automated energy anomaly reporting that led to a verified 12.5% cut in client energy use.',
    ],
  },
  {
    org: 'Reliance Jio Platforms',
    title: 'Data Analyst',
    place: 'Mumbai, India',
    from: 'Oct 2020',
    to: 'Sep 2021',
    points: [
      'Wrote Scala, Spark and Hive jobs on a petabyte-scale warehouse, making queries 35% faster.',
      'Built real-time streaming pipelines with Kafka and Flink for telecom event processing.',
      'Automated ETL with Airflow, reducing daily batch time by 40%.',
    ],
  },
  {
    org: 'VEM Tooling',
    title: 'Full Stack Developer (intern)',
    place: 'Pune, India',
    from: '2019',
    to: '2020',
    points: [
      'Shipped a product-catalogue Android app under 1.5 MB to the Play Store.',
      'Built the company website and an inventory dashboard.',
    ],
  },
];

export const education = [
  { course: 'MSc Data Science and AI', school: 'University of Essex', years: '2021 to 2022' },
  { course: 'BE Computer Engineering', school: 'University of Pune', years: '2016 to 2020' },
];

export const toolkit = [
  { area: 'Data engineering', items: 'Azure Synapse, Databricks, Spark, Kafka, Flink, Airflow, Logic Apps' },
  { area: 'Data and analysis', items: 'Python, SQL, Scala, R, DuckDB, PostgreSQL, TimescaleDB, InfluxDB' },
  { area: 'Reporting', items: 'Power BI, Grafana, Recharts, d3' },
  { area: 'Product', items: 'React, TypeScript, FastAPI, Hono, Cloudflare Workers, Supabase, Docker, Kubernetes' },
];

export const contact = {
  email: 'shashaankgoud@gmail.com',
  linkedin: 'https://www.linkedin.com/in/shagodji/',
  github: 'https://github.com/shazankk',
};
