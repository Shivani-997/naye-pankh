function Programs() {
  const programs = [
    { title: "Education", icon: "📚", desc: "Empowering children through learning" },
    { title: "Healthcare", icon: "❤️", desc: "Providing medical support & awareness" },
    { title: "Skill Development", icon: "🛠", desc: "Building skills for future growth" },
    { title: "Community", icon: "🌍", desc: "Strengthening communities together" },
  ];

  return (
    <section id="programs" className="py-20 px-6 text-center 
    bg-linear-to-r from-orange-100 via-pink-100 to-yellow-100">

      <h2 className="text-4xl font-bold mb-12">
        Our Programs
      </h2>

      <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
        {programs.map((item, i) => (
          <div
            key={i}
            className="p-6 bg-white/70 backdrop-blur-lg rounded-xl shadow-lg 
            hover:scale-105 hover:shadow-xl transition duration-300"
          >
            <p className="text-4xl">{item.icon}</p>

            <h3 className="font-bold mt-3 text-lg">
              {item.title}
            </h3>

            <p className="text-sm text-gray-600 mt-2">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Programs;