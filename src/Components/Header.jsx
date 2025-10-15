import React from "react";
import { useNavigate } from "react-router-dom"; // ✅ import navigation hook

function Header() {
  const navigate = useNavigate(); // ✅ create navigate function

  return (
    // Navbar
    <header className="flex justify-between items-center px-10 py-6 bg-white shadow-md">
      {/* Logo */}
      <h1
        className="text-2xl font-bold text-indigo-700 cursor-pointer"
        onClick={() => navigate("/")} // click on logo -> go to homepage
      >
        ResumePro
      </h1>

      {/* Navbar Links */}
      <nav className="space-x-8 hidden md:flex">
        <button
          onClick={() => navigate("/")}
          className="hover:text-indigo-600 font-medium"
        >
          Home
        </button>

        <button
  onClick={() => navigate("/about")}
  className="hover:text-indigo-600 font-medium"
>
  About
</button>


        <button
          onClick={() =>
            document
              .getElementById("features")
              ?.scrollIntoView({ behavior: "smooth" })
          }
          className="hover:text-indigo-600 font-medium"
        >
          Features
        </button>

        <button
          onClick={() => navigate("/pricing")}
          className="hover:text-indigo-600 font-medium"
        >
          Pricing
        </button>

        <button
  onClick={() => navigate("/contact")}
  className="hover:text-indigo-600 font-medium"
>
  Contact Us
</button>

      </nav>

      {/* ✅ Get Started Button */}
      <button
        onClick={() => navigate("/signup")} // 👈 ye signup page kholega
        className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-lg font-medium"
      >
        Get Started
      </button>
    </header>
  );
}

export default Header;
