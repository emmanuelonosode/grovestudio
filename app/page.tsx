import Link from "next/link";
import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";

const services = [
  {
    icon: "chair",
    title: "Custom Furniture",
    desc: "Dining tables, beds, shelving, and accent pieces — each designed around your space and built to outlast trends.",
  },
  {
    icon: "kitchen",
    title: "Kitchen Cabinetry",
    desc: "Handcrafted cabinets with seamless joinery, dovetail drawers, and finishes that age beautifully.",
  },
  {
    icon: "architecture",
    title: "Architectural Millwork",
    desc: "Crown moulding, wall panelling, built-ins, and custom staircases that define a room's character.",
  },
  {
    icon: "carpenter",
    title: "Bespoke Installations",
    desc: "One-of-a-kind commissions — from wine cellars to home libraries — designed from the ground up.",
  },
];

const featuredWork = [
  {
    title: "The Alderton Dining Table",
    category: "Custom Furniture",
    img: "https://images.unsplash.com/photo-1617806118233-18e1de247200?q=80&w=1500&auto=format&fit=crop",
    span: "lg:col-span-7 lg:row-span-2",
    aspect: "aspect-[4/3] lg:aspect-auto lg:h-full",
  },
  {
    title: "Walnut Kitchen Suite",
    category: "Cabinetry",
    img: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?q=80&w=1200&auto=format&fit=crop",
    span: "lg:col-span-5",
    aspect: "aspect-[4/3]",
  },
  {
    title: "Floating Library",
    category: "Millwork",
    img: "https://images.unsplash.com/photo-1594620302200-9a762244a156?q=80&w=1200&auto=format&fit=crop",
    span: "lg:col-span-5",
    aspect: "aspect-[4/3]",
  },
];

const steps = [
  {
    num: "01",
    title: "Consult",
    desc: "We sit down with you to understand your space, taste, and how you live.",
  },
  {
    num: "02",
    title: "Design",
    desc: "Our team draws up detailed plans and material options for your approval.",
  },
  {
    num: "03",
    title: "Craft",
    desc: "Every joint, every surface — made by hand in our workshop.",
  },
  {
    num: "04",
    title: "Install",
    desc: "White-glove delivery and precision installation, every time.",
  },
];

