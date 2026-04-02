import { motion } from "motion/react";

export default function Hero() {
  return (
    <section className="py-20 px-4 text-center">
      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-5xl md:text-7xl font-bold text-gray-900 mb-6"
      >
        Build a Professional CV in Minutes
      </motion.h1>
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto"
      >
        Create stunning, ATS-friendly resumes and cover letters in Uzbek, Russian, and English.
      </motion.p>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="flex gap-4 justify-center"
      >
        <button className="bg-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-700 transition">
          Build Resume
        </button>
        <button className="bg-white text-blue-600 border border-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-blue-50 transition">
          View Templates
        </button>
      </motion.div>
    </section>
  );
}
