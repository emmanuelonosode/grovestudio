import type { Metadata } from "next";
import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Grove Studio — our story, our craft, and the people who bring every commission to life.",
};

const values = [
  {
    icon: "forest",
    title: "Materials",
    desc: "We source only sustainably certified hardwoods — white oak, black walnut, maple, and reclaimed timber. Every plank is hand-selected for grain, density, and character.",
  },
  {
    icon: "handyman",
    title: "Craft",
    desc: "Traditional joinery techniques — mortise-and-tenon, dovetail, bridle joints — reinforced with modern precision. No shortcuts, no filler, no compromise.",
  },
  {
    icon: "autorenew",
    title: "Longevity",
    desc: "We build furniture that outlives trends. Every piece comes with a lifetime structural warranty and is designed to be repaired, not replaced.",
  },
];

const team = [
  {
    name: "David Grove",
    role: "Founder & Master Craftsman",
    bio: "With 15 years at the bench and a background in traditional joinery, David started Grove Studio out of a single-bay workshop. His philosophy: every piece should tell a story.",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop",
  },
  {
    name: "Miriam Adeyemi",
    role: "Lead Designer",
    bio: "Miriam bridges the gap between vision and woodgrain. With a degree in furniture design and an eye for proportion, she shapes every commission before a single board is cut.",
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=800&auto=format&fit=crop",
  },
  {
    name: "Tom Whitfield",
    role: "Head of Installation",
    bio: "Tom ensures every piece lands perfectly. From templating complex spaces to the final reveal, his attention to detail is what turns a great piece into a perfect fit.",
    img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=800&auto=format&fit=crop",
  },
];

