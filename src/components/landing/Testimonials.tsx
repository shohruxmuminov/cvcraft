import { motion } from "motion/react";

export default function Testimonials() {
  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-16">What Users Say</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {[1, 2].map((t) => (
            <div key={t} className="bg-white p-8 rounded-2xl shadow-sm">
              <p className="text-gray-600 mb-6">"CVCraft made my job search so much easier. The templates are professional and easy to use."</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-200 rounded-full"></div>
                <div>
                  <h4 className="font-bold">John Doe</h4>
                  <p className="text-sm text-gray-500">Software Engineer</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
