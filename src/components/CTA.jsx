function CTA() {
  return (
    <section className="py-20 px-6 text-center 
    bg-linear-to-r from-orange-500 via-pink-500 to-yellow-500 text-white relative overflow-hidden">

      {/* 🔥 Optional Glow Effect */}
      <div className="absolute inset-0 bg-white/10 blur-3xl"></div>

      <div className="relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Be the reason someone smiles 😊
        </h2>

        <p className="mb-6 text-lg text-white/90">
          Your small contribution can change someone's life forever.
        </p>

        <div className="flex justify-center gap-4 flex-wrap">
          
          {/* 🔥 Primary Button */}
          <button className="bg-white text-orange-600 px-6 py-3 rounded-full 
          font-semibold hover:scale-105 transition shadow-lg">
            Donate Now
          </button>

          {/* 🔥 Secondary Button */}
          <button className="border border-white px-6 py-3 rounded-full 
          hover:bg-white hover:text-orange-600 transition">
            Learn More
          </button>

        </div>
      </div>
    </section>
  );
}

export default CTA;