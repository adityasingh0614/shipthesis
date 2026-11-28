import type { ServiceFaq } from "./ServicePageLayout";
import styles from "./ServicePage.module.css";

export function ServiceFaqList({ faqs }: { faqs: ServiceFaq[] }) {
  return (
    <ul className={styles.faqList}>
      {faqs.map((faq, idx) => (
        <li key={faq.q}>
          <details className={styles.faqItem} open={idx === 0}>
            <summary className={styles.faqSummary}>
              <span className={styles.faqQuestionText}>{faq.q}</span>
              <svg
                className={styles.faqChevron}
                width="18"
                height="18"
                viewBox="0 0 18 18"
                aria-hidden="true"
              >
                <path
                  d="M4.5 7 9 11.5 13.5 7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </summary>
            <div className={styles.faqAnswer}>
              <p>{faq.a}</p>
            </div>
          </details>
        </li>
      ))}
    </ul>
  );
}

