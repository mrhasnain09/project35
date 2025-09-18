// src/app/page.tsx
"use client";
import React from "react";

const HomePage: React.FC = () => {
  return (
    <main className="min-h-screen flex items-center justify-center text-yellow-700 px-6 bg-green-200">
      <section className="flex flex-col md:flex-row items-center gap-12 max-w-5xl w-full">
        {/* Left Side - Text */}
        <div className="flex-1 text-center md:text-left">
          <h2 className="text-4xl font-bold text-blue-700 mb-4">Welcome</h2>
          <h1 className="text-2xl font-semibold">Muhammad Hasnain</h1>
          <p className="mt-3 text-gray-600">
            Passionate about <span className="font-medium">AI</span> &{" "}
            <span className="font-medium">Web Development</span>.  
            Building simple, creative, and smart web experiences.
          </p>
          <button className="mt-6 px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition">
            Get Started
          </button>
        </div>

        {/* Right Side - Image */}
        <div className="flex-1 flex justify-center">
          <img
            src="/ay.jpg" // apni image public folder main rakho
            alt="Profile"
            className="w-56 h-56 object-cover shadow-lg border-4 border-white rounded-md"
          />
        </div>
      </section>
    </main>
  );
};

export default HomePage;
