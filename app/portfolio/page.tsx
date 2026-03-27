import type { Metadata } from "next";
import ScrollReveal from "@/components/ScrollReveal";
import PortfolioGrid from "@/components/PortfolioGrid";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Browse Grove Studio's portfolio of bespoke furniture, custom cabinetry, and architectural millwork projects.",
};

export default function PortfolioPage() {
  return (
    <main className="pt-20">
      {/* Page header */}
      <section className="py-24 bg-surface-container-low border-b border-outline-variant/20">
        <div className="max-w-7xl mx-auto px-8">
          <ScrollReveal variant="fade-up">
            <span className="font-label text-[#A07850] font-semibold uppercase tracking-[0.25em] text-xs mb-4 block">
              Our Work
            </span>
            <h1 className="display-lg text-on-surface max-w-2xl mb-6">
              Every Piece, a Story
            </h1>
            <p className="font-body text-lg text-on-surface-variant max-w-xl leading-relaxed">
              From intimate bedroom commissions to full kitchen transformations — a selection of the work we&apos;re proud to call ours.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Portfolio grid */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-8">
          <PortfolioGrid />
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 bg-[#5C3D1E] text-center">
        <div className="max-w-2xl mx-auto px-8">
          <ScrollReveal variant="fade-up">
            <h2 className="headline-lg text-white mb-6">
              Want to Commission a Piece?
            </h2>
            <p className="font-body text-white/65 text-lg mb-10 leading-relaxed">
              Every item in this portfolio started as a conversation. Yours can too.
            </p>
            <Link
              href="/contact"
              className="inline-block bg-[#A07850] text-white px-12 py-5 rounded-full font-label font-semibold text-sm tracking-wide uppercase hover:bg-[#8B6340] active:scale-95 transition-all duration-300 shadow-xl"
            >
              Start Your Commission
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
