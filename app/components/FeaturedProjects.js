import Link from "next/link";
import { featuredProjects } from "../data/projects";
import styles from "./FeaturedProjects.module.css";

export default function FeaturedProjects() {
  return (
    <div className={styles.grid}>
      {featuredProjects.map((project) => (
        <article className={styles.project} key={project.slug}>
          <h3>
            <Link href={`/projects/${project.slug}`}>{project.title}</Link>
          </h3>
          <p>{project.description}</p>
        </article>
      ))}
    </div>
  );
}
