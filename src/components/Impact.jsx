import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function Impact() {
  const ref = useRef();

  useEffect(() => {
    const counters = ref.current.querySelectorAll("h3");

    counters.forEach(counter => {
      let target = +counter.dataset.target;
      let count = 0;

      ScrollTrigger.create({
        trigger: counter,
        start: "top 80%",
        onEnter: () => {
          let interval = setInterval(() => {
            count += target / 50;

            if (count >= target) {
              counter.innerText = target + "+";
              clearInterval(interval);
            } else {
              counter.innerText = Math.ceil(count);
            }
          }, 30);
        }
      });
    });
  }, []);

  return (
    <section
      ref={ref}
      className="py-20 px-6 text-center 
      bg-linear-to-r from-orange-100 via-pink-100 to-yellow-100"
    >
      <h2 className="text-4xl font-bold mb-10">
        Our Impact
      </h2>

      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        
        {/* 🔥 CARD 1 */}
        <div className="p-8 bg-white/70 backdrop-blur-lg rounded-xl shadow-lg hover:scale-105 transition">
          <h3 data-target="10000" className="text-5xl font-bold text-orange-500">0</h3>
          <p className="mt-2 text-gray-700">Lives Impacted</p>
        </div>

        {/* 🔥 CARD 2 */}
        <div className="p-8 bg-white/70 backdrop-blur-lg rounded-xl shadow-lg hover:scale-105 transition">
          <h3 data-target="2500" className="text-5xl font-bold text-pink-500">0</h3>
          <p className="mt-2 text-gray-700">Children Educated</p>
        </div>

        {/* 🔥 CARD 3 */}
        <div className="p-8 bg-white/70 backdrop-blur-lg rounded-xl shadow-lg hover:scale-105 transition">
          <h3 data-target="120" className="text-5xl font-bold text-yellow-600">0</h3>
          <p className="mt-2 text-gray-700">Volunteers</p>
        </div>

      </div>
    </section>
  );
}

export default Impact;