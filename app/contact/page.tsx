import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Grove Studio to discuss your custom furniture, cabinetry, or woodwork project.",
};

const details = [
  {
    icon: "location_on",
    label: "Workshop",
    value: "12 Timber Yard Lane\nWalthamstow, London E17 4QP",
  },
  {
    icon: "schedule",
    label: "Studio Hours",
    value: "Monday – Friday: 8am – 6pm\nSaturday: 9am – 2pm",
  },
  {
    icon: "mail",
    label: "Email",
    value: "hello@grovestudio.co.uk",
  },
  {
    icon: "call",
    label: "Phone",
    value: "+44 20 7946 0000",
  },
];

export default function ContactPage() {
  return (
    <main className="pt-20">
      {/* Header */}
      <section className="py-24 bg-surface-container-low border-b border-outline-variant/20">
        <div className="max-w-7xl mx-auto px-8">
          <ScrollReveal variant="fade-up">
            <span className="font-label text-[#A07850] font-semibold uppercase tracking-[0.25em] text-xs mb-4 block">
              Get in Touch
            </span>
            <h1 className="display-lg text-on-surface max-w-2xl mb-6">
              Let&apos;s Build Something Together
            </h1>
            <p className="font-body text-lg text-on-surface-variant max-w-xl leading-relaxed">
              Whether you have a detailed brief or just an idea, we&apos;d love to hear from you. Every project starts with a conversation.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Main content */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-20">
            {/* Form */}
            <div className="lg:col-span-3">
              <ScrollReveal variant="slide-left">
                <h2 className="font-headline text-2xl font-bold text-on-surface mb-8">
                  Send Us a Message
                </h2>
                <Suspense fallback={<div className="h-96 animate-pulse bg-surface-container rounded-xl" />}>
                  <ContactForm />
                </Suspense>
              </ScrollReveal>
            </div>

            {/* Info */}
            <div className="lg:col-span-2">
              <ScrollReveal variant="slide-right" delay={100}>
                <h2 className="font-headline text-2xl font-bold text-on-surface mb-8">
                  Studio Info
                </h2>
                <div className="space-y-8">
                  {details.map(({ icon, label, value }) => (
                    <div key={label} className="flex gap-5">
                      <div className="w-11 h-11 rounded-xl bg-[#5C3D1E]/8 flex items-center justify-center shrink-0 mt-0.5">
                        <span className="material-symbols-outlined text-[#5C3D1E] text-xl">{icon}</span>
                      </div>
                      <div>
                        <p className="font-label text-xs font-semibold text-[#A07850] uppercase tracking-wider mb-1">
                          {label}
                        </p>
                        <p className="font-body text-on-surface-variant leading-relaxed whitespace-pre-line">
                          {value}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Map placeholder */}
                <div className="mt-10 aspect-[4/3] rounded-xl overflow-hidden bg-surface-container border border-outline-variant/30 relative">
                  <Image
                    src="https://images.unsplash.com/photo-1572981779307-38b8cabb2407?q=80&w=800&auto=format&fit=crop"
                    alt="Grove Studio workshop exterior"
                    fill
                    className="object-cover opacity-60"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-white/90 backdrop-blur-sm px-5 py-3 rounded-full flex items-center gap-2 shadow-lg">
                      <span className="material-symbols-outlined text-[#5C3D1E] text-lg">location_on</span>
                      <span className="font-label text-sm font-semibold text-[#5C3D1E]">Walthamstow, London</span>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ strip */}
      <section className="py-24 bg-surface-container-low border-t border-outline-variant/20">
        <div className="max-w-4xl mx-auto px-8">
          <ScrollReveal variant="fade-up">
            <h2 className="font-headline text-2xl font-bold text-on-surface mb-12 text-center">
              Common Questions
            </h2>
          </ScrollReveal>
          <div className="space-y-8">
            {[
              {
                q: "How long does a commission take?",
                a: "Most bespoke furniture takes 6–12 weeks from final sign-off. Larger installations or complex millwork can take longer. We'll give you a precise timeline at the quotation stage.",
              },
              {
                q: "Do you work outside London?",
                a: "Yes. We deliver and install across the UK and can arrange international shipping for standalone pieces. Travel costs for installation are quoted separately.",
              },
              {
                q: "Can I visit the workshop?",
                a: "Absolutely — we encourage it. Workshop visits are by appointment and a great way to see materials, discuss your brief, and meet the team who'll build your piece.",
              },
              {
                q: "What's your minimum project value?",
                a: "Our minimum commission value is £500. For bespoke installations and full-room builds, budgets typically start from £5,000.",
              },
            ].map(({ q, a }, i) => (
              <ScrollReveal key={q} variant="fade-up" delay={i * 80}>
                <div className="border-b border-outline-variant/30 pb-8">
                  <h3 className="font-headline text-lg font-bold text-on-surface mb-3">{q}</h3>
                  <p className="font-body text-on-surface-variant leading-relaxed">{a}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
