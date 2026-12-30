
import Link from "next/link";
import { Container } from "@/components/ui/container";

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/#services" },
  { label: "Portfolio", href: "/#portfolio" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export function Footer() {
  return (
    <footer className="bg-[#0E1635] py-12 text-white">
      <Container>
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <Link
              href="/"
              className="text-2xl font-extrabold tracking-tight"
            >
              CLICK<span className="text-[#F93FA4]">BOOSTER</span>
            </Link>

            <p className="mt-4 max-w-md text-sm leading-7 text-white/65">
              Turn Your Business Potential Into Digital Growth.
              We help businesses build a stronger digital presence.
            </p>
          </div>

          <div>
            <h2 className="mb-4 text-sm font-semibold">
              Quick Links
            </h2>

            <nav className="flex flex-wrap gap-x-6 gap-y-3">
              {footerLinks.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-sm text-white/65 transition hover:text-[#F93FA4]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>

        <div className="mt-10 border-t border-white/15 pt-6">
          <p className="text-sm text-white/50">
            © 2026 Click Booster. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}
