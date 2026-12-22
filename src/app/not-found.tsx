import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";

export default function NotFound() {
  return (
    <>
      <SiteHeader isHome={false} />
      <main id="main-content" className="not-found">
        <div className="container">
          <div className="not-found-box">
            <div className="section-tag" style={{ marginBottom: 0 }}>
              404
            </div>
            <h1>Page not found.</h1>
            <p style={{ color: "var(--text-muted)" }}>
              The page you are looking for does not exist. Return to the main
              portfolio or download my CV directly.
            </p>
            <div className="hero-actions">
              <Link href="/" className="btn btn-primary">
                Back to Home
              </Link>
              <a
                href="/cv/Elissa_Twizeyimana_CV_Full_Stack_Engineer.pdf"
                download
                className="btn btn-outline"
              >
                Download CV (PDF)
              </a>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
