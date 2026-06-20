import styles from "./page.module.css";

function Section({ id, title, children, alt }) {
  return (
    <section id={id} className={`${styles.section} ${alt ? styles.alt : ""}`}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>{title}</h2>
        {children}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.container}>
          <h1 className={styles.name}>Joseph Kunzler</h1>
          <p className={styles.tagline}>Developer &amp; Builder</p>
        </div>
      </header>

      <Section id="about" title="About">
        <p className={styles.text}>
          I&apos;m Joseph — a developer who enjoys building things for the web.
          This is my little corner of the internet where I share what I&apos;m
          working on and thinking about.
        </p>
      </Section>

      <Section id="blog" title="Blog" alt>
        <p className={styles.text}>Coming soon. Stay tuned.</p>
      </Section>

      <Section id="photos" title="Photos">
        <p className={styles.text}>Coming soon.</p>
      </Section>

      <footer className={styles.footer}>
        <div className={styles.container}>
          <p>&copy; {new Date().getFullYear()} Joseph Kunzler</p>
        </div>
      </footer>
    </div>
  );
}
