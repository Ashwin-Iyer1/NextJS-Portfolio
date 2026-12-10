import { Suspense } from "react";

import ProjectExplorer, { ProjectCards } from "../components/ProjectExplorer";
import { explorerProjects, projectCategories } from "../data/explorerProjects";
import styles from "./projects.module.css";

export const metadata = {
  title: "Projects — Ashwin Iyer",
  description: "Software, engineering projects, and quantitative research by Ashwin Iyer, with links to source code and case studies.",
  alternates: { canonical: "/projects" },
};

export default function Projects() {
  return (
    <div className={`page-shell ${styles.page}`} id="page-content" tabIndex={-1}>
      <header className={styles.header}>
        <h1>Projects</h1>
      </header>
      <Suspense fallback={<ProjectCards projects={explorerProjects} />}>
        <ProjectExplorer projects={explorerProjects} categories={projectCategories} />
      </Suspense>
    </div>
  );
}
