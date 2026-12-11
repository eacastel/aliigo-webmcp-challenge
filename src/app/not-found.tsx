import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link className={styles.brand} href="/" aria-label="Aliigo Action Layer home">
            <BrandMark />
            <span>Action Layer</span>
          </Link>
          <span className={styles.status}>WebMCP experiment</span>
        </div>
      </header>

      <section className={styles.content} aria-labelledby="not-found-title">
        <div className={styles.copy}>
          <p className={styles.kicker}>404 · Page not found</p>
          <h1 id="not-found-title">This route isn’t part of the action layer.</h1>
          <p className={styles.explanation}>
            The page may have moved, or the address may be incomplete. Return to the
            live experiment or check which WebMCP tools are available.
          </p>
          <nav className={styles.actions} aria-label="Page recovery options">
            <Link className={styles.primaryAction} href="/">
              Return to the experiment
            </Link>
            <Link className={styles.secondaryAction} href="/diagnostics">
              Open diagnostics
            </Link>
          </nav>
        </div>

        <div className={styles.signal} aria-hidden="true">
          <span>404</span>
          <div>
            <i />
            <p>Route unavailable</p>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <p>Aliigo Action Layer</p>
        <span>Built for people. Ready for their agents.</span>
      </footer>
    </main>
  );
}
