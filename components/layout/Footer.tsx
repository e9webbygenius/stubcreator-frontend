
const COPYRIGHT_YEAR = 2026;
export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container">

        <div className="footer-about">
          <a href="/" className="brand-logo footer-logo">
            <span className="brand-icon">S</span>
            <span>
              Stub<span className="brand-highlight">Creator</span>
            </span>
          </a>

          <p>
            Create professional paystubs with automated
            payroll calculations. Simple tools for employees,
            freelancers and businesses.
          </p>
        </div>

        <div className="footer-column">
          <h3>Quick Links</h3>
          <a href="/">Home</a>
          <a href="/pay-stub-generator/">Paystub Generator</a>
          <a href="/advanced-paystub-generator/">Advanced Paystub</a>
          <a href="/download-pay-stub-templates/">Templates</a>
          <a href="/pricing/">Pricing</a>
        </div>

        <div className="footer-column">
          <h3>Resources</h3>
          <a href="/blog/">Blog</a>
          <a href="/faq/">FAQs</a>
          <a href="/pay-stub-knowledge-base/">Knowledge Base</a>
          <a href="/contact-us/">Contact Us</a>
        </div>

        <div className="footer-column">
          <h3>Information</h3>
          <a href="/about-us/">About Us</a>
          <a href="/privacy-policy/">Privacy Policy</a>
          <a href="/terms-and-conditions/">Terms & Conditions</a>
          <a href="/refund-policy/">Refund Policy</a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© {COPYRIGHT_YEAR} StubCreator. All rights reserved.</p>
        <p>Professional paystub creation made simple.</p>
      </div>
    </footer>
  );
}
