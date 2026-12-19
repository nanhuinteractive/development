"use client";

import { useState } from "react";

interface FAQItem {
  question: string;
  answer: string;
}

const FAQS: FAQItem[] = [
  {
    question: "What kind of websites do you build?",
    answer: "Premium marketing websites, SaaS/product sites, service-business websites and redesigns where presentation, performance and credibility matter."
  },
  {
    question: "Are the listed prices fixed?",
    answer: "They are starting points for common scopes. You receive a fixed project quote after the brief is clear, so there are no surprise hourly bills inside the agreed scope."
  },
  {
    question: "Do I own the website after delivery?",
    answer: "Yes. The final handover includes the production source code and project assets included in scope, so you are not dependent on Nanhu Interactive to keep the website operational."
  },
  {
    question: "Can you work with our existing brand?",
    answer: "Yes. We can extend an existing visual identity into a stronger digital system, or define a new web direction when the current brand is too limited for the site."
  },
  {
    question: "What happens after launch?",
    answer: "Every website includes 30 days of support and one free revision in the first month after launch. The optional $149/month care plan includes two revisions per month. All communication is via email or WhatsApp."
  }
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setActiveIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="section faq-section" id="faq">
      <div className="container faq-grid">
        <div className="faq-heading reveal">
          <div className="section-label">08 / FAQ</div>
          <h2>Questions serious buyers usually ask.</h2>
        </div>

        <div className="accordion reveal delay-1">
          {FAQS.map((faq, index) => {
            const isActive = activeIndex === index;
            return (
              <article key={index} className={`faq-item ${isActive ? "active" : ""}`}>
                <button onClick={() => toggleItem(index)} aria-expanded={isActive}>
                  <span>{faq.question}</span>
                  <i>+</i>
                </button>
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
