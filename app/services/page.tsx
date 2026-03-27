import type { Metadata } from "next";
import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Grove Studio offers custom furniture, kitchen cabinetry, architectural millwork, restoration, and bespoke carpentry installations.",
};

const services = [
  {
    title: "Custom Furniture",
    subtitle: "Designed for how you live",
    desc: "From dining tables and bed frames to bookshelves and accent pieces, we design and build furniture that fits your space, your taste, and your life — and lasts long enough to outlive both.",
    includes: [
      "Dining & occasional tables",
      "Beds, headboards & wardrobes",
      "Storage, shelving & sideboards",
      "Desks and home office pieces",
      "Upholstered seating frames",
    ],
    img: "https://images.unsplash.com/photo-1617806118233-18e1de247200?q=80&w=1500&auto=format&fit=crop",
    imgAlt: "Custom dining table made from white oak",
    imgLeft: false,
  },
  {
    title: "Kitchen Cabinetry",
    subtitle: "The heart of your home, built to last",
    desc: "Our kitchen cabinets are hand-built with traditional joinery and finished to your exact specification. No flat-pack. No filler. Every dovetail drawer and soft-close door is crafted from solid timber.",
    includes: [
      "Full kitchen design & build",
      "Island units & breakfast bars",
      "Larder cupboards & pantries",
      "Painted or natural wood finishes",
      "Integrated appliance housing",
    ],
    img: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?q=80&w=1500&auto=format&fit=crop",
    imgAlt: "Handcrafted walnut kitchen cabinetry",
    imgLeft: true,
  },
  {
    title: "Architectural Millwork",
    subtitle: "Details that define a room",
    desc: "The details that make a house feel like a home: crown moulding, wall panelling, coffered ceilings, window seats, and built-in cabinetry. We work closely with architects and interior designers to realise complex briefs.",
    includes: [
      "Wall & ceiling panelling",
      "Crown moulding & cornicing",
      "Custom staircases & balustrades",
      "Window seats & bay builds",
      "Coffered and feature ceilings",
    ],
    img: "https://images.unsplash.com/photo-1594620302200-9a762244a156?q=80&w=1500&auto=format&fit=crop",
    imgAlt: "Custom built-in library wall with millwork",
    imgLeft: false,
  },
  {
    title: "Restoration & Repair",
    subtitle: "Give old wood a second life",
    desc: "Great furniture deserves to be preserved. We restore antique and heirloom pieces — structural repairs, stripped and refinished surfaces, re-upholstery of seat pads — bringing them back to their best.",
    includes: [
      "Structural joint repair",
      "Surface stripping & refinishing",
      "Replacement of broken parts",
      "Period-accurate restoration",
      "Wax, oil & lacquer finishing",
    ],
    img: "https://images.unsplash.com/photo-1579165466741-7f35e4755660?q=80&w=1500&auto=format&fit=crop",
    imgAlt: "Craftsman restoring a vintage wooden chair",
    imgLeft: true,
  },
  {
    title: "Bespoke Installations",
    subtitle: "One-of-a-kind, built from scratch",
    desc: "No brief too complex. Wine cellars, home libraries, children's playrooms, media walls — we design and build complex custom installations that no off-the-shelf product could match.",
    includes: [
      "Home libraries & wine rooms",
      "Media walls & fireplace surrounds",
      "Retail & commercial fit-outs",
      "Bespoke bedroom furniture suites",
      "Custom bars & entertainment spaces",
    ],
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=1500&auto=format&fit=crop",
    imgAlt: "Bespoke wine cellar installation in walnut",
    imgLeft: false,
  },
];

export default function ServicesPage() {
  return (
    <main className="pt-20">
      {/* Header */}
      <section className="py-24 bg-surface-container-low border-b border-outline-variant/20">
        <div className="max-w-7xl mx-auto px-8">
          <ScrollReveal variant="fade-up">
            <span className="font-label text-[#A07850] font-semibold uppercase tracking-[0.25em] text-xs mb-4 block">
              What We Offer
            </span>
            <h1 className="display-lg text-on-surface max-w-2xl mb-6">
              Our Services
            </h1>
            <p className="font-body text-lg text-on-surface-variant max-w-xl leading-relaxed">
              From a single statement chair to an entire kitchen — every Grove Studio service starts with listening, and ends with something built to last.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Service blocks */}
      {services.map(({ title, subtitle, desc, includes, img, imgAlt, imgLeft }, i) => (
        <section
          key={title}
          className={`py-32 ${i % 2 === 0 ? "bg-background" : "bg-surface-container-low"}`}
        >
          <div className="max-w-7xl mx-auto px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              {/* Image */}
              <ScrollReveal
                variant={imgLeft ? "slide-left" : "slide-right"}
                className={imgLeft ? "lg:order-1" : "lg:order-2"}
              >
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden">
                  <Image
                    src={img}
                    alt={imgAlt}
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              </ScrollReveal>

              {/* Text */}
              <ScrollReveal
                variant={imgLeft ? "slide-right" : "slide-left"}
                className={imgLeft ? "lg:order-2" : "lg:order-1"}
              >
                <span className="font-label text-[#A07850] font-semibold uppercase tracking-[0.25em] text-xs mb-3 block">
                  {subtitle}
                </span>
                <h2 className="headline-lg text-on-surface mb-6">{title}</h2>
                <p className="font-body text-on-surface-variant leading-relaxed text-lg mb-8">{desc}</p>
                <ul className="space-y-3 mb-10">
                  {includes.map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#A07850] shrink-0" />
                      <span className="font-body text-on-surface-variant">{item}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 font-label font-semibold text-sm text-[#5C3D1E] uppercase tracking-wide hover:gap-4 transition-all duration-300"
                >
                  Enquire about this service
                  <span className="material-symbols-outlined text-base">arrow_forward</span>
                </Link>
              </ScrollReveal>
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="py-32 bg-[#5C3D1E] text-center">
        <div className="max-w-2xl mx-auto px-8">
          <ScrollReveal variant="fade-up">
            <h2 className="headline-lg text-white mb-6">Not Sure Where to Start?</h2>
            <p className="font-body text-white/65 text-lg mb-10 leading-relaxed">
              Book a free consultation call — we&apos;ll help you figure out the best approach for your project, your space, and your budget.
            </p>
            <Link
              href="/contact"
              className="inline-block bg-[#A07850] text-white px-12 py-5 rounded-full font-label font-semibold text-sm tracking-wide uppercase hover:bg-[#8B6340] active:scale-95 transition-all duration-300 shadow-xl"
            >
              Book a Free Consultation
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
