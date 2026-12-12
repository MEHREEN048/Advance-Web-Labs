import Link from 'next/link';
import Layout from '../components/Layout';
import styles from '../styles/Portfolio.module.css';

export default function Home() {
  return (
    <Layout>
      <header className={styles.hero}>
        <div className={styles.heroContent}>
          <span className={styles.badge}> B.E. Tech</span>
          <h1 className={styles.heroTitle}>Hi, I&apos;m Mehreen.</h1>
          <p className={styles.heroSubtitle}>
            Computer Engineering Technology student building full-stack web apps,
            cross-platform mobile experiences, and intelligent algorithms.
          </p>
          <div className={styles.ctaGroup}>
            <Link href="/projects" className={styles.primaryBtn}>
              Explore My Projects
            </Link>
            <Link href="/contact" className={styles.secondaryBtn}>
              Get In Touch
            </Link>
          </div>
        </div>
      </header>
    </Layout>
  );
}
