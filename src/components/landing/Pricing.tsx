import { motion } from "motion/react";

const plans = [
  { name: "Free", price: "$0", features: ["2 templates", "Limited export"] },
  { name: "Pro", price: "$9", features: ["All templates", "Unlimited export", "AI Tools"] },
  { name: "Pro Plus", price: "$19", features: ["Everything", "Portfolio page"] },
];

export default function Pricing() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-16">Choose Your Plan</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((p, i) => (
            <div key={i} className="border border-gray-200 p-8 rounded-2xl shadow-sm">
              <h3 className="text-2xl font-bold mb-4">{p.name}</h3>
              <p className="text-4xl font-bold mb-6">{p.price}<span className="text-lg text-gray-500">/mo</span></p>
              <ul className="space-y-4 mb-8">
                {p.features.map((f, j) => <li key={j} className="text-gray-600">✓ {f}</li>)}
              </ul>
              <button className="w-full bg-gray-900 text-white py-3 rounded-full font-semibold hover:bg-gray-800 transition">
                Choose Plan
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
