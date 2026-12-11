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

        <figure className={styles.signal}>
          <div className={styles.signalLabel}>
            <span>Action route map</span>
            <i aria-hidden="true" />
          </div>

          <svg
            className={styles.routeMap}
            viewBox="0 0 420 300"
            role="img"
            aria-labelledby="route-map-title route-map-description"
          >
            <title id="route-map-title">Aliigo Action Layer route map</title>
            <desc id="route-map-description">
              Approved business knowledge flows through WebMCP tools to a shared
              human action, while the requested page branches to a disconnected 404 route.
            </desc>

            <path className={styles.activeRoute} d="M178 66H238" />
            <path className={styles.activeRoute} d="M320 104V146H244V190" />
            <path className={styles.missingRoute} d="M100 104V150H58V174" />

            <g className={styles.knowledgeNode}>
              <rect x="20" y="28" width="158" height="76" rx="10" />
              <circle cx="44" cy="52" r="7" />
              <path d="M41 52h6M44 49v6" />
              <text x="60" y="56">Approved knowledge</text>
              <text className={styles.nodeDetail} x="38" y="82">FACTS · SERVICES · POLICIES</text>
            </g>

            <g className={styles.toolNode}>
              <rect x="238" y="28" width="162" height="76" rx="10" />
              <path d="M260 47h12v12h-12zM264 51h12v12h-12z" />
              <text x="286" y="56">WebMCP tools</text>
              <text className={styles.nodeDetail} x="256" y="82">SAFE CAPABILITIES</text>
            </g>

            <g className={styles.missingNode}>
              <rect x="20" y="190" width="76" height="76" rx="10" />
              <text x="58" y="237" textAnchor="middle">404</text>
            </g>
            <path className={styles.routeBreak} d="M51 174l14 14M65 174l-14 14" />

            <g className={styles.actionNode}>
              <rect x="118" y="190" width="200" height="76" rx="10" />
              <path d="M140 224l7 7 13-16" />
              <text x="172" y="225">Shared action</text>
              <text className={styles.nodeDetail} x="140" y="248">AGENT PREPARES · HUMAN CONFIRMS</text>
            </g>

            <circle className={styles.routePulse} cx="208" cy="66" r="5" />
          </svg>

          <figcaption>
            Knowledge and capabilities still flow. This page&apos;s route does not.
          </figcaption>
        </figure>
      </section>

      <footer className={styles.footer}>
        <p>Aliigo Action Layer</p>
        <span>Built for people. Ready for their agents.</span>
      </footer>
    </main>
  );
}
