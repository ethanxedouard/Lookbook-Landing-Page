"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import DownloadButton from "./DownloadButton";

const navLinks = [
  { href: "/#how-it-works", label: "How It Works" },
  { href: "/#features", label: "Features" },
  { href: "/#testimonials", label: "Reviews" },
  { href: "/support", label: "Support" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href.startsWith("/#") && isHome) {
      e.preventDefault();
      const id = href.replace("/#", "");
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      setMenuOpen(false);
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled || menuOpen
            ? "nav-glass border-b border-sand/30 shadow-sm"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative flex items-center justify-between h-20 lg:h-24">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center hover:opacity-80 transition-opacity"
              aria-label="Lookbook home"
            >
              <Image
                src="/lookbookLogo.png"
                alt="Lookbook"
                width={120}
                height={36}
                unoptimized
                className="h-16 lg:h-20 w-auto object-contain brightness-0"
                priority
              />
            </Link>

            {/* Desktop nav links — absolutely centered */}
            <ul className="hidden md:flex items-center gap-5 lg:gap-9 whitespace-nowrap lg:absolute lg:left-1/2 lg:-translate-x-1/2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={(e) => handleAnchorClick(e, link.href)}
                    className="text-base text-stone hover:text-ink transition-colors duration-200 font-sans"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center gap-3">
              <DownloadButton className="px-5 lg:px-6 py-3 bg-ink text-cream text-base font-medium rounded-full hover:bg-charcoal transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md font-sans">Download App →</DownloadButton>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle menu"
              className="md:hidden p-3 rounded-lg text-ink hover:bg-cream/60 transition-colors"
            >
              <span className="block w-6 h-0.5 bg-current mb-1.5 transition-all duration-200" />
              <span
                className={`block w-6 h-0.5 bg-current mb-1.5 transition-all duration-200 ${
                  menuOpen ? "opacity-0" : ""
                }`}
              />
              <span className="block w-6 h-0.5 bg-current transition-all duration-200" />
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ${
            menuOpen ? "max-h-96" : "max-h-0"
          }`}
        >
          <div className="px-4 pb-6 pt-2 space-y-1 bg-warm-white/95 border-t border-sand/20">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={(e) => handleAnchorClick(e, link.href)}
                className="block px-3 py-3 text-stone hover:text-ink hover:bg-cream rounded-xl transition-colors text-base font-sans"
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-3">
              <DownloadButton className="block px-3 py-3 text-center bg-ink text-cream rounded-xl text-base font-medium hover:bg-charcoal transition-colors font-sans">Download App →</DownloadButton>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
