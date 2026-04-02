import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { X } from "lucide-react";

export default function Templates() {
  const [hovered, setHovered] = useState<number | null>(null);
  const [selectedTemplate, setSelectedTemplate] = useState<number | null>(null);

  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-16">Professional Templates</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map((t) => (
            <motion.div 
              key={t}
              className="relative rounded-2xl overflow-hidden cursor-pointer"
              onMouseEnter={() => setHovered(t)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => setSelectedTemplate(t)}
            >
              <motion.div 
                animate={{ scale: hovered === t ? 1.05 : 1 }}
                className="bg-gray-100 h-96 flex items-center justify-center text-gray-400"
              >
                Template {t} Preview
              </motion.div>
              
              {hovered === t && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute inset-0 bg-black/40 flex items-center justify-center"
                >
                  <button className="bg-white text-gray-900 px-6 py-2 rounded-full font-semibold hover:bg-gray-100 transition">
                    View Template
                  </button>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedTemplate !== null && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedTemplate(null)}
          >
            <motion.div 
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="bg-white p-8 rounded-2xl max-w-2xl w-full relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setSelectedTemplate(null)}
                className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full"
              >
                <X />
              </button>
              <h3 className="text-3xl font-bold mb-4">Template {selectedTemplate} Details</h3>
              <div className="bg-gray-100 h-96 flex items-center justify-center text-gray-400 rounded-xl mb-6">
                Large Template {selectedTemplate} View
              </div>
              <button className="w-full bg-blue-600 text-white py-3 rounded-full font-semibold hover:bg-blue-700 transition">
                Use This Template
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
