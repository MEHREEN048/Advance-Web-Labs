import Link from 'next/link';
import styles from '../styles/Portfolio.module.css';

export default function Layout({ children }) {
  return (
    <div className={styles.container}>
      <nav className={styles.navbar}>
        <Link href="/" className={styles.logo}>
          &lt;Mehreen.CET /&gt;
        </Link>
        <div className={styles.navLinks}>
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/projects">Projects</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </nav>

      {children}

      <footer className={styles.footer}>
        Mehreen | Computer Engineering Technology
      </footer>
    </div>
  );
}
