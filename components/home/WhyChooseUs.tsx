
import Link from "next/link";
import {
  Calculator,
  MapPinned,
  FileText,
  Eye,
  Download,
  CalendarDays,
} from "lucide-react";

import styles from "./WhyChooseUs.module.css";

const features = [
  {
    icon: Calculator,
    title: "Automated Payroll Calculations",
    description:
      "Calculate earnings, deductions, and net pay using the information you provide.",
  },
  {
    icon: MapPinned,
    title: "50-State Coverage",
    description:
      "Create paystubs with state-specific payroll information across the United States.",
  },
  {
    icon: FileText,
    title: "Professional Templates",
    description:
      "Choose from multiple professionally designed paystub templates.",
  },
  {
    icon: Eye,
    title: "Instant Paystub Preview",
    description:
      "Review your paystub details and layout before completing your document.",
  },
  {
    icon: Download,
    title: "PDF Downloads",
    description:
      "Access your completed paystub document in a convenient PDF format.",
  },
  {
    icon: CalendarDays,
    title: "Pay Period & YTD Details",
    description:
      "Organize your pay dates, reporting periods, and year-to-date figures.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className={styles.whySection}>
      <div className={styles.container}>

        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>
            WHY STUBCREATOR
          </span>

          <h2>
            Everything You Need to{" "}
            <span>Create Paystubs</span>
          </h2>

          <p>
            Create professional-looking paystub documents with
            an easy-to-use process, flexible templates, and
            convenient features.
          </p>
        </div>

        <div className={styles.featuresGrid}>
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                className={styles.featureCard}
                key={feature.title}
              >
                <div className={styles.iconWrapper}>
                  <Icon
                    size={27}
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </div>

                <span className={styles.featureNumber}>
                  0{index + 1}
                </span>

                <h3>{feature.title}</h3>

                <p>{feature.description}</p>
              </div>
            );
          })}
        </div>

        <div className={styles.bottomAction}>
          <div>
            <h3>Ready to create your paystub?</h3>
            <p>Get started with our easy-to-use paystub generator.</p>
          </div>

          <Link
            href="/pay-stub-generator/"
            className={styles.ctaButton}
          >
            Create Your Paystub
            <span>→</span>
          </Link>
        </div>

      </div>
    </section>
  );
}
