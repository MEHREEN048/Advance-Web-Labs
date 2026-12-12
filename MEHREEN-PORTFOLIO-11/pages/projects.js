import fs from 'fs';
import path from 'path';
import Layout from '../components/Layout';
import styles from '../styles/Portfolio.module.css';

export async function getStaticProps() {
  const filePath = path.join(process.cwd(), 'data', 'projects.json');
  const jsonData = fs.readFileSync(filePath, 'utf-8');
  const projects = JSON.parse(jsonData);

  return {
    props: {
      projects,
    },
  };
}

export default function Projects({ projects }) {
  return (
    <Layout>
      <main className={styles.main}>
        <h1 className={styles.pageTitle}>Featured Projects</h1>
        <div className={styles.projectsGrid}>
          {projects.map((project) => (
            <div key={project.id} className={styles.card}>
              <div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className={styles.techRow}>
                  {project.tech.map((item) => (
                    <span key={item} className={styles.techPill}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              <div className={styles.cardLinks}>
                <a href={project.github} target="_blank" rel="noreferrer">
                  GitHub Repo →
                </a>
                {project.demo !== '#' && (
                  <a href={project.demo} target="_blank" rel="noreferrer">
                    Live Demo →
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </main>
    </Layout>
  );
}
