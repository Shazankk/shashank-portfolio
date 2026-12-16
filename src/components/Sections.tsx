import { contact, education, projects, roles, toolkit, type Project } from '../content';

export function Hero() {
  return (
    <header className="hero">
      <h1 className="hero-name">
        Shashank
        <br />
        Goud
      </h1>
      <p className="hero-lead">
        Data scientist and engineer. I turn telemetry from buildings into numbers people can act on,
        and I build the software around them.
      </p>
      <p className="hero-body">
        I work at Mindsett (Cloud FM) in Colchester, UK, on energy and sensor data from critical
        building equipment. Outside work I build and run products for farms, sports clubs and local
        businesses.
      </p>
      <nav className="hero-links" aria-label="Contact">
        <a href={`mailto:${contact.email}`}>Email me</a>
        <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href={contact.github} target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href="/resume.html">Résumé</a>
      </nav>
    </header>
  );
}

function ProjectEntry({ p }: { p: Project }) {
  return (
    <article className="project" aria-labelledby={`p-${p.id}`}>
      <div className="project-head" data-event={p.id}>
        <h3 id={`p-${p.id}`}>{p.name}</h3>
        <p className="project-kind">
          {p.kind}, {p.period}
        </p>
      </div>
      <div className="project-body">
        <div className="project-text">
          <p className="project-summary">{p.summary}</p>
          <ul className="project-points">
            {p.points.map((pt) => (
              <li key={pt}>{pt}</li>
            ))}
          </ul>
          <p className="project-stack">Built with {p.stack.join(', ')}</p>
          {p.link ? (
            <a className="project-link" href={p.link.href} target="_blank" rel="noopener noreferrer">
              Visit {p.link.label}
            </a>
          ) : (
            p.note && <p className="project-note">{p.note}</p>
          )}
        </div>
        <dl className="readings">
          {p.readings.map((r) => (
            <div key={r.label}>
              <dt>{r.label}</dt>
              <dd>{r.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  );
}

export function Work() {
  return (
    <section className="section" aria-labelledby="work">
      <h2 id="work">Selected work</h2>
      <p className="section-intro">
        Two internal tools I built at Mindsett, and four things I build and run myself. Each red mark
        on the line is one of them.
      </p>
      {projects.map((p) => (
        <ProjectEntry key={p.id} p={p} />
      ))}
    </section>
  );
}

export function Experience() {
  return (
    <section className="section" aria-labelledby="experience">
      <h2 id="experience">Experience</h2>
      <ol className="roles">
        {roles.map((r) => (
          <li key={r.org} className="role">
            <p className="role-dates">
              {r.from} to {r.to}
            </p>
            <div>
              <h3>
                {r.title} at {r.org}
              </h3>
              <p className="role-place">{r.place}</p>
              <ul>
                {r.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
      <h3 className="subhead">Education</h3>
      <ul className="education">
        {education.map((e) => (
          <li key={e.course}>
            <span className="role-dates">{e.years}</span>
            <span>
              {e.course}, {e.school}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Toolkit() {
  return (
    <section className="section" aria-labelledby="toolkit">
      <h2 id="toolkit">Toolkit</h2>
      <dl className="toolkit">
        {toolkit.map((t) => (
          <div key={t.area}>
            <dt>{t.area}</dt>
            <dd>{t.items}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function Contact() {
  return (
    <footer className="section contact" aria-labelledby="contact">
      <h2 id="contact">Get in touch</h2>
      <p className="section-intro">
        I’m open to data engineering and data science roles, and to the occasional build for a local
        business. Email is the quickest way to reach me.
      </p>
      <a className="contact-email" href={`mailto:${contact.email}`}>
        {contact.email}
      </a>
      <nav className="hero-links" aria-label="Elsewhere">
        <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href={contact.github} target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href="/resume.html">Résumé</a>
      </nav>
      <p className="colophon">© {new Date().getFullYear()} Shashank Goud, Colchester, UK</p>
    </footer>
  );
}
