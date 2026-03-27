"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

const navLinks = [
  { href: "/portfolio", label: "Portfolio" },
  { href: "/services", label: "Services" },
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);


  const isActive = (path: string) => pathname === path;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isMenuOpen]);

  return (
    <>
      <nav
        aria-label="Main navigation"
        className={`fixed top-0 w-full z-50 transition-all duration-500 bg-[#F5F0E8]/95 backdrop-blur-xl ${
          isScrolled
            ? "shadow-[0_4px_24px_rgba(92,61,30,0.10)]"
            : "shadow-none border-b border-[#C8B8A8]/30"
        }`}
      >
        <div className="max-w-7xl mx-auto px-8 flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="font-headline text-xl font-bold tracking-tight text-[#5C3D1E]">
            Grove Studio
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={`font-body text-sm font-medium transition-all duration-300 ${
                  isActive(href)
                    ? "text-[#5C3D1E] border-b border-[#A07850] pb-0.5"
                    : "text-[#4A3728]/70 hover:text-[#5C3D1E]"
                }`}
              >
                {label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/contact"
              className="hidden md:inline-block px-7 py-2.5 rounded-full font-label font-semibold text-sm tracking-wide bg-[#5C3D1E] text-white hover:bg-[#4A3015] active:scale-95 transition-all duration-300"
            >
              Start a Project
            </Link>
            <button
              onClick={() => setIsMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={isMenuOpen}
              className="md:hidden p-1"
            >
              <span className="material-symbols-outlined text-2xl text-[#5C3D1E]">menu</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-[60] md:hidden">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setIsMenuOpen(false)}
          />
          <div className="absolute right-0 top-0 h-full w-80 max-w-[85vw] bg-[#F5F0E8] shadow-2xl flex flex-col">
            <div className="flex justify-between items-center px-8 py-6 border-b border-[#C8B8A8]/40">
              <span className="font-headline text-lg font-bold text-[#5C3D1E]">
                Grove Studio
              </span>
              <button onClick={() => setIsMenuOpen(false)} aria-label="Close menu">
                <span className="material-symbols-outlined text-[#5C3D1E] text-2xl">close</span>
              </button>
            </div>
            <nav className="flex flex-col gap-1 p-6">
              {navLinks.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`py-3 px-4 rounded-lg font-body text-lg transition-colors ${
                    isActive(href)
                      ? "bg-[#5C3D1E]/10 text-[#5C3D1E] font-semibold"
                      : "text-[#4A3728] hover:bg-[#E4DDD1]"
                  }`}
                >
                  {label}
                </Link>
              ))}
            </nav>
            <div className="mt-auto p-6 border-t border-[#C8B8A8]/40">
              <Link
                href="/contact"
                onClick={() => setIsMenuOpen(false)}
                className="block w-full text-center px-6 py-4 bg-[#5C3D1E] text-white rounded-full font-label font-semibold hover:bg-[#4A3015] transition-all"
              >
                Start a Project
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
