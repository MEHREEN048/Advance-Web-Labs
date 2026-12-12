import Layout from '../components/Layout';
import styles from '../styles/Portfolio.module.css';

export default function About() {
  const skills = [
    'JavaScript (ES6+)',
    'React & Next.js',
    'Flutter & Dart',
    'Python',
    'HTML5 & CSS Modules',
    'Git & GitHub',
    'Data Structures & AI Search',
    'REST APIs'
  ];

  return (
    <Layout>
      <main className={styles.main}>
        <h1 className={styles.pageTitle}>About Me</h1>
        <div className={styles.aboutGrid}>
          <img
            src="/profile.jpg"
            alt="Mehreen Profile"
            className={styles.profileImg}
          />
          <div>
            <h2>Background</h2>
            <p>
              I am <strong>Mehreen</strong> , a
              Computer Engineering Technology student passionate about bridging software
              engineering with practical problem-solving. From developing cross-platform
              mobile apps in Flutter to implementing heuristic search algorithms in Python,
              I enjoy turning concepts into clean, working code.
            </p>

            <h2>Interests</h2>
            <p>
              Full-stack web development, mobile UI/UX design, artificial intelligence,
              and modern DevOps workflows.
            </p>

            <h2>Technical Skills</h2>
            <div className={styles.skillsGrid}>
              {skills.map((skill) => (
                <span key={skill} className={styles.skillTag}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
}