export default function Home() {
  return (
    <main>
      {/* ── Hero ── */}
      <section className="min-h-screen bg-background flex flex-col justify-between px-8 md:px-16 xl:px-28 pt-40 pb-16">

        {/* Top row — label + location */}
        <ScrollReveal variant="fade-in">
          <div className="flex items-center justify-between">
            <span className="font-label text-[#A07850] uppercase tracking-[0.35em] text-xs font-medium">
              Bespoke Carpentry · Est. 2010
            </span>
            <span className="hidden md:block font-label text-[#9E8070] uppercase tracking-[0.25em] text-xs">
              London, UK
            </span>
          </div>
        </ScrollReveal>

        {/* Centre — headline */}
        <div className="py-16 md:py-0">
          <ScrollReveal variant="fade-up" delay={100}>
            <h1
              className="font-headline text-[#1C1108] leading-[1.02] tracking-[-0.03em]"
              style={{ fontSize: "clamp(3.5rem, 10vw, 9rem)" }}
            >
              Crafted
              <br />
              <span className="italic font-normal text-[#5C3D1E]">with purpose.</span>
              <br />
              Built to last.
            </h1>
          </ScrollReveal>
        </div>

        {/* Bottom row — tagline + CTAs */}
        <ScrollReveal variant="fade-up" delay={200}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-10">
            {/* Tagline */}
            <p className="font-body text-on-surface-variant text-base md:text-lg max-w-sm leading-relaxed">
              Custom furniture, cabinetry, and architectural woodwork — handbuilt for homes that demand the extraordinary.
            </p>

            {/* CTAs */}
            <div className="flex items-center gap-6 shrink-0">
              <Link
                href="/portfolio"
                className="group inline-flex items-center gap-2 font-label font-semibold text-sm text-[#5C3D1E] uppercase tracking-widest hover:gap-4 transition-all duration-300"
              >
                Our Work
                <span className="material-symbols-outlined text-base transition-transform duration-300 group-hover:translate-x-1">arrow_forward</span>
              </Link>
              <div className="w-px h-6 bg-[#C8B8A8]" />
              <Link
                href="/contact"
                className="inline-block bg-[#5C3D1E] text-white px-8 py-3.5 rounded-full font-label font-semibold text-sm tracking-wide uppercase hover:bg-[#4A3015] active:scale-95 transition-all duration-300"
              >
                Start a Project
              </Link>
            </div>
          </div>

          {/* Thin rule */}
          <div className="mt-10 h-px bg-[#C8B8A8]/50" />

          {/* Stats */}
          <div className="mt-6 flex items-center gap-10 flex-wrap">
            {[
              { val: "200+", label: "Projects completed" },
              { val: "15", label: "Years of craft" },
              { val: "Lifetime", label: "Structural warranty" },
            ].map(({ val, label }, i) => (
              <div key={label} className="flex items-center gap-10">
                {i > 0 && <div className="w-px h-5 bg-[#C8B8A8]" />}
                <p className="font-body text-sm text-on-surface-variant">
                  <span className="font-headline font-bold text-[#5C3D1E] mr-1.5">{val}</span>
                  {label}
                </p>
              </div>
            ))}
          </div>
        </ScrollReveal>

      </section>

      {/* ── Statement Strip ── */}
      <section className="py-20 bg-[#5C3D1E] overflow-hidden">
        <ScrollReveal variant="fade-in">
          <div className="max-w-4xl mx-auto px-8 text-center">
            <p className="font-headline text-2xl md:text-3xl text-white italic leading-relaxed">
              &ldquo;Every piece we make is a commitment — to the craft, to the wood, and to the people who will live with it for generations.&rdquo;
            </p>
          </div>
        </ScrollReveal>
      </section>

      {/* ── Services Overview ── */}
      <section className="py-32 bg-background">
        <div className="max-w-7xl mx-auto px-8">
          <ScrollReveal variant="fade-up">
            <span className="font-label text-[#A07850] font-semibold uppercase tracking-[0.25em] text-xs mb-4 block">
              What We Do
            </span>
            <h2 className="headline-lg text-on-surface mb-16 max-w-xl">
              Handcrafted for Every Space
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map(({ icon, title, desc }, i) => (
              <ScrollReveal key={title} variant="fade-up" delay={i * 100}>
                <div className="group p-8 bg-surface-container-low rounded-xl border border-outline-variant/30 hover:border-[#A07850]/40 hover:shadow-lg transition-all duration-500 hover:-translate-y-1 h-full">
                  <div className="w-12 h-12 rounded-lg bg-[#5C3D1E]/8 flex items-center justify-center mb-6 group-hover:bg-[#5C3D1E]/15 transition-colors duration-300">
                    <span className="material-symbols-outlined text-[#5C3D1E] text-2xl">{icon}</span>
                  </div>
                  <h3 className="font-headline text-lg font-bold text-on-surface mb-3">{title}</h3>
                  <p className="font-body text-sm text-on-surface-variant leading-relaxed">{desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal variant="fade-up" delay={400}>
            <div className="mt-12 text-center">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 font-label font-semibold text-sm text-[#5C3D1E] uppercase tracking-wide hover:gap-4 transition-all duration-300"
              >
                View All Services
                <span className="material-symbols-outlined text-base">arrow_forward</span>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Featured Work ── */}
      <section className="py-32 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-8">
          <ScrollReveal variant="fade-up">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
              <div>
                <span className="font-label text-[#A07850] font-semibold uppercase tracking-[0.25em] text-xs mb-4 block">
                  Selected Works
                </span>
                <h2 className="headline-lg text-on-surface">From Our Workshop</h2>
              </div>
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 font-label font-semibold text-sm text-[#5C3D1E] uppercase tracking-wide hover:gap-4 transition-all duration-300 shrink-0"
              >
                Full Portfolio
                <span className="material-symbols-outlined text-base">arrow_forward</span>
              </Link>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:h-[680px]">
            {featuredWork.map(({ title, category, img, span, aspect }, i) => (
              <ScrollReveal
                key={title}
                variant={i === 0 ? "slide-left" : "slide-right"}
                delay={i * 120}
                className={`${span} group relative overflow-hidden rounded-xl cursor-pointer`}
              >
                <div className={`${aspect} w-full relative`}>
                  <Image
                    src={img}
                    alt={title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 60vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1C1108]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-0 left-0 p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                    <p className="font-label text-xs text-[#C4A882] uppercase tracking-widest mb-1">{category}</p>
                    <h3 className="font-headline text-lg font-bold text-white">{title}</h3>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Process ── */}
      <section className="py-32 bg-background">
        <div className="max-w-7xl mx-auto px-8">
          <ScrollReveal variant="fade-up">
            <div className="text-center mb-20">
              <span className="font-label text-[#A07850] font-semibold uppercase tracking-[0.25em] text-xs mb-4 block">
                How It Works
              </span>
              <h2 className="headline-lg text-on-surface">From Vision to Heirloom</h2>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {steps.map(({ num, title, desc }, i) => (
              <ScrollReveal key={num} variant="fade-up" delay={i * 120}>
                <div className="relative">
                  {/* Connector line */}
                  {i < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-8 left-full w-full h-px bg-[#C8B8A8] -translate-y-1/2 z-0" style={{ width: "calc(100% - 2rem)" }} />
                  )}
                  <div className="relative z-10">
                    <div className="font-headline text-5xl font-bold text-[#5C3D1E]/15 mb-4">{num}</div>
                    <div className="w-10 h-px bg-[#A07850] mb-5" />
                    <h3 className="font-headline text-xl font-bold text-on-surface mb-3">{title}</h3>
                    <p className="font-body text-sm text-on-surface-variant leading-relaxed">{desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Trust / Stats ── */}
      <section className="py-24 bg-[#EDE7DC]">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { val: "200+", label: "Pieces crafted" },
              { val: "15", label: "Years experience" },
              { val: "50+", label: "Trade partners" },
              { val: "∞", label: "Lifetime warranty" },
            ].map(({ val, label }, i) => (
              <ScrollReveal key={label} variant="scale-up" delay={i * 80}>
                <div className="p-6">
                  <div className="font-headline text-4xl md:text-5xl font-bold text-[#5C3D1E] mb-2">{val}</div>
                  <div className="font-body text-sm text-on-surface-variant uppercase tracking-wider">{label}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonial ── */}
      <section className="py-32 bg-[#5C3D1E] relative overflow-hidden">
        {/* Decorative wood rings */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 opacity-[0.04] pointer-events-none" aria-hidden="true">
          {[1, 2, 3, 4, 5].map((n) => (
            <div
              key={n}
              className="absolute inset-0 rounded-full border border-white"
              style={{ transform: `scale(${n * 0.2})`, opacity: 1 / n }}
            />
          ))}
        </div>
        <ScrollReveal variant="fade-in">
          <div className="max-w-3xl mx-auto px-8 text-center relative z-10">
            <span className="material-symbols-outlined text-[#C4A882] text-5xl mb-8 block">format_quote</span>
            <blockquote className="font-headline text-2xl md:text-3xl text-white italic leading-relaxed mb-12">
              &ldquo;Grove Studio built our dining table and a full run of kitchen cabinetry. The craftsmanship is unlike anything we&apos;ve seen. Every detail, every joint — perfect. It transformed our home.&rdquo;
            </blockquote>
            <div className="flex items-center justify-center gap-4">
              <div className="w-10 h-px bg-[#C4A882]" />
              <cite className="font-body text-white/60 not-italic text-sm font-semibold tracking-widest uppercase">
                Sarah & James M. — London
              </cite>
              <div className="w-10 h-px bg-[#C4A882]" />
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* ── CTA Banner ── */}
      <section className="py-40 bg-background text-center">
        <div className="max-w-3xl mx-auto px-8">
          <ScrollReveal variant="fade-up">
            <span className="font-label text-[#A07850] font-semibold uppercase tracking-[0.25em] text-xs mb-6 block">
              Let&apos;s Build Together
            </span>
            <h2 className="display-lg text-on-surface mb-8">
              Ready to Create Something Extraordinary?
            </h2>
            <p className="font-body text-lg text-on-surface-variant mb-12 leading-relaxed">
              Every commission begins with a conversation. Tell us about your space and vision — we&apos;ll handle the rest.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-block bg-[#5C3D1E] text-white px-12 py-5 rounded-full font-label font-semibold text-sm tracking-wide uppercase hover:bg-[#4A3015] active:scale-95 transition-all duration-300 shadow-xl hover:shadow-2xl"
              >
                Start a Project
              </Link>
              <Link
                href="/portfolio"
                className="inline-block border border-[#5C3D1E]/30 text-[#5C3D1E] px-12 py-5 rounded-full font-label font-semibold text-sm tracking-wide uppercase hover:bg-[#5C3D1E]/5 active:scale-95 transition-all duration-300"
              >
                View Our Work
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
