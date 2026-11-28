"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { BookingCta } from "@/components/BookingCta";
import styles from "./HowItWorks.module.css";

// Copy: docs/design/home-brief.md §3. Design, Development and Testing repeat weekly.
const STEPS = [
  {
    label: "Free 20-minute call",
    when: "Day 1 - 20 minutes",
    body: "We learn what you're building and whether we're a fit. After the call you get a written scope, timeline and milestones.",
    img: "/How it works/step1.webp",
    imgAlt: "Discovery call illustration",
  },
  {
    label: "Design",
    when: "Before each screen is built",
    body: "We design the screens your users will see, then get your approval before development begins.",
    weekly: true,
    img: "/How it works/step2.webp",
    imgAlt: "Design step illustration",
  },
  {
    label: "Development",
    when: "Weeks 2 onward",
    body: "You get a new working build on your phone every week, with progress tied to the agreed milestones.",
    weekly: true,
    img: "/How it works/step3.webp",
    imgAlt: "Development step illustration",
  },
  {
    label: "Testing",
    when: "Before submission",
    body: "Every build is tested before it reaches your phone, with full testing before submission.",
    weekly: true,
    img: "/How it works/step4.webp",
    imgAlt: "Testing step illustration",
  },
  {
    label: "Store submission",
    when: "End of build",
    body: "We handle App Store and Play Store submission and reviews.",
    img: "/How it works/step5.webp",
    imgAlt: "Store submission step illustration",
  },
  {
    label: "Launch",
    when: "Launch day",
    body: "Your app live on the App Store and Google Play Store.",
    img: "/How it works/step6.webp",
    imgAlt: "Launch step illustration",
  },
];

export function HowItWorks() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="process" className={styles.section} aria-labelledby="how-title">
      <div className={styles.inner}>
        <div className={styles.head}>
          <h2 id="how-title" className={styles.title}>
            Working builds weekly, paid in 30/40/30 milestones
          </h2>
          <p className={styles.lede}>
            From the first call to launch, design, development, and testing move
            in weekly cycles until your product is ready to ship.
          </p>
        </div>

        <ol className={styles.grid}>
          {STEPS.map((step, i) => (
            <motion.li
              key={step.label}
              className={styles.step}
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "250px 0px" }}
              transition={{
                duration: 0.4,
                delay: (i % 3) * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className={styles.stepNumber}>
                0{i + 1}
              </div>
              {step.img ? (
                <div className={`${styles.visual} ${styles.hasImg}`}>
                  <div className={styles.frame}>
                    <Image
                      src={step.img}
                      alt={step.imgAlt ?? ""}
                      width={1536}
                      height={1024}
                      sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 380px"
                      loading="lazy"
                      className={styles.shot}
                    />
                  </div>
                  {i % 3 !== 2 && (
                    <svg
                      className={styles.arrow}
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        d="M4 12h15m-5-5 5 5-5 5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </div>
              ) : (
                <div className={styles.visual}>
                  {i % 3 !== 2 && (
                    <svg
                      className={styles.arrow}
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        d="M4 12h15m-5-5 5 5-5 5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </div>
              )}

              <h3 className={styles.label} style={{ marginTop: "24px" }}>{step.label}</h3>
              <p className={styles.body}>{step.body}</p>

              <p className={styles.meta}>
                <span className={styles.metaItem}>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 20 20"
                    aria-hidden="true"
                  >
                    <rect
                      x="3"
                      y="4.5"
                      width="14"
                      height="12.5"
                      rx="2"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />
                    <path
                      d="M3 8.5h14M7 2.5v4M13 2.5v4"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </svg>
                  {step.when}
                </span>
                {step.weekly && (
                  <span className={styles.metaItem}>
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 20 20"
                      aria-hidden="true"
                    >
                      <path
                        d="M16 10a6 6 0 1 1-1.8-4.3M16 3.5v3.2h-3.2"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    Every week
                  </span>
                )}
              </p>
            </motion.li>
          ))}
        </ol>

        <div className={styles.ctaWrap}>
          <BookingCta location="process" variant="button" />
        </div>
      </div>
    </section>
  );
}



