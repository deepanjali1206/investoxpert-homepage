
"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "How does InvestoXpert help me choose the right property?",
    answer: "Our advisors understand your requirements and guide you using market research, verified projects and personalized property recommendations.",
  },
  {
    question: "Do you charge any fees for consultation?",
    answer: "Contact our advisory team to understand the consultation process and any applicable charges.",
  },
  {
    question: "Can I get expert guidance for NRI investments?",
    answer: "Our team can help you understand property opportunities and the investment process for NRI buyers.",
  },
  {
    question: "How do I schedule a site visit or consultation?",
    answer: "Use the contact form or call our team to request a consultation or property visit.",
  },
  {
    question: "What documents are required to book a property?",
    answer: "The required documents depend on the property and transaction. Our advisors can guide you through the applicable requirements.",
  },
];

export default function FAQSection() {
  const [active, setActive] = useState<number | null>(0);

  return (
    <section className="bg-white px-5 py-24 lg:px-12">
      <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[.75fr_1.25fr]">
        <div>
          <p className="section-label">FREQUENTLY ASKED QUESTIONS</p>
          <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">
            Every Great Investment Starts With a Conversation
          </h2>
          <p className="mt-5 leading-7 text-gray-500">
            Still have questions? Explore answers to some of the most
            common queries from investors like you.
          </p>
          <a href="#contact"
            className="mt-8 inline-block font-bold text-[#ed3970]">
            VIEW ALL FAQs →
          </a>
        </div>

        <div className="divide-y divide-gray-200 border-y">
          {faqs.map((faq, index) => (
            <div key={faq.question} className="py-6">
              <button
                onClick={() => setActive(active === index ? null : index)}
                aria-expanded={active === index}
                className="flex w-full items-center justify-between gap-5 text-left">
                <span className="font-semibold text-gray-900 md:text-lg">
                  {faq.question}
                </span>
                {active === index
                  ? <Minus className="shrink-0 text-[#ed3970]"/>
                  : <Plus className="shrink-0 text-[#ed3970]"/>
                }
              </button>

              {active === index && (
                <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-500">
                  {faq.answer}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
