
"use client";

import { useRef } from "react";
import {
  Download,
  Calculator,
  FileCheck,
  ShieldCheck,
  Star,
  Quote,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import styles from "./CustomerReviews.module.css";

const highlights = [
  { icon: Download, value: "INSTANT", label: "PDF DOWNLOAD" },
  { icon: Calculator, value: "100%", label: "ACCURACY" },
  { icon: FileCheck, value: "1M+", label: "PAYSTUBS CREATED" },
  { icon: ShieldCheck, value: "2026", label: "TAX YEAR SUPPORT" },
];

const testimonials = [
  {
    review: "Thanks. Good professional looking, not too expensive.",
    source: "Facebook Customer",
  },
  {
    review: "Everything was easy and quick! I was very impressed.",
    source: "Facebook Customer",
  },
  // Add more genuine customer reviews here.
];

function Stars() {
  return (
    <div className={styles.stars} aria-label="5 star review">
      {Array.from({ length: 5 }).map((_, index) => (
        <Star key={index} size={15} fill="currentColor" />
      ))}
    </div>
  );
}

export default function CustomerReviews() {
  const sliderRef = useRef<HTMLDivElement>(null);

  const scrollReviews = (direction: "left" | "right") => {
    if (!sliderRef.current) return;

    const card = sliderRef.current.querySelector(
      `.${styles.testimonialCard}`
    );

    if (!card) return;

    const gap = 16;
    const amount = card.getBoundingClientRect().width + gap;

    sliderRef.current.scrollBy({
      left: direction === "right" ? amount : -amount,
      behavior: "smooth",
    });
  };

  return (
    <section className={styles.trustSection}>
      <div className={styles.backgroundOverlay} />

      <div className={styles.container}>
        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>
            CUSTOMER TRUST & SATISFACTION
          </span>

          <h2>
            Trusted by <span>135K+</span> Customers
            <br />
            for Quick Paystub Creation
          </h2>

          <p>
            Simple, convenient, and professional paystub
            creation trusted by customers.
          </p>
        </div>

        <div className={styles.highlightsGrid}>
          {highlights.map((item) => {
            const Icon = item.icon;

            return (
              <div className={styles.highlightCard} key={item.label}>
                <div className={styles.highlightIcon}>
                  <Icon size={22} />
                </div>

                <div>
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </div>
              </div>
            );
          })}
        </div>

        <div className={styles.reviewContent}>
          {/* RATING PANEL */}

          <div className={styles.ratingPanel}>
            <span className={styles.ratingLabel}>
              CUSTOMER RATING
            </span>

            <strong className={styles.ratingTitle}>
              Excellent
            </strong>

            <Stars />

            <div className={styles.ratingScore}>
              <strong>4.8</strong>
              <span>/ 5</span>
            </div>

            <p>Based on 774 reviews</p>
          </div>

          {/* MULTI-REVIEW SLIDER */}

          <div className={styles.sliderArea}>
            <div className={styles.sliderHeader}>
              <div>
                <h3>What Our Customers Say</h3>
                <p>Real feedback from our customers</p>
              </div>

              <div className={styles.sliderArrows}>
                <button
                  type="button"
                  onClick={() => scrollReviews("left")}
                  aria-label="Previous reviews"
                >
                  <ChevronLeft size={19} />
                </button>

                <button
                  type="button"
                  onClick={() => scrollReviews("right")}
                  aria-label="Next reviews"
                >
                  <ChevronRight size={19} />
                </button>
              </div>
            </div>

            <div className={styles.reviewsViewport} ref={sliderRef}>
              <div className={styles.reviewsTrack}>
                {testimonials.map((item, index) => (
                  <article
                    className={styles.testimonialCard}
                    key={`${item.source}-${index}`}
                  >
                    <div className={styles.testimonialTop}>
                      <div className={styles.quoteIcon}>
                        <Quote size={21} />
                      </div>

                      <Stars />
                    </div>

                    <p className={styles.testimonialText}>
                      “{item.review}”
                    </p>

                    <div className={styles.testimonialFooter}>
                      <div className={styles.customerAvatar}>
                        C{index + 1}
                      </div>

                      <div>
                        <strong>{item.source}</strong>
                        <span>Customer feedback</span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className={styles.sliderBottom}>
              <span>
                Showing {Math.min(2, testimonials.length)} of{" "}
                {testimonials.length} reviews
              </span>

              <span className={styles.sliderHint}>
                Use arrows to explore reviews
              </span>
            </div>
          </div>
        </div>

        <div className={styles.bottomMessage}>
          <span className={styles.bottomDot} />
          <p>
            Thank you to our customers for making StubCreator
            part of their paystub creation journey.
          </p>
        </div>
      </div>
    </section>
  );
}
