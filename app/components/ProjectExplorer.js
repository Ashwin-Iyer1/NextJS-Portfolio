"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import styles from "../projects/projects.module.css";

export function ProjectCards({ projects }) {
  return (
    <div className={styles.grid}>
      {projects.map((project) => (
        <article className={styles.card} id={project.id} key={project.id}>
          <p className={styles.category}>{project.category}</p>
          <h2>{project.caseStudy ? <Link href={project.caseStudy}>{project.title}</Link> : project.title}</h2>
          <p className={styles.summary}>{project.summary}</p>
          <p className={styles.tags}>{project.tags.join(" · ")}</p>
          <div className={styles.links}>
            <a href={project.source} aria-label={`GitHub repository for ${project.title}`}>
              GitHub
            </a>
            {project.reference && <a href={project.reference}>Résumé</a>}
          </div>
          {project.contribution && (
            <details className={styles.details}>
              <summary>Details</summary>
              <p>{project.contribution}</p>
              <p>{project.evidence}</p>
              <p>{project.limitation}</p>
              <p>{project.attribution}</p>
            </details>
          )}
        </article>
      ))}
    </div>
  );
}

export default function ProjectExplorer({ projects, categories }) {
  const params = useSearchParams();
  const query = (params.get("q") ?? "").slice(0, 200);
  const discipline = params.get("discipline");
  const category = categories.includes(discipline) ? discipline : categories[0];
  const needle = query.trim().toLowerCase();
  const displayed = projects.filter((project) =>
    (category === categories[0] || project.category === category) &&
    [project.title, project.repo, project.summary, project.contribution, ...project.tags]
      .join(" ").toLowerCase().includes(needle),
  );

  function updateFilter(key, value) {
    const next = new URLSearchParams(params.toString());
    if (value && value !== categories[0]) {
      next.set(key, value);
    } else {
      next.delete(key);
    }
    const url = next.size ? `/projects?${next}` : "/projects";
    if (key === "q") {
      window.history.replaceState(null, "", url);
    } else {
      window.history.pushState(null, "", url);
    }
  }

  function resetFilters() {
    window.history.pushState(null, "", "/projects");
  }

  return (
    <>
      <div className={styles.controls} role="group" aria-label="Filter projects">
        <label>
          Search projects
          <input type="search" value={query} maxLength={200} onChange={(event) => updateFilter("q", event.target.value)} />
        </label>
        <label>
          Discipline
          <select value={category} onChange={(event) => updateFilter("discipline", event.target.value)}>
            {categories.map((option) => <option key={option}>{option}</option>)}
          </select>
        </label>
      </div>
      <p className={styles.resultCount} role="status">
        {displayed.length} {displayed.length === 1 ? "project" : "projects"}
      </p>
      {displayed.length ? (
        <ProjectCards projects={displayed} />
      ) : (
        <div className={styles.empty}>
          <h2>No matching projects</h2>
          <button type="button" onClick={resetFilters}>Reset filters</button>
        </div>
      )}
    </>
  );
}
