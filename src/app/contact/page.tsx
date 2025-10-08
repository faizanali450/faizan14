"use client";
import React from "react";

const ContactPage = () => {
  return (
    <section className="max-w-2xl mx-auto text-center">
      <h2 className="text-4xl font-bold mb-4 text-yellow-500">Let’s Connect</h2>
      <p className="text-gray-600 mb-8">
        Looking for financial advice or partnership opportunities? Let’s start a conversation.
      </p>

      <form className="bg-white p-8 rounded-xl shadow-xl space-y-5">
        <input
          type="text"
          placeholder="Your Full Name"
          className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
        />
        <input
          type="email"
          placeholder="Your Email Address"
          className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
        />
        <textarea
          placeholder="Your Message"
          rows={5}
          className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
        ></textarea>
        <button
          type="submit"
          className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-semibold px-8 py-3 rounded-md transition"
        >
          Send Message
        </button>
      </form>
    </section>
  );
};

export default ContactPage;
