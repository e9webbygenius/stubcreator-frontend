
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import styles from "./TemplatesSection.module.css";

const templates = [
  {
    name: "Standard Template",
    description: "A clean and simple professional paystub design.",
    image: "/images/paystub-templates/standard-template.webp",
  },
  {
    name: "Classic Template",
    description: "A traditional layout with organized payroll details.",
    image: "/images/paystub-templates/classic-template.webp",
  },
  {
    name: "Modern Template",
    description: "A modern design with a fresh professional look.",
    image: "/images/paystub-templates/modern-template.webp",
  },
  {
    name: "Professional Template",
    description: "An elegant and structured earnings statement.",
    image: "/images/paystub-templates/professional-template.webp",
  },
];

export default function TemplatesSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const total = templates.length;

  const previousIndex = (activeIndex - 1 + total) % total;
  const nextIndex = (activeIndex + 1) % total;

  const previousTemplate = templates[previousIndex];
  const activeTemplate = templates[activeIndex];
  const nextTemplate = templates[nextIndex];

  const goPrevious = () => {
    setActiveIndex(previousIndex);
  };

  const goNext = () => {
    setActiveIndex(nextIndex);
  };

  return (
    <section className={styles.templatesSection}>
      <div className={styles.container}>

        {/* SECTION HEADING */}

        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>
            EXPLORE OUR DESIGNS
          </span>

          <h2>
            Ready-Made Paystub{" "}
            <span>Templates</span>
          </h2>

          <p>
            Explore professionally designed paystub templates
            created for employees, contractors, freelancers,
            and small businesses.
          </p>
        </div>

        {/* TEMPLATE CAROUSEL */}

        <div className={styles.carouselWrapper}>

          <button
            type="button"
            className={`${styles.arrow} ${styles.previousArrow}`}
            onClick={goPrevious}
            aria-label="Previous template"
          >
            &#8592;
          </button>

          <div className={styles.carouselStage}>

            {/* LEFT PREVIEW */}

            <button
              type="button"
              className={`${styles.previewCard} ${styles.leftPreview}`}
              onClick={goPrevious}
              aria-label={`View ${previousTemplate.name}`}
            >
              <Image
                src={previousTemplate.image}
                alt={`${previousTemplate.name} preview`}
                width={900}
                height={600}
                sizes="(max-width: 650px) 0px, 28vw"
              />
            </button>

            {/* CENTER PREVIEW */}

            <div className={styles.activePreview} key={activeTemplate.name}>
              <div className={styles.mainImage}>
                <Image
                  src={activeTemplate.image}
                  alt={`${activeTemplate.name} large paystub preview`}
                  width={1200}
                  height={800}
                  priority
                  sizes="(max-width: 650px) 95vw, 65vw"
                />
              </div>

              <div className={styles.templateInfo}>
                <span className={styles.templateCount}>
                  TEMPLATE {String(activeIndex + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                </span>

                <h3>{activeTemplate.name}</h3>

                <p>{activeTemplate.description}</p>
              </div>
            </div>

            {/* RIGHT PREVIEW */}

            <button
              type="button"
              className={`${styles.previewCard} ${styles.rightPreview}`}
              onClick={goNext}
              aria-label={`View ${nextTemplate.name}`}
            >
              <Image
                src={nextTemplate.image}
                alt={`${nextTemplate.name} preview`}
                width={900}
                height={600}
                sizes="(max-width: 650px) 0px, 28vw"
              />
            </button>

          </div>

          <button
            type="button"
            className={`${styles.arrow} ${styles.nextArrow}`}
            onClick={goNext}
            aria-label="Next template"
          >
            &#8594;
          </button>

        </div>

        {/* PAGINATION DOTS */}

        <div className={styles.pagination}>
          {templates.map((template, index) => (
            <button
              key={template.name}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`${styles.dot} ${
                activeIndex === index ? styles.activeDot : ""
              }`}
              aria-label={`Show ${template.name}`}
              aria-current={activeIndex === index ? "true" : undefined}
            />
          ))}
        </div>

        {/* CTA */}

        <div className={styles.bottomAction}>
          <Link
            href="/download-pay-stub-templates/"
            className={styles.downloadButton}
          >
            Explore All Templates
            <span>→</span>
          </Link>

          <p>
            Choose your design and start creating your paystub.
          </p>
        </div>

      </div>
    </section>
  );
}