export default function AboutPage() {
  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[400px] flex items-end pb-16 overflow-hidden">
        <div
          className="absolute inset-0 scale-110"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1504148455328-c376907d081c?q=80&w=2000&auto=format&fit=crop')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(28,17,8,0.8) 0%, rgba(28,17,8,0.35) 60%, rgba(28,17,8,0.1) 100%)",
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-8 w-full">
          <ScrollReveal variant="fade-up">
            <span className="font-label text-[#C4A882] uppercase tracking-[0.3em] text-xs font-semibold mb-3 block">
              Our Story
            </span>
            <h1 className="display-lg text-white max-w-2xl">
              Built by Hand. Driven by Craft.
            </h1>
          </ScrollReveal>
        </div>
      </section>

      {/* Origin story */}
      <section className="py-32 bg-background">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <ScrollReveal variant="slide-left">
              <div className="relative">
                <div className="relative aspect-[3/4] rounded-xl overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1579165466741-7f35e4755660?q=80&w=1200&auto=format&fit=crop"
                    alt="Craftsman at work in the Grove Studio workshop"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-[#EDE7DC] rounded-xl -z-10" />
              </div>
            </ScrollReveal>
            <ScrollReveal variant="slide-right">
              <span className="font-label text-[#A07850] font-semibold uppercase tracking-[0.25em] text-xs mb-6 block">
                Since 2010
              </span>
              <h2 className="headline-lg text-on-surface mb-8">
                A Workshop, a Vision, a Legacy
              </h2>
              <div className="space-y-5 font-body text-on-surface-variant leading-relaxed text-lg">
                <p>
                  Grove Studio began in a converted barn on the outskirts of London in 2010. Founder David Grove had spent a decade learning traditional joinery under master craftsmen across Britain and Scandinavia, and came home with one conviction: that handcrafted furniture had no ceiling.
                </p>
                <p>
                  What started as a two-person operation has grown into a studio of twelve dedicated craftspeople, serving private clients, interior designers, and architects across the UK and Europe.
                </p>
                <p>
                  We&apos;ve never sacrificed the principles that started us. Every commission is still hand-drawn before it&apos;s hand-built. Every piece still leaves our workshop only when it&apos;s ready.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-32 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-8">
          <ScrollReveal variant="fade-up">
            <div className="text-center mb-20">
              <span className="font-label text-[#A07850] font-semibold uppercase tracking-[0.25em] text-xs mb-4 block">
                Our Philosophy
              </span>
              <h2 className="headline-lg text-on-surface">Three Pillars of Our Practice</h2>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {values.map(({ icon, title, desc }, i) => (
              <ScrollReveal key={title} variant="fade-up" delay={i * 120}>
                <div className="text-center px-4">
                  <div className="w-16 h-16 rounded-full bg-[#5C3D1E]/10 flex items-center justify-center mx-auto mb-8">
                    <span className="material-symbols-outlined text-[#5C3D1E] text-3xl">{icon}</span>
                  </div>
                  <h3 className="font-headline text-xl font-bold text-on-surface mb-4">{title}</h3>
                  <p className="font-body text-on-surface-variant leading-relaxed">{desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-32 bg-background">
        <div className="max-w-7xl mx-auto px-8">
          <ScrollReveal variant="fade-up">
            <div className="mb-16">
              <span className="font-label text-[#A07850] font-semibold uppercase tracking-[0.25em] text-xs mb-4 block">
                The Makers
              </span>
              <h2 className="headline-lg text-on-surface">Meet the Studio</h2>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {team.map(({ name, role, bio, img }, i) => (
              <ScrollReveal key={name} variant="fade-up" delay={i * 130}>
                <div className="group">
                  <div className="relative aspect-[4/5] rounded-xl overflow-hidden mb-6">
                    <Image
                      src={img}
                      alt={name}
                      fill
                      className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <h3 className="font-headline text-xl font-bold text-on-surface mb-1">{name}</h3>
                  <p className="font-label text-sm text-[#A07850] uppercase tracking-wide font-semibold mb-3">{role}</p>
                  <p className="font-body text-sm text-on-surface-variant leading-relaxed">{bio}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Workshop */}
      <section className="py-32 bg-[#5C3D1E]">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <ScrollReveal variant="slide-left">
              <span className="font-label text-[#C4A882] font-semibold uppercase tracking-[0.25em] text-xs mb-6 block">
                Our Workshop
              </span>
              <h2 className="headline-lg text-white mb-8">Where Every Piece Begins</h2>
              <div className="space-y-5 font-body text-white/65 leading-relaxed">
                <p>
                  Our 6,000 sq ft workshop in Walthamstow, London is where raw timber becomes heirloom furniture. Equipped with traditional hand tools alongside precision CNC capabilities, we choose the right approach for each job.
                </p>
                <p>
                  Visits by appointment. We love showing clients around — seeing where your commission is born makes it that much more meaningful.
                </p>
              </div>
              <Link
                href="/contact"
                className="mt-10 inline-block bg-[#A07850] text-white px-10 py-4 rounded-full font-label font-semibold text-sm tracking-wide uppercase hover:bg-[#8B6340] active:scale-95 transition-all duration-300"
              >
                Book a Workshop Visit
              </Link>
            </ScrollReveal>
            <ScrollReveal variant="slide-right">
              <div className="relative aspect-square rounded-xl overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1572981779307-38b8cabb2407?q=80&w=1500&auto=format&fit=crop"
                  alt="Grove Studio workshop interior"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 bg-background text-center">
        <div className="max-w-2xl mx-auto px-8">
          <ScrollReveal variant="fade-up">
            <h2 className="display-lg text-on-surface mb-8">Work With Us</h2>
            <p className="font-body text-lg text-on-surface-variant mb-12 leading-relaxed">
              Every great piece starts with a conversation. Let&apos;s talk about what you&apos;re imagining.
            </p>
            <Link
              href="/contact"
              className="inline-block bg-[#5C3D1E] text-white px-12 py-5 rounded-full font-label font-semibold text-sm tracking-wide uppercase hover:bg-[#4A3015] active:scale-95 transition-all duration-300 shadow-xl"
            >
              Get in Touch
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
