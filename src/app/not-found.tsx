import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { RESUME } from "@/data/portfolio";

export default function NotFound() {
  return (
    <>
      <SiteHeader isHome={false} />
      <main id="main-content" className="not-found">
        <div className="container">
          <div className="not-found-box">
            <h1>This page does not exist.</h1>
            <p className="hero-lead">
              The address you followed is not part of this portfolio. You can
              return to the main page or download my resume directly.
            </p>
            <div className="hero-actions">
              <Link href="/" className="btn btn-primary">
                Return to portfolio
              </Link>
              <a href={RESUME.href} download className="btn btn-secondary">
                {RESUME.label}
              </a>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
