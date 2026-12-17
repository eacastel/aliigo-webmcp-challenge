import Link from "next/link";
import { BrandMark } from "./brand-mark";

export function SiteFooter() {
  return (
    <footer className="site-footer shell">
      <div>
        <BrandMark />
        <p>
          <b>Aliigo Action Layer</b>
          <span>An independent 2026 WebMCP Challenge experiment.</span>
        </p>
      </div>
      <nav aria-label="Footer navigation">
        <Link href="/diagnostics">WebMCP diagnostics</Link>
        <a href="https://github.com/eacastel/aliigo-webmcp-challenge">Source code</a>
      </nav>
    </footer>
  );
}
