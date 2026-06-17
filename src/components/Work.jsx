import { motion } from "framer-motion";

function Work() {
  return (
    <section id="work" className="py-16 px-6 text-center">
      
      <h2 className="text-3xl font-bold mb-10 text-green-600">
        Our Work
      </h2>

      <div className="grid gap-6 md:grid-cols-3">
        
        {[ 
          "📚 Education Programs",
          "🍎 Food Drives",
          "🎒 School Supplies"
        ].map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            className="p-6 bg-white dark:bg-gray-900 text-black dark:text-white rounded-xl shadow hover:shadow-lg"
          >
            <h3 className="text-xl font-semibold mb-2">{item}</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Helping children grow and succeed.
            </p>
          </motion.div>
        ))}

      </div>

    </section>
  );
}

export default Work;