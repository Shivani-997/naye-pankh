import { useState, useEffect } from "react";

function Navbar() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    const savedTheme = localStorage.getItem("theme");

    html.classList.remove("dark");

    if (savedTheme === "dark") {
      html.classList.add("dark");
      setDark(true);
    } else {
      setDark(false);
    }
  }, []);

  const toggleDark = () => {
    const html = document.documentElement;

    if (html.classList.contains("dark")) {
      html.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setDark(false);
    } else {
      html.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setDark(true);
    }
  };

  // 🔥 Scroll function
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      className="flex justify-between items-center px-8 py-4 
      bg-linear-to-r from-orange-100 via-pink-100 to-yellow-100 
      shadow-md backdrop-blur-lg transition-all duration-300 sticky top-0 z-50"
    >
      
      {/* 🔥 LOGO */}
      <h1
        onClick={() => scrollToSection("home")}
        className="text-orange-600 font-bold text-xl cursor-pointer"
      >
        NayePankh
      </h1>

      {/* 🔥 MENU */}
      <ul className="hidden md:flex gap-6 text-gray-800 font-medium">
        <li
          onClick={() => scrollToSection("home")}
          className="cursor-pointer hover:text-orange-500 transition"
        >
          Home
        </li>

        <li
          onClick={() => scrollToSection("about")}
          className="cursor-pointer hover:text-orange-500 transition"
        >
          About
        </li>

        <li
          onClick={() => scrollToSection("programs")}
          className="cursor-pointer hover:text-orange-500 transition"
        >
          Programs
        </li>

        <li
          onClick={() => scrollToSection("contact")}
          className="cursor-pointer hover:text-orange-500 transition"
        >
          Contact
        </li>
      </ul>

      {/* 🔥 RIGHT SIDE */}
      <div className="flex gap-4 items-center">
        
        {/* 🌙 Toggle */}
        <button
          onClick={toggleDark}
          className="text-xl p-2 rounded-full hover:bg-white/50 transition"
        >
          {dark ? "☀️" : "🌙"}
        </button>

        {/* 🔥 BUTTON */}
        <button
          onClick={() => scrollToSection("contact")}
          className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-full transition shadow"
        >
          Donate
        </button>
      </div>
    </nav>
  );
}

export default Navbar;