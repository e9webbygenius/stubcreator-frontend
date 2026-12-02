import Image from "next/image";
import Link from "next/link";
import styles from "./AppSection.module.css";

export default function AppSection() {
  return (
    <section className={styles.appSection}>
      <div className={styles.container}>

        {/* Left Content */}
        <div className={styles.content}>
          <span className={styles.eyebrow}>
            STUBCREATOR MOBILE APP
          </span>

          <h2 className={styles.heading}>
            Create Paystubs
            <span> Anytime, Anywhere.</span>
          </h2>

          <p className={styles.description}>
            Take your payroll documents with you wherever you go.
            Create, customize, and download professional paystubs
            directly from your smartphone with the StubCreator app.
          </p>

          <div className={styles.features}>
            <div className={styles.feature}>
              <span className={styles.check}>✓</span>
              Create paystubs in minutes
            </div>

            <div className={styles.feature}>
              <span className={styles.check}>✓</span>
              Easy-to-use mobile interface
            </div>

            <div className={styles.feature}>
              <span className={styles.check}>✓</span>
              Download and share PDF paystubs
            </div>

            <div className={styles.feature}>
              <span className={styles.check}>✓</span>
              Available for Android and iOS
            </div>
          </div>

          
        <div className={styles.storeButtons}>
        <a
            href="https://play.google.com/store/apps/details?id=com.webbygenius.stubcreatorapp"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Download StubCreator on Google Play"
        >
            <Image
            src="/images/android_store.webp"
            alt="Get it on Google Play"
            width={190}
            height={57}
            className={styles.storeBadge}
            />
        </a>

        <a
            href="https://apps.apple.com/in/app/stubcreator-paystub-generator/id1564442851"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Download StubCreator on the App Store"
        >
            <Image
            src="/images/app_store.webp"
            alt="Download on the App Store"
            width={170}
            height={57}
            className={styles.storeBadge}
            />
        </a>
        </div>


          <Link
            href="/pay-stub-generator/"
            className={styles.webLink}
          >
            Or create a paystub on our website →
          </Link>
        </div>

        {/* Right Video */}
        <div className={styles.visual}>
          <div className={styles.videoWrapper}>
            <video
              className={styles.video}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="StubCreator mobile app demonstration"
            >
              <source
                src="https://stubcreator.com/wp-content/uploads/2026/11/Stub-Creator-Mobile.mp4"
                type="video/mp4"
              />
              Your browser does not support HTML video.
            </video>
          </div>

          <div className={styles.videoCaption}>
            <span className={styles.liveDot}></span>
            Your payroll documents, right at your fingertips
          </div>
        </div>

      </div>
    </section>
  );
}
