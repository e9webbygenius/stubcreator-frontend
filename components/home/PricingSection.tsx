
import Link from "next/link";
import styles from "./PricingSection.module.css";

export default function PricingSection() {
    return (
        <section className={styles.pricingSection}>
        <div className={styles.container}>

            <div className={styles.sectionHeading}>
            <span className={styles.eyebrow}>SIMPLE & TRANSPARENT PRICING</span>

            <h2>
                Start Creating Paystubs
                <span> for Free</span>
            </h2>

            <p>
                Get your first paystub free every year. No complicated
                subscriptions or hidden monthly fees.
            </p>
            </div>

            <div className={styles.pricingCard}>

            <div className={styles.cardTop}>
                <span className={styles.planLabel}>GET STARTED</span>
                <span className={styles.planBadge}>BEST WAY TO START</span>
            </div>

            <div className={styles.price}>
                <strong>$0</strong>
                <span>/ first paystub</span>
            </div>

            <p className={styles.priceDescription}>
                Your first paystub is free every year.
            </p>

            <div className={styles.divider}></div>

            <ul className={styles.features}>
                <li><span>✓</span> First paystub free every year</li>
                <li><span>✓</span> Automated payroll calculations</li>
                <li><span>✓</span> Professional paystub templates</li>
                <li><span>✓</span> Instant PDF access</li>
                <li><span>✓</span> Secure payment options</li>
            </ul>

            <Link href="/pay-stub-generator/" className={styles.ctaButton}>
                Create Your Free Paystub
                <span>→</span>
            </Link>

            <p className={styles.additionalPrice}>
                Additional paystubs: <strong>$4.99 each</strong>
            </p>

            </div>

            <p className={styles.bottomNote}>
            No monthly subscription required. Pay only when you need additional paystubs.
            </p>

        </div>
        </section>
    );
}
