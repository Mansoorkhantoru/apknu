"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, FormEvent } from "react";
import { Search } from "lucide-react";

export default function Navbar() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) {
      router.push("/search");
      return;
    }
    router.push(`/search?q=${encodeURIComponent(trimmed)}`);
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 pt-4 pb-2 text-center">
        <Link
          href="/"
          className="text-2xl md:text-3xl font-extrabold tracking-tight text-gray-900"
        >
          APKNU.COM
        </Link>
      </div>

      <div className="max-w-6xl mx-auto px-4 pb-4 flex flex-col md:flex-row items-center justify-center md:justify-between gap-4">
        <nav className="flex flex-wrap items-center justify-center gap-6 text-sm font-medium text-gray-700">
          <Link href="/" className="hover:text-blue-600 transition">
            Home
          </Link>
          <Link href="/about" className="hover:text-blue-600 transition">
            About Us
          </Link>
          <Link href="/privacy-policy" className="hover:text-blue-600 transition">
            Privacy Policy
          </Link>
          <Link href="/contact"  className="hover:text-blue-600 transition">
            Contact Us
          </Link>
          <Link href="/disclaimer"  className="hover:text-blue-600 transition">
            Disclaimer
          </Link>

        </nav>

        <form onSubmit={handleSearch} className="flex items-center w-full md:w-80">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search apps by title..."
            className="w-full px-4 py-2 text-sm border border-gray-300 rounded-l-full focus:outline-none focus:border-blue-600"
          />
          <button
            type="submit"
            aria-label="Search"
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-r-full transition flex items-center justify-center cursor-pointer"
          >
            <Search className="w-4 h-4" />
          </button>
        </form>
      </div>
    </header>
  );
}