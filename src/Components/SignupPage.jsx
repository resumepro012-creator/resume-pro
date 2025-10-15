import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const SignupPage = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    date: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    const userData = {
      username: formData.username,
      email: formData.email,
      password: formData.password,
      date: formData.date,
    };

    localStorage.setItem("userData", JSON.stringify(userData));
    alert("Account created successfully!");

    setFormData({
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
      date: "",
    });
  };

  // Animation Variants
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-100 to-purple-100 flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      {/* Card Container */}
      <motion.div
        className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden border border-gray-100"
        initial={{ opacity: 0, scale: 0.9, y: 50 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, type: 'spring' }}
        whileHover={{
          scale: 1.02,
          boxShadow: "0 10px 30px rgba(99,102,241,0.2)",
        }}
      >
        {/* Header */}
        <motion.div
          className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 text-center"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.h1
            className="text-3xl font-bold text-white"
            whileHover={{ scale: 1.05 }}
          >
            Create Account
          </motion.h1>
        </motion.div>

        {/* Form Section */}
        <div className="p-6">
          <motion.form
            onSubmit={handleSubmit}
            className="space-y-4"
            initial="hidden"
            animate="visible"
            transition={{ staggerChildren: 0.1 }}
          >
            {/* Input Component Reusable Style */}
            {[
              { label: "Username", name: "username", type: "text", placeholder: "Enter your username" },
              { label: "Email", name: "email", type: "email", placeholder: "Enter your email" },
              { label: "Password", name: "password", type: "password", placeholder: "Enter your password" },
              { label: "Confirm Password", name: "confirmPassword", type: "password", placeholder: "Confirm your password" },
              { label: "Date", name: "date", type: "date", placeholder: "" },
            ].map((input, index) => (
              <motion.div key={index} variants={fadeUp}>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {input.label}
                </label>
                <motion.input
                  type={input.type}
                  name={input.name}
                  value={formData[input.name]}
                  onChange={handleChange}
                  placeholder={input.placeholder}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 outline-none transition-all duration-300 ease-in-out"
                  whileHover={{
                    scale: 1.02,
                    boxShadow: "0px 0px 15px rgba(99,102,241,0.3)",
                    borderColor: "#6366F1",
                    backgroundColor: "#ffffff",
                  }}
                  whileFocus={{
                    scale: 1.03,
                    boxShadow: "0px 0px 18px rgba(79,70,229,0.45)",
                    borderColor: "#4F46E5",
                    backgroundColor: "#ffffff",
                  }}
                />
              </motion.div>
            ))}

            {/* Terms */}
            <motion.div
              className="text-center text-xs text-gray-600 mt-4"
              variants={fadeUp}
            >
              <p>
                By clicking Create Account, you agree to our{" "}
                <a
                  href="#"
                  className="text-blue-600 hover:text-blue-800 font-medium"
                >
                  Terms of Service
                </a>{" "}
                and{" "}
                <a
                  href="#"
                  className="text-blue-600 hover:text-blue-800 font-medium"
                >
                  Privacy Policy
                </a>.
              </p>
            </motion.div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-4 rounded-lg font-semibold shadow-md hover:from-blue-700 hover:to-purple-700 transition-all duration-300 mt-4"
              whileHover={{
                scale: 1.05,
                boxShadow: "0px 8px 25px rgba(99,102,241,0.4)",
              }}
              whileTap={{ scale: 0.95 }}
            >
              Create Account
            </motion.button>
          </motion.form>

          {/* Login Link */}
          <motion.div
            className="text-center mt-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <p className="text-gray-600">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-blue-600 font-semibold hover:text-blue-800 transition duration-200"
              >
                Login
              </Link>
            </p>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default SignupPage;
