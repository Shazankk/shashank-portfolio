import type { Plugin } from 'vite';
import { site } from './src/site';
import { contact, education, projects, roles, toolkit } from './src/content';

const abs = (path = '/') => new URL(path, site.url).href;
const today = () => new Date().toISOString().slice(0, 10);
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function jsonLd() {
  const person = abs('/#person');
  const graph = [
    {
      '@type': 'ProfilePage',
      '@id': abs('/#page'),
      url: abs('/'),
      name: site.title,
      description: site.description,
      dateModified: today(),
      mainEntity: { '@id': person },
    },
    {
      '@type': 'Person',
      '@id': person,
      name: site.name,
      givenName: 'Shashank',
      familyName: 'Goud',
      jobTitle: site.jobTitle,
      description: site.description,
      url: abs('/'),
      image: abs('/og.png'),
      email: `mailto:${contact.email}`,
      address: { '@type': 'PostalAddress', addressLocality: site.locality, addressCountry: site.country },
      worksFor: { '@type': 'Organization', name: site.employer },
      alumniOf: education.map((e) => ({ '@type': 'CollegeOrUniversity', name: e.school })),
      hasCredential: education.map((e) => ({
        '@type': 'EducationalOccupationalCredential',
        name: e.course,
        recognizedBy: { '@type': 'CollegeOrUniversity', name: e.school },
      })),
      knowsAbout: toolkit.flatMap((t) => t.items.split(', ')),
      sameAs: [contact.linkedin, contact.github],
    },
    ...projects.map((p) => ({
      '@type': 'CreativeWork',
      '@id': abs(`/#${p.id}`),
      name: p.name,
      description: p.summary,
      ...(p.link ? { url: p.link.href } : {}),
      keywords: p.stack.join(', '),
      creator: { '@id': person },
    })),
  ];
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}

function llmsTxt() {
  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    `${site.name} works as a ${site.jobTitle.toLowerCase()} at ${site.employer} in ${site.locality}, UK, on energy and sensor data from building equipment, and builds and runs software products on the side.`,
    '',
    `- Website: ${abs('/')}`,
    `- Résumé: ${abs('/resume.html')}`,
    `- Email: ${contact.email}`,
    `- LinkedIn: ${contact.linkedin}`,
    `- GitHub: ${contact.github}`,
    '',
    '## Projects',
    '',
    ...projects.map(
      (p) => `- ${p.link ? `[${p.name}](${p.link.href})` : p.name} (${p.kind}, ${p.period}): ${p.summary} Built with ${p.stack.join(', ')}.`,
    ),
    '',
    '## Experience',
    '',
    ...roles.map((r) => `- ${r.title} at ${r.org}, ${r.place}, ${r.from} to ${r.to}`),
    '',
    '## Education',
    '',
    ...education.map((e) => `- ${e.course}, ${e.school}, ${e.years}`),
    '',
    '## Skills',
    '',
    ...toolkit.map((t) => `- ${t.area}: ${t.items}`),
    '',
  ];
  return lines.join('\n');
}

const robots = () =>
  ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'PerplexityBot', 'Google-Extended', 'Applebot-Extended']
    .map((bot) => `User-agent: ${bot}\nAllow: /\n`)
    .concat(['User-agent: *\nAllow: /\n', `Sitemap: ${abs('/sitemap.xml')}\n`])
    .join('\n');

const sitemap = () => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${abs('/')}</loc><lastmod>${today()}</lastmod><priority>1.0</priority></url>
  <url><loc>${abs('/resume.html')}</loc><lastmod>${today()}</lastmod><priority>0.8</priority></url>
</urlset>
`;

// Fills the page head from src/site.ts and emits robots.txt, sitemap.xml and llms.txt.
export default function seo(): Plugin {
  let ssr = false;
  return {
    name: 'portfolio-seo',
    configResolved(c) {
      ssr = !!c.build.ssr;
    },
    transformIndexHtml(html) {
      return html
        .replaceAll('%SITE_URL%', site.url)
        .replaceAll('%SITE_TITLE%', esc(site.title))
        .replaceAll('%SITE_DESCRIPTION%', esc(site.description))
        .replace('<!--json-ld-->', `<script type="application/ld+json">${jsonLd()}</script>`);
    },
    generateBundle() {
      if (ssr) return;
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots() });
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap() });
      this.emitFile({ type: 'asset', fileName: 'llms.txt', source: llmsTxt() });
    },
  };
}
