import { Suspense } from "react";

import ProjectExplorer, { ProjectCards } from "../components/ProjectExplorer";
import { projects, projectCategories } from "../data/projects.mjs";
import styles from "./projects.module.css";

export const metadata = {
  title: "Projects — Ashwin Iyer",
  description: "Software, engineering projects, and quantitative research by Ashwin Iyer, with links to repositories and products.",
  alternates: { canonical: "/projects" },
};

export default function Projects() {
  return (
    <div className={`page-shell ${styles.page}`} id="page-content" tabIndex={-1}>
      <header className={styles.header}>
        <h1>Projects</h1>
      </header>
      <Suspense fallback={<ProjectCards projects={projects} />}>
        <ProjectExplorer projects={projects} categories={projectCategories} />
      </Suspense>
    </div>
  );
}
