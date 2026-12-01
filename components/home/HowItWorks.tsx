
import Link from "next/link";
import Image from "next/image";
import styles from "./HowItWorks.module.css";

const steps = [
  {
    number: "01",
    title: "Enter Your Details",
    description:
      "Enter your company information, employee details, pay period, and earnings in our easy-to-use paystub generator.",
    icon: "/images/how-it-works/enter-details.jpg",
    iconAlt: "Enter paystub details",
  },
  {
    number: "02",
    title: "Automatic Calculations",
    description:
      "Our generator calculates earnings, deductions, taxes, and year-to-date amounts based on the information you provide.",
    icon: "/images/how-it-works/calculations.jpg",
    iconAlt: "Automatic payroll calculations",
  },
  {
    number: "03",
    title: "Preview & Download",
    description:
      "Preview your paystub, review the details, and download your document as a PDF.",
    icon: "/images/how-it-works/download-paystub.jpg",
    iconAlt: "Download paystub PDF",
  },
];

export default function HowItWorks() {
  return (
    <section className={styles.howSection}>
      <div className={styles.container}>

        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>
            SIMPLE PROCESS
          </span>

          <h2>
            Create Your Paystub in{" "}
            <span>3 Easy Steps</span>
          </h2>

          <p>
            Creating professional paystubs doesn't have to be
            complicated. Follow three simple steps and get your
            document ready in minutes.
          </p>
        </div>

        <div className={styles.stepsGrid}>
          {steps.map((step) => (
            <div className={styles.stepCard} key={step.number}>

              <div className={styles.cardTop}>
                <span className={styles.stepNumber}>
                  {step.number}
                </span>

                <div className={styles.stepIcon}>
                  <Image
                    src={step.icon}
                    alt={step.iconAlt}
                    width={38}
                    height={38}
                    className={styles.iconImage}
                  />
                </div>
              </div>

              <h3>{step.title}</h3>

              <p>{step.description}</p>

              <div className={styles.cardLine}></div>
            </div>
          ))}
        </div>

        <div className={styles.bottomCta}>
          <p>Ready to create your first paystub?</p>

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
