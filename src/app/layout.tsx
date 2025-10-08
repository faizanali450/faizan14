import "./globals.css";
import Link from "next/link";
import React from "react";

export const metadata = {
  title: "FinEdge | Financial Growth & Success",
  description: "Professional financial portfolio website built with Next.js 15",
};

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-800 flex flex-col min-h-screen">
        {/* Navbar */}
        <header className="bg-gray-900 text-white shadow-lg">
          <nav className="container mx-auto flex justify-between items-center p-5">
            <h1 className="text-2xl font-bold text-yellow-400">FinEdge</h1>
            <ul className="flex gap-8 text-gray-300">
              <li>
                <Link href="/" className="hover:text-yellow-400 transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-yellow-400 transition">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-yellow-400 transition">
                  Contact
                </Link>
              </li>
            </ul>
          </nav>
        </header>

        {/* Page Content */}
        <main className="flex-grow container mx-auto px-5 py-10">{children}</main>

        {/* Footer */}
        <footer className="bg-gray-900 text-gray-400 text-center py-6 mt-8">
          © {new Date().getFullYear()} FinEdge | Designed by Faizan
        </footer>
      </body>
    </html>
  );
};

export default Layout;
