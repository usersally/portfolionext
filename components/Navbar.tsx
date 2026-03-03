"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-8 py-4 shadow-md bg-white">
      <h1 className="font-bold text-2xl ">Sally</h1>

      <div className="flex gap-6">
        <Link href="/" className="hover:text-pink-300">
          Home
        </Link>
        <Link href="/about" className="hover:text-pink-300">
          About
        </Link>
        <Link href="/projects" className="hover:text-pink-300">
          Projects
        </Link>
        <Link href="/contact" className="hover:text-pink-300">
          Contact
        </Link>
      </div>
    </nav>
  );
}
