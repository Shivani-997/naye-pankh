function Footer() {

  // 🔥 Scroll function
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer
      id="contact"
      className="bg-linear-to-r from-orange-200 via-pink-200 to-yellow-200 
      text-gray-800 py-10 px-6"
    >

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 text-center md:text-left">
        
        {/* 🔥 LOGO + DESC */}
        <div>
          <h2 
            onClick={() => scrollToSection("home")}
            className="text-2xl font-bold text-orange-600 cursor-pointer"
          >
            NayePankh
          </h2>

          <p className="mt-2 text-sm">
            Empowering children through education, healthcare and skills.
          </p>
        </div>

        {/* 🔥 LINKS */}
        <div>
          <h3 className="font-semibold mb-2">Quick Links</h3>

          <ul className="space-y-1">
            <li 
              onClick={() => scrollToSection("home")}
              className="hover:text-orange-500 cursor-pointer transition"
            >
              Home
            </li>

            <li 
              onClick={() => scrollToSection("about")}
              className="hover:text-orange-500 cursor-pointer transition"
            >
              About
            </li>

            <li 
              onClick={() => scrollToSection("programs")}
              className="hover:text-orange-500 cursor-pointer transition"
            >
              Programs
            </li>

            <li 
              onClick={() => scrollToSection("contact")}
              className="hover:text-orange-500 cursor-pointer transition"
            >
              Contact
            </li>
          </ul>
        </div>

        {/* 🔥 CONTACT */}
        <div>
          <h3 className="font-semibold mb-2">Contact</h3>

          <p>Email: support@nayepankh.org</p>
          <p>Phone: +91 9876543210</p>

          {/* 🔥 SOCIAL */}
          <div className="flex justify-center md:justify-start gap-4 mt-3 text-xl">
            <span className="cursor-pointer hover:text-orange-500">🌐</span>
            <span className="cursor-pointer hover:text-orange-500">📷</span>
            <span className="cursor-pointer hover:text-orange-500">🐦</span>
          </div>
        </div>
      </div>

      {/* 🔥 BOTTOM */}
      <div className="text-center mt-8 text-sm">
        © 2026 NayePankh NGO. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;