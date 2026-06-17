function Testimonials() {
  const data = [
    {
      name: "Ravi",
      text: "This NGO helped me complete my education.",
      avatar: "https://i.pravatar.cc/100?img=1"
    },
    {
      name: "Anjali",
      text: "Amazing work for society ❤️",
      avatar: "https://i.pravatar.cc/100?img=5"
    },
    {
      name: "Rahul",
      text: "Great initiative for children.",
      avatar: "https://i.pravatar.cc/100?img=3"
    }
  ];

  return (
    <section className="py-20 px-6 text-center 
    bg-linear-to-r from-orange-100 via-pink-100 to-yellow-100">

      <h2 className="text-4xl font-bold mb-12">
        Testimonials
      </h2>

      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {data.map((item, i) => (
          <div
            key={i}
            className="p-6 bg-white/70 backdrop-blur-lg rounded-xl shadow-lg 
            hover:scale-105 transition duration-300"
          >
            {/* ⭐ Stars */}
            <div className="text-yellow-400 text-lg mb-2">
              ⭐⭐⭐⭐⭐
            </div>

            {/* 💬 Text */}
            <p className="text-gray-700 mb-4 italic">
              "{item.text}"
            </p>

            {/* 👤 Avatar + Name */}
            <div className="flex items-center justify-center gap-3">
              <img
                src={item.avatar}
                alt={item.name}
                className="w-10 h-10 rounded-full"
              />
              <h4 className="font-bold">
                {item.name}
              </h4>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;