import { motion } from "motion/react";

const faqs = [
  { q: "Is CVCraft free?", a: "Yes, we have a free plan with limited features." },
  { q: "Can I export to PDF?", a: "Yes, you can export your resume as a PDF file." },
  { q: "Does it support multiple languages?", a: "Yes, we support Uzbek, Russian, and English." },
];

export default function FAQ() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-16">Frequently Asked Questions</h2>
        <div className="space-y-8">
          {faqs.map((f, i) => (
            <div key={i} className="border-b border-gray-200 pb-8">
              <h3 className="text-xl font-bold mb-2">{f.q}</h3>
              <p className="text-gray-600">{f.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
