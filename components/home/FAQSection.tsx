
"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./FAQSection.module.css";

const faqs = [
  {
    question: "What is StubCreator?",
    answer:
      "StubCreator is an online paystub generator that helps you create professional-looking paystub documents by entering your company, employee, and payroll information.",
  },
  {
    question: "Is StubCreator free to use?",
    answer:
      "StubCreator offers a free first paystub each year. Additional paystubs are available for $4.99 each. Please check the pricing page for the latest details.",
  },
  {
    question: "How do I create a paystub?",
    answer:
      "Choose the paystub generator, enter your company and employee information, add your pay period and earnings details, review the information, and generate your paystub.",
  },
  {
    question: "Can I download my paystub as a PDF?",
    answer:
      "Yes. You can download your generated paystub as a PDF, making it easy to save, print, or share your document.",
  },
  {
    question: "Can I customize my paystub?",
    answer:
      "Yes. StubCreator offers different paystub templates and customization options so you can create a document that suits your needs.",
  },
  {
    question: "Does StubCreator support all US states?",
    answer:
      "StubCreator is designed to support paystub creation for users across the United States. Available state-specific options depend on the generator and the information you enter.",
  },
  {
    question: "Can I create paystubs on my mobile phone?",
    answer:
      "Yes. You can use the StubCreator website on your smartphone or download the StubCreator app for Android and iOS.",
  },
  {
    question: "Can I edit my information before downloading?",
    answer:
      "Yes. Review your entered information before generating your final document. If you need to make changes, return to the relevant fields and update them.",
  },
];

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const columns = [
    faqs
      .map((faq, index) => ({ ...faq, index }))
      .filter((faq) => faq.index % 2 === 0),

    faqs
      .map((faq, index) => ({ ...faq, index }))
      .filter((faq) => faq.index % 2 !== 0),
  ];

  const toggleFAQ = (index: number) => {
    setActiveIndex((current) => (current === index ? null : index));
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <section className={styles.faqSection}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />

      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <span className={styles.eyebrow}>
            <span className={styles.eyebrowDot}></span>
            HELP & SUPPORT
          </span>

          <h2 className={styles.heading}>
            Got Questions?
            <span> We've Got Answers.</span>
          </h2>

          <p className={styles.subtitle}>
            Everything you need to know about creating,
            customizing, and downloading paystubs with StubCreator.
          </p>
        </div>

        <div className={styles.faqGrid}>
          {columns.map((column, columnIndex) => (
            <div className={styles.faqColumn} key={columnIndex}>
              {column.map((faq) => {
                const isOpen = activeIndex === faq.index;
                const answerId = `faq-answer-${faq.index}`;

                return (
                  <div
                    className={`${styles.faqItem} ${
                      isOpen ? styles.active : ""
                    }`}
                    key={faq.question}
                  >
                    <button
                      type="button"
                      className={styles.question}
                      onClick={() => toggleFAQ(faq.index)}
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                    >
                      <span className={styles.questionNumber}>
                        {String(faq.index + 1).padStart(2, "0")}
                      </span>

                      <span className={styles.questionText}>
                        {faq.question}
                      </span>

                      <span className={styles.icon} aria-hidden="true">
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>

                    {isOpen && (
                      <div
                        id={answerId}
                        className={styles.answerWrapper}
                      >
                        <p className={styles.answer}>{faq.answer}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>

        <div className={styles.faqFooter}>
          <div className={styles.footerContent}>
            <div className={styles.footerIcon}>?</div>

            <div>
              <h3>Still have questions?</h3>
              <p>
                Visit our Help Center to find more information about
                StubCreator.
              </p>
            </div>
          </div>

          <Link href="/faq/" className={styles.helpButton}>
            Visit Help Center
            <span>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
