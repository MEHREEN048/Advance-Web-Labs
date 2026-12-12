import { useState } from 'react';
import Layout from '../components/Layout';
import styles from '../styles/Portfolio.module.css';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('Sending...');

    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });

    const data = await res.json();
    if (res.ok) {
      setStatus(`✓ ${data.message}`);
      setFormData({ name: '', email: '', message: '' });
    } else {
      setStatus(`✕ ${data.message}`);
    }
  };

  return (
    <Layout>
      <main className={styles.main}>
        <h1 className={styles.pageTitle}>Contact Me</h1>
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.inputGroup}>
            <label>Name</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>
          <div className={styles.inputGroup}>
            <label>Email</label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>
          <div className={styles.inputGroup}>
            <label>Message</label>
            <textarea
              rows="5"
              required
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            />
          </div>
          <button type="submit" className={styles.submitBtn}>
            Send Message
          </button>
          {status && <p className={styles.statusMsg}>{status}</p>}
        </form>
      </main>
    </Layout>
  );
}
