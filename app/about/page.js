import styles from "./About.module.css";
import React from "react";
import Links from "../components/Links";
import SongList from "../components/SongList";
import Coc from "../components/COC";
import Link from "next/link";
import OuraDashboard from "../components/OuraDashboard";

export default function About() {
  return (
    <div className={styles.About}>
      <div
        className={`page-shell ${styles.mainContent}`}
        id="page-content"
        tabIndex={-1}
      >
        <section>
          <h2 className="section-title">About Me</h2>
          <div className={styles.cardGrid}>
            <div className={`glass-card ${styles.card}`}>
              <h3>Education</h3>
              <p>
                My name is Ashwin Iyer, a current junior at{" "}
                <b>Northeastern University</b> studying{" "}
                <b>Computer Science x Business Administration</b>.
              </p>
            </div>

            <div className={`glass-card ${styles.card}`}>
              <h3>Experience &amp; Projects</h3>
              <p>
                I have been hobby coding for around 10 years and have competed
                in two hackathons, <b>HackUTD</b> and <b>AIFAHacks</b>, winning
                both competitions. My current work spans{" "}
                <Link href="/projects" className={styles.projectLink}>
                  projects
                </Link>
                 {" "}in portfolio risk, signal processing, on-device machine learning, and developer tools. I like making the reasoning behind a result as usable as the interface.
              </p>
            </div>

            <div className={`glass-card ${styles.card}`}>
              <h3>Interests</h3>
              <p>
                Beyond coding, I enjoy working out, listening to music, and
                reading about financial markets. My top tracks and health stats
                are just below.
              </p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="section-title">Connect With Me</h2>
          <div className={styles.connectRow}>
            <div className={styles.linksWrap}>
              <Links />
            </div>
            <Link href="/resume" className={styles.resumeCta}>
              View my resume
              <span className={styles.ctaArrow} aria-hidden="true">
                &rarr;
              </span>
            </Link>
          </div>
        </section>

        <section>
          <h2 className="section-title">Top Songs This Week</h2>
          <div className={`glass-card ${styles.songsCard}`}>
            <SongList />
          </div>
        </section>

        <section>
          <h2 className="section-title">Health Stats (Oura)</h2>
          <div className={`glass-card ${styles.ouraCard}`}>
            <OuraDashboard showHeader={false} />
          </div>
        </section>

        <section>
          <div className={`glass-card ${styles.cocCard}`}>
            <Coc />
          </div>
        </section>
      </div>
    </div>
  );
}
