import { featuredProjects } from "../data/projects.mjs";
import styles from "./FeaturedProjects.module.css";

export default function FeaturedProjects() {
  return (
    <div className={styles.grid}>
      {featuredProjects.map((project) => (
        <article className={styles.project} key={project.id}>
          <h3>
            <a href={project.href}>{project.title}</a>
          </h3>
          <p>{project.summary}</p>
        </article>
      ))}
    </div>
  );
}
