import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#1C1108] text-[#F5EDE3]">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="font-headline text-2xl font-bold text-[#C4A882] tracking-tight block mb-4">
              Grove Studio
            </Link>
            <p className="font-body text-[#F5EDE3]/60 leading-relaxed max-w-sm mb-8">
              Bespoke carpentry and custom woodwork for homes and spaces that demand the extraordinary. Every piece is handcrafted to last a lifetime.
            </p>
            <div className="flex gap-4">
              {[
                {
                  label: "Instagram",
                  href: "#",
                  svg: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
                    </svg>
                  ),
                },
                {
                  label: "Pinterest",
                  href: "#",
                  svg: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.236 2.636 7.855 6.356 9.312-.088-.791-.167-2.005.035-2.868.181-.78 1.172-4.97 1.172-4.97s-.299-.598-.299-1.482c0-1.388.806-2.428 1.808-2.428.852 0 1.265.64 1.265 1.408 0 .858-.546 2.14-.828 3.33-.236.995.498 1.806 1.476 1.806 1.772 0 3.137-1.867 3.137-4.562 0-2.387-1.715-4.054-4.163-4.054-2.836 0-4.5 2.127-4.5 4.326 0 .856.33 1.773.741 2.274a.3.3 0 0 1 .069.283c-.076.313-.244.995-.277 1.134-.044.183-.146.222-.337.134-1.249-.581-2.03-2.407-2.03-3.874 0-3.154 2.292-6.052 6.608-6.052 3.469 0 6.165 2.473 6.165 5.776 0 3.447-2.173 6.22-5.19 6.22-1.013 0-1.966-.527-2.292-1.148l-.623 2.378c-.226.869-.835 1.958-1.244 2.621.937.29 1.931.446 2.962.446 5.522 0 10-4.477 10-10S17.522 2 12 2z" />
                    </svg>
                  ),
                },
                {
                  label: "Facebook",
                  href: "#",
                  svg: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  ),
                },
              ].map(({ label, href, svg }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-10 h-10 rounded-full border border-[#F5EDE3]/20 flex items-center justify-center text-[#F5EDE3]/50 hover:border-[#C4A882] hover:text-[#C4A882] transition-all duration-300"
                >
                  {svg}
                </a>
              ))}
            </div>
          </div>

          {/* Work */}
          <div>
            <h3 className="font-label font-semibold text-xs uppercase tracking-[0.2em] text-[#C4A882] mb-6">
              Our Work
            </h3>
            <ul className="space-y-3">
              {[
                { href: "/portfolio", label: "Portfolio" },
                { href: "/services", label: "Services" },
                { href: "/shop", label: "Shop" },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="font-body text-[#F5EDE3]/60 hover:text-[#C4A882] transition-colors duration-300"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-label font-semibold text-xs uppercase tracking-[0.2em] text-[#C4A882] mb-6">
              Company
            </h3>
            <ul className="space-y-3">
              {[
                { href: "/about", label: "About Us" },
                { href: "/contact", label: "Contact" },
                { href: "/contact", label: "Commissions" },
              ].map(({ href, label }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="font-body text-[#F5EDE3]/60 hover:text-[#C4A882] transition-colors duration-300"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#F5EDE3]/10">
        <div className="max-w-7xl mx-auto px-8 py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-body text-sm text-[#F5EDE3]/40">
            © {new Date().getFullYear()} bookone studio. All rights reserved.
          </p>
          <p className="font-body text-sm text-[#F5EDE3]/40">
            Handcrafted with care, built to last.
          </p>
        </div>
      </div>
    </footer>
  );
}
