
"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/#services" },
  { label: "Portfolio", href: "/#portfolio" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#E5E7EB] bg-white/95 backdrop-blur-md">
      <Container>
        <div className="flex h-[var(--header-height)] items-center justify-between">
          <Link
            href="/"
            className="text-xl font-extrabold tracking-tight text-[#0E1635]"
            aria-label="Click Booster home"
          >
            CLICK<span className="text-[#F93FA4]">BOOSTER</span>
          </Link>

          <nav
            className="hidden items-center gap-8 md:flex"
            aria-label="Main navigation"
          >
            {navigation.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-[#64748B] transition hover:text-[#F93FA4]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:block">
            <Button href="/#contact">
              Get a Free Consultation
            </Button>
          </div>

          <button
            type="button"
            className="rounded-lg p-2 text-[#0E1635] hover:bg-[#F7F7FA] md:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {menuOpen && (
          <nav
            id="mobile-navigation"
            className="border-t border-[#E5E7EB] py-4 md:hidden"
            aria-label="Mobile navigation"
          >
            <div className="flex flex-col gap-4">
              {navigation.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-1 text-sm font-medium text-[#0E1635]"
                >
                  {item.label}
                </Link>
              ))}

              <Button
                href="/#contact"
                className="w-full"
                onClick={() => setMenuOpen(false)}
              >
                Get a Free Consultation
              </Button>
            </div>
          </nav>
        )}
      </Container>
    </header>
  );
}
