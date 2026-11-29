import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link className="brand brand-light" href="/">
            <span className="brand-mark">A</span>
            <span className="brand-name">
              AURELIA <span>ESTATES</span>
            </span>
          </Link>
          <p>Exceptional homes. Considered living.</p>
        </div>
        <div className="footer-column">
          <span className="footer-label">Explore</span>
          <Link href="/properties">Properties</Link>
          <Link href="/about">Our story</Link>
          <Link href="/services">Our services</Link>
        </div>
        <div className="footer-column">
          <span className="footer-label">Get in touch</span>
          <a href="tel:+12125550184">+1 212 555 0184</a>
          <a href="mailto:hello@aureliaestates.com">
            hello@aureliaestates.com
          </a>
          <Link href="/contact">Visit our office ↗</Link>
        </div>
        <div className="footer-note">
          <span className="footer-label">A more personal approach</span>
          <p>
            A thoughtful partnership for finding a place to call your own.
          </p>
          <Link className="text-link light-link" href="/contact">
            Begin a conversation <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Aurelia Estates. All rights reserved.</span>
        <span>New York · Palm Beach · California</span>
      </div>
    </footer>
  );
}
