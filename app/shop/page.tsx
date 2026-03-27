import type { Metadata } from "next";
import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Browse Grove Studio's ready-to-ship and made-to-order wood furniture pieces. Each item is handcrafted in our London workshop.",
};

const products = [
  {
    name: "The Wye Coffee Table",
    material: "Solid White Oak",
    price: "£1,850",
    lead: "Made to order — 6 weeks",
    img: "https://images.unsplash.com/photo-1540574163026-643ea20ade25?q=80&w=1200&auto=format&fit=crop",
    tag: "Bestseller",
  },
  {
    name: "The Severn Dining Chair",
    material: "Black Walnut & Linen",
    price: "£680",
    lead: "In stock — ships in 5 days",
    img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=1200&auto=format&fit=crop",
    tag: "In Stock",
  },
  {
    name: "The Thames Console",
    material: "Smoked Oak & Brass",
    price: "£2,200",
    lead: "Made to order — 8 weeks",
    img: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=1200&auto=format&fit=crop",
    tag: null,
  },
  {
    name: "The Avon Bookshelf",
    material: "Solid Ash",
    price: "£3,400",
    lead: "Made to order — 10 weeks",
    img: "https://images.unsplash.com/photo-1594620302200-9a762244a156?q=80&w=1200&auto=format&fit=crop",
    tag: "New",
  },
  {
    name: "The Exe Side Table",
    material: "Cherry Wood",
    price: "£420",
    lead: "In stock — ships in 3 days",
    img: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?q=80&w=1200&auto=format&fit=crop",
    tag: "In Stock",
  },
  {
    name: "The Dart Bench",
    material: "Reclaimed Pine & Leather",
    price: "£1,100",
    lead: "Made to order — 5 weeks",
    img: "https://images.unsplash.com/photo-1558882224-dda166733046?q=80&w=1200&auto=format&fit=crop",
    tag: null,
  },
  {
    name: "The Tyne Writing Desk",
    material: "Solid Oak & Steel",
    price: "£2,800",
    lead: "Made to order — 8 weeks",
    img: "https://images.unsplash.com/photo-1542621334-a254cf47733d?q=80&w=1200&auto=format&fit=crop",
    tag: "New",
  },
  {
    name: "The Medway Sideboard",
    material: "Black Walnut",
    price: "£4,600",
    lead: "Made to order — 12 weeks",
    img: "https://images.unsplash.com/photo-1617806118233-18e1de247200?q=80&w=1200&auto=format&fit=crop",
    tag: null,
  },
  {
    name: "The Kennet Stool",
    material: "Maple & Brass",
    price: "£290",
    lead: "In stock — ships in 3 days",
    img: "https://images.unsplash.com/photo-1579165466741-7f35e4755660?q=80&w=1200&auto=format&fit=crop",
    tag: "In Stock",
  },
];

const tagStyles: Record<string, string> = {
  Bestseller: "bg-[#5C3D1E] text-white",
  "In Stock": "bg-[#A07850] text-white",
  New: "bg-[#EDE7DC] text-[#5C3D1E]",
};

export default function ShopPage() {
  return (
    <main className="pt-20">
      {/* Header */}
      <section className="py-24 bg-surface-container-low border-b border-outline-variant/20">
        <div className="max-w-7xl mx-auto px-8">
          <ScrollReveal variant="fade-up">
            <span className="font-label text-[#A07850] font-semibold uppercase tracking-[0.25em] text-xs mb-4 block">
              The Collection
            </span>
            <h1 className="display-lg text-on-surface max-w-2xl mb-6">
              Shop Our Pieces
            </h1>
            <p className="font-body text-lg text-on-surface-variant max-w-xl leading-relaxed">
              Ready-to-ship and made-to-order pieces, each built in our London workshop. Every item can be customised — contact us to discuss dimensions, materials, or finishes.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Notice banner */}
      <div className="bg-[#EDE7DC] border-b border-[#C8B8A8]/40">
        <div className="max-w-7xl mx-auto px-8 py-4 flex items-center gap-3">
          <span className="material-symbols-outlined text-[#5C3D1E] text-xl">info</span>
          <p className="font-body text-sm text-on-surface-variant">
            All pieces are available in custom sizes and finishes.{" "}
            <Link href="/contact" className="text-[#5C3D1E] font-semibold underline underline-offset-2 hover:no-underline">
              Contact us
            </Link>{" "}
            to discuss your requirements before purchasing.
          </p>
        </div>
      </div>

      {/* Product grid */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map(({ name, material, price, lead, img, tag }, i) => (
              <ScrollReveal key={name} variant="fade-up" delay={i * 60}>
                <div className="group bg-white rounded-xl overflow-hidden border border-outline-variant/20 hover:border-[#A07850]/40 hover:shadow-xl transition-all duration-500">
                  {/* Image */}
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={img}
                      alt={name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    {tag && (
                      <span
                        className={`absolute top-4 left-4 px-3 py-1 rounded-full font-label text-xs font-semibold uppercase tracking-wide ${tagStyles[tag] || "bg-surface-container text-on-surface"}`}
                      >
                        {tag}
                      </span>
                    )}
                  </div>
                  {/* Info */}
                  <div className="p-6">
                    <h3 className="font-headline text-lg font-bold text-on-surface mb-1">{name}</h3>
                    <p className="font-body text-sm text-on-surface-variant mb-4">{material}</p>
                    <div className="flex items-center justify-between mb-5">
                      <span className="font-headline text-xl font-bold text-[#5C3D1E]">{price}</span>
                      <span className="font-body text-xs text-on-surface-variant">{lead}</span>
                    </div>
                    <Link
                      href={`/contact?subject=${encodeURIComponent(`Enquiry about: ${name}`)}`}
                      className="block w-full text-center bg-[#5C3D1E] text-white py-3 rounded-full font-label font-semibold text-sm tracking-wide uppercase hover:bg-[#4A3015] active:scale-[0.98] transition-all duration-300"
                    >
                      Enquire to Purchase
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Custom order banner */}
      <section className="py-24 bg-[#5C3D1E]">
        <div className="max-w-5xl mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <ScrollReveal variant="slide-left">
              <h2 className="headline-lg text-white mb-6">
                Don&apos;t See What You&apos;re Looking For?
              </h2>
              <p className="font-body text-white/65 text-lg leading-relaxed">
                Every piece in this collection can be made to your exact dimensions, in your choice of timber and finish. Or start from scratch — we love a blank canvas.
              </p>
            </ScrollReveal>
            <ScrollReveal variant="slide-right">
              <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row gap-4">
                <Link
                  href="/contact"
                  className="inline-block bg-[#A07850] text-white text-center px-8 py-4 rounded-full font-label font-semibold text-sm tracking-wide uppercase hover:bg-[#8B6340] active:scale-95 transition-all duration-300 shadow-lg"
                >
                  Commission a Custom Piece
                </Link>
                <Link
                  href="/portfolio"
                  className="inline-block border border-white/30 text-white text-center px-8 py-4 rounded-full font-label font-semibold text-sm tracking-wide uppercase hover:bg-white/10 active:scale-95 transition-all duration-300"
                >
                  View Our Portfolio
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </main>
  );
}
