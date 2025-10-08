"use client";
import React from "react";

const AboutPage = () => {
  return (
    <section className="max-w-4xl mx-auto text-center">
      <h2 className="text-4xl font-bold mb-4 text-yellow-500">About FinEdge</h2>
      <p className="text-gray-700 mb-8 leading-relaxed">
        At <span className="font-semibold text-gray-900">FinEdge</span>, we believe financial strength
        builds life stability. With over a decade of experience, we’ve helped clients secure their
        future through customized investment, budgeting, and financial planning solutions.
      </p>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-yellow-200 transition">
          <h3 className="font-bold text-xl mb-2 text-yellow-500">Our Mission</h3>
          <p className="text-gray-600">
            To educate and empower individuals to make smart, confident financial decisions.
          </p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-yellow-200 transition">
          <h3 className="font-bold text-xl mb-2 text-yellow-500">Our Vision</h3>
          <p className="text-gray-600">
            Building a financially strong community with integrity, innovation, and trust.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutPage;
