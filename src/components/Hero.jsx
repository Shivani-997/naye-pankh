import { useEffect, useRef } from "react";
import gsap from "gsap";

function Hero() {
  const title = useRef(null);
  const text = useRef(null);
  const btn = useRef(null);

  useEffect(() => {
    gsap.from(title.current, { y: -80, opacity: 0, duration: 1 });
    gsap.from(text.current, { y: 40, opacity: 0, delay: 0.5 });
    gsap.from(btn.current, { scale: 0, delay: 1 });
  }, []);

  return (
    <section
      id="home"
      className="h-screen flex flex-col justify-center items-center text-center px-6 relative overflow-hidden"
      style={{
        backgroundImage:
          "url('https://plus.unsplash.com/premium_photo-1722945629593-fff80220b79d?w=1000&auto=format&fit=crop&q=60')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* 🔥 PERFECT OVERLAY */}
      <div className="absolute inset-0 bg-linear-to-b from-black/70 via-black/60 to-black/80 z-0"></div>

      {/* 🔥 CONTENT */}
      <div className="relative z-10 text-white max-w-3xl">

        <h1
          ref={title}
          className="text-5xl md:text-6xl font-extrabold mb-4 drop-shadow-xl"
        >
          Give Wings to <span className="text-orange-400">Dreams</span> ✨
        </h1>

        <p
          ref={text}
          className="mb-6 text-lg md:text-xl text-gray-200 font-semibold drop-shadow-md"
        >
          NayePankh is dedicated to empowering children through education,
          healthcare, and skill development.
        </p>

        <div ref={btn} className="flex gap-4 justify-center flex-wrap">

          <button className="bg-orange-500 hover:bg-orange-600 px-6 py-3 rounded-full shadow-lg transition">
            Donate Now
          </button>

          <button className="border border-white px-6 py-3 rounded-full hover:bg-white hover:text-black transition shadow-lg">
            Learn More
          </button>

        </div>

      </div>
    </section>
  );
}

export default Hero;