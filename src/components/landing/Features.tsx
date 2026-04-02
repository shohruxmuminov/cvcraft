import { motion } from "motion/react";
import { FileText, Zap, ShieldCheck, Languages } from "lucide-react";

const features = [
  { icon: FileText, title: "ATS Friendly", description: "Optimized for applicant tracking systems." },
  { icon: Zap, title: "Fast Builder", description: "Create your CV in minutes." },
  { icon: ShieldCheck, title: "Professional", description: "Premium templates for any industry." },
  { icon: Languages, title: "Multilingual", description: "Uzbek, Russian, and English support." },
];

export default function Features() {
  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-16">Why CVCraft?</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((f, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition"
            >
              <f.icon className="w-12 h-12 text-blue-600 mb-6" />
              <h3 className="text-xl font-bold mb-2">{f.title}</h3>
              <p className="text-gray-600">{f.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
