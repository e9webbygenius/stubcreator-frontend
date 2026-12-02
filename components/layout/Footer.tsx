
const COPYRIGHT_YEAR = 2026;

const footerTrustImages = {
  payments:
    "https://stubcreator.com/wp-content/uploads/2026/07/Payment-Methods.webp",
  satisfaction:
    "https://stubcreator.com/wp-content/uploads/2026/07/satisfaction-guarantee-1.svg",
  secure:
    "https://stubcreator.com/wp-content/uploads/2026/07/secure-ordering-1.svg",
  moneyBack:
    "https://stubcreator.com/wp-content/uploads/2026/07/money-back-guarantee-1.svg",
  compliance:
    "https://stubcreator.com/wp-content/uploads/2026/01/IRS_SSA-3.svg",
};

export default function Footer() {
  return (
    <footer className="site-footer">

      {/* Trust and Payment Strip */}
      <div className="footer-trust-strip">
        <div className="footer-trust-container">

          {/* Payment methods */}
          <div className="footer-payment">
            <h3>Secure Payment Via:</h3>
            <img
              src={footerTrustImages.payments}
              alt="PayPal, Stripe, Visa and Mastercard accepted"
              loading="lazy"
            />
          </div>

          {/* Trust badges */}
          <div className="footer-trust-badges">
            <img
              src={footerTrustImages.satisfaction}
              alt="Satisfaction Guaranteed"
              loading="lazy"
            />

            <img
              src={footerTrustImages.secure}
              alt="Secure Ordering"
              loading="lazy"
            />

            <img
              src={footerTrustImages.moneyBack}
              alt="Money Back Guarantee"
              loading="lazy"
            />
          </div>

          {/* Compliance */}
          <div className="footer-compliance">
            <img
              src={footerTrustImages.compliance}
              alt="IRS and SSA compliance shield"
              loading="lazy"
            />

            <div>
              <strong>2026 IRS &amp; SSA Compliant Layouts</strong>
              <span>Updated with the OBBBA</span>
            </div>
          </div>

        </div>
      </div>

      {/* Main Footer */}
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
          <a href="/terms-and-conditions/">Terms &amp; Conditions</a>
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
