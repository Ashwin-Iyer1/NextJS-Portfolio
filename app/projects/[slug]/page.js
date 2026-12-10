import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, getProject } from "../../data/projects";
import styles from "./study.module.css";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.title} — Ashwin Iyer`,
    description: project.description,
    alternates: { canonical: `/projects/${slug}` },
    openGraph: {
      title: `${project.title} — Ashwin Iyer`,
      description: project.description,
      url: `/projects/${slug}`,
      type: "article",
    },
    twitter: {
      card: "summary",
      title: project.title,
      description: project.description,
    },
  };
}

function EvidenceLink({ href, children, className }) {
  return (
    <a
      href={href}
      className={className}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
      <span aria-hidden="true"> ↗</span>
    </a>
  );
}

export default async function ProjectStudy({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const related = projects
    .filter((item) => item.slug !== slug)
    .sort(
      (a, b) =>
        Number(b.discipline === project.discipline) -
        Number(a.discipline === project.discipline),
    )
    .slice(0, 2);
  return (
    <article
      className={`page-shell ${styles.page}`}
      id="page-content"
      tabIndex={-1}
    >
      <nav className={styles.breadcrumb} aria-label="Breadcrumb">
        <Link href="/projects">Projects</Link>
        <span aria-hidden="true">/</span>
        <span>{project.shortTitle}</span>
      </nav>
      <header className={styles.hero}>
        <div>
          <p className={styles.eyebrow}>{project.category}</p>
          <h1>{project.title}</h1>
          <p className={styles.kicker}>{project.kicker}</p>
          <p className={styles.description}>{project.description}</p>
          <div className={styles.actions}>
            <EvidenceLink href={project.source} className={styles.textLink}>
              Explore source
            </EvidenceLink>
            {project.resource && (
              <EvidenceLink href={project.resource.href} className={styles.textLink}>
                {project.resource.label}
              </EvidenceLink>
            )}
          </div>
        </div>
      </header>
      <dl className={styles.facts}>
        {project.facts.map(({ value, label }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
        <div>
          <dt>Contribution</dt>
          <dd className={styles.role}>{project.role}</dd>
        </div>
      </dl>
      <nav className={styles.contents} aria-label="Case study sections">
        <a href="#overview">Overview</a>
        <a href="#workflow">Workflow</a>
        <a href="#architecture">Architecture</a>
        <a href="#decisions">Decisions</a>
        <a href="#evidence">Evidence</a>
      </nav>
      <section
        className={styles.overview}
        id="overview"
        aria-labelledby="overview-title"
      >
        <div>
          <h2 id="overview-title">Overview</h2>
        </div>
        <div className={styles.prose}>
          <p>{project.problem}</p>
          <p>{project.solution}</p>
        </div>
      </section>
      <section
        className={styles.workflow}
        id="workflow"
        aria-labelledby="workflow-title"
      >
        <h2 id="workflow-title">Workflow</h2>
        <ol className={styles.steps}>
          {project.workflow.map((step, index) => (
            <li key={step}>
              <span aria-hidden="true">0{index + 1}</span>
              <p>{step}</p>
            </li>
          ))}
        </ol>
      </section>
      <section
        id="architecture"
        className={styles.section}
        aria-labelledby="architecture-title"
      >
        <h2 id="architecture-title">Architecture</h2>
        <ol className={styles.pipeline}>
          {project.architecture.map((stage, index) => (
            <li key={stage.title}>
              <span className={styles.stageNumber}>0{index + 1}</span>
              <h3>{stage.title}</h3>
              <p>{stage.detail}</p>
            </li>
          ))}
        </ol>
      </section>
      <section
        id="decisions"
        className={styles.section}
        aria-labelledby="decisions-title"
      >
        <h2 id="decisions-title">Decisions & tradeoffs</h2>
        <div className={styles.decisions}>
          {project.decisions.map((decision) => (
            <div key={decision.title}>
              <h3>{decision.title}</h3>
              <p>{decision.detail}</p>
            </div>
          ))}
        </div>
      </section>
      <section
        id="evidence"
        className={styles.section}
        aria-labelledby="evidence-title"
      >
        <h2 id="evidence-title">Evidence</h2>
        <div className={styles.evidence}>
          {project.evidence.map((item) => (
            <EvidenceLink
              key={item.href}
              href={item.href}
              className={styles.evidenceCard}
            >
              <h3>{item.label}</h3>
              <p>{item.detail}</p>
            </EvidenceLink>
          ))}
        </div>
        <aside className={styles.limits}>
          <h3>Scope & limitations</h3>
          <p>{project.limitations}</p>
        </aside>
      </section>
      <section className={styles.related} aria-labelledby="related-title">
        <div>
          <h2 id="related-title">Related projects</h2>
        </div>
        {related.map((item) => (
          <Link key={item.slug} href={`/projects/${item.slug}`}>
            <span>{item.category}</span>
            <strong>{item.title}</strong>
            <span aria-hidden="true">↗</span>
          </Link>
        ))}
      </section>
    </article>
  );
}
