import { useEffect, useRef } from "react";
import gsap from "gsap";

function About() {
  const ref = useRef(null);

  useEffect(() => {
    gsap.from(ref.current, {
      y: 80,
      opacity: 0,
      duration: 1,
    });
  }, []);

  return (
    <section
      id="about"
      ref={ref}
      className="py-20 px-6 md:px-16 bg-white"
    >
      {/* 🔥 HEADING */}
      <h2 className="text-4xl font-bold text-center mb-6 text-gray-900">
        About Us
      </h2>

      {/* 🔥 DESCRIPTION */}
      <p className="text-center max-w-2xl mx-auto mb-12 text-gray-800 text-lg font-medium">
        At NayePankh, we believe every child deserves equal opportunities
        to grow, learn and succeed in life.
      </p>

      {/* 🔥 CARDS */}
      <div className="grid md:grid-cols-3 gap-8">
        
        <div className="p-6 bg-orange-50 rounded-xl shadow-lg hover:scale-105 transition duration-300">
          <p className="text-4xl">📚</p>
          <h3 className="font-bold mt-3 text-lg text-gray-900">
            Education
          </h3>
          <p className="text-sm text-gray-700 mt-2">
            Providing quality education to underprivileged children.
          </p>
        </div>

        <div className="p-6 bg-pink-50 rounded-xl shadow-lg hover:scale-105 transition duration-300">
          <p className="text-4xl">❤️</p>
          <h3 className="font-bold mt-3 text-lg text-gray-900">
            Healthcare
          </h3>
          <p className="text-sm text-gray-700 mt-2">
            Ensuring health support and medical awareness.
          </p>
        </div>

        <div className="p-6 bg-yellow-50 rounded-xl shadow-lg hover:scale-105 transition duration-300">
          <p className="text-4xl">🛠</p>
          <h3 className="font-bold mt-3 text-lg text-gray-900">
            Skill Development
          </h3>
          <p className="text-sm text-gray-700 mt-2">
            Building skills for a brighter future.
          </p>
        </div>

      </div>
    </section>
  );
}

export default About;