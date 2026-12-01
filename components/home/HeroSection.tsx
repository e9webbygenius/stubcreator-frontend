
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="hero-section">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-dot"></span>
            SIMPLE PAYROLL DOCUMENTS
          </div>

          <h1>
            Create Professional
            <span className="hero-highlight">
              {" "}Paystubs in Minutes
            </span>
          </h1>

          <p className="hero-description">
            Generate accurate, professional pay stubs with
            automated payroll calculations. Simple, secure,
            and designed for employees, freelancers and businesses.
          </p>

          <div className="hero-buttons">
            <Link
              href="/pay-stub-generator/"
              className="primary-button"
            >
              Generate Paystub Now
              <span>→</span>
            </Link>

            <Link
              href="/download-pay-stub-templates/"
              className="secondary-button"
            >
              View Templates
            </Link>
          </div>

          <div className="hero-trust">
            <div className="trust-item">
              <span className="trust-check">✓</span>
              First Paystub Free Every Year
            </div>

            <div className="trust-item">
              <span className="trust-check">✓</span>
              Automated Calculations
            </div>

            <div className="trust-item">
              <span className="trust-check">✓</span>
              Instant PDF Access
            </div>
          </div>

          <div className="hero-stats">
            <div>
              <strong>1M+</strong>
              <span>Paystubs Created</span>
            </div>

            <div>
              <strong>50</strong>
              <span>US States Supported</span>
            </div>

            <div>
              <strong>$4.99</strong>
              <span>Per Additional Stub</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-glow"></div>

          <div className="floating-label label-top">
            <span className="floating-icon">✓</span>
            Automated Calculations
          </div>

          <div className="paystub-card">
            <div className="paystub-header">
              <div>
                <div className="paystub-brand">STUBCREATOR</div>
                <span className="paystub-subtitle">
                  SAMPLE PAY STATEMENT
                </span>
              </div>

              <div className="paystub-status">SAMPLE</div>
            </div>

            <div className="paystub-company">
              <strong>ABC Company Inc.</strong>
              <span>Sample Company Address</span>
            </div>

            <div className="paystub-details">
              <div>
                <span>Employee</span>
                <strong>John Smith</strong>
              </div>

              <div>
                <span>Pay Date</span>
                <strong>08/28/2026</strong>
              </div>

              <div>
                <span>Pay Period</span>
                <strong>08/15 - 08/28</strong>
              </div>

              <div>
                <span>Pay Frequency</span>
                <strong>Bi-Weekly</strong>
              </div>
            </div>

            <div className="paystub-table">
              <div className="paystub-table-heading">
                <span>EARNINGS</span>
                <span>AMOUNT</span>
              </div>

              <div className="paystub-table-row">
                <span>Regular Pay</span>
                <strong>$2,000.00</strong>
              </div>

              <div className="paystub-table-row">
                <span>Overtime</span>
                <strong>$200.00</strong>
              </div>

              <div className="paystub-table-row">
                <span>Gross Pay</span>
                <strong>$2,200.00</strong>
              </div>
            </div>

            <div className="paystub-net">
              <div>
                <span>NET PAY</span>
                <small>Sample amount</small>
              </div>

              <strong>$1,750.00</strong>
            </div>

            <div className="paystub-footer">
              SAMPLE DOCUMENT · NOT FOR OFFICIAL USE
            </div>
          </div>

          <div className="floating-label label-bottom">
            <span className="floating-icon">↗</span>
            Ready for PDF Download
          </div>
        </div>
      </div>
    </section>
  );
}
