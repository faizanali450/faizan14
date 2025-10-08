"use client";
import Image from "next/image";
import React from "react";

const HomePage = () => {
  return (
    <section>
      {/* Hero Section */}
      <div className="relative w-full h-[80vh] rounded-2xl overflow-hidden shadow-2xl">
        <img
          src="ff.png"
          alt="Financial Growth"
          
          className="object-cover brightness-75"
        />
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-white">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4 text-yellow-400 drop-shadow-lg">
            Smart Finance. Strong Future.
          </h1>
          <p className="max-w-2xl text-gray-200 text-lg mb-6">
            Empowering individuals and businesses to achieve financial stability and long-term growth.
          </p>
          <a
            href="/contact"
            className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-semibold px-8 py-3 rounded-lg transition"
          >
            Get Consultation
          </a>
        </div>
      </div>

      {/* Highlights Section */}
      <div className="mt-16 grid md:grid-cols-3 gap-8 text-center">
        <div className="p-6 bg-white rounded-xl shadow-lg hover:shadow-yellow-200 transition">
          <h3 className="font-bold text-xl mb-2 text-yellow-500">Investment Planning</h3>
          <p className="text-gray-600">
            Build a solid portfolio that aligns with your goals and ensures financial security.
          </p>
        </div>
        <div className="p-6 bg-white rounded-xl shadow-lg hover:shadow-yellow-200 transition">
          <h3 className="font-bold text-xl mb-2 text-yellow-500">Wealth Management</h3>
          <p className="text-gray-600">
            Expert strategies to grow and preserve your assets effectively.
          </p>
        </div>
        <div className="p-6 bg-white rounded-xl shadow-lg hover:shadow-yellow-200 transition">
          <h3 className="font-bold text-xl mb-2 text-yellow-500">Business Advisory</h3>
          <p className="text-gray-600">
            Financial insights that drive your business decisions toward success.
          </p>
        </div>
      </div>
    </section>
  );
};

export default HomePage;
