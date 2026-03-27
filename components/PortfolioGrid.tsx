"use client";

import { useState } from "react";
import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";

const categories = ["All", "Furniture", "Cabinetry", "Millwork", "Bespoke"];

const projects = [
  {
    title: "The Alderton Dining Table",
    category: "Furniture",
    material: "White Oak",
    year: "2024",
    img: "https://images.unsplash.com/photo-1617806118233-18e1de247200?q=80&w=1200&auto=format&fit=crop",
    tall: true,
  },
  {
    title: "Walnut Kitchen Suite",
    category: "Cabinetry",
    material: "Black Walnut",
    year: "2024",
    img: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?q=80&w=1200&auto=format&fit=crop",
    tall: false,
  },
  {
    title: "Floating Library Wall",
    category: "Millwork",
    material: "Ash",
    year: "2023",
    img: "https://images.unsplash.com/photo-1594620302200-9a762244a156?q=80&w=1200&auto=format&fit=crop",
    tall: false,
  },
  {
    title: "The Pemberton Bed",
    category: "Furniture",
    material: "Smoked Oak",
    year: "2023",
    img: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200&auto=format&fit=crop",
    tall: true,
  },
  {
    title: "Wine Cellar & Display",
    category: "Bespoke",
    material: "Reclaimed Pine",
    year: "2023",
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=1200&auto=format&fit=crop",
    tall: false,
  },
  {
    title: "Chevron Hardwood Floor",
    category: "Millwork",
    material: "Maple",
    year: "2022",
    img: "https://images.unsplash.com/photo-1541123437800-1bb1317badc2?q=80&w=1200&auto=format&fit=crop",
    tall: false,
  },
  {
    title: "The Ingram Sideboard",
    category: "Furniture",
    material: "Cherry Wood",
    year: "2022",
    img: "https://images.unsplash.com/photo-1540574163026-643ea20ade25?q=80&w=1200&auto=format&fit=crop",
    tall: true,
  },
  {
    title: "Home Office Fitted Study",
    category: "Bespoke",
    material: "Oak & Leather",
    year: "2022",
    img: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=1200&auto=format&fit=crop",
    tall: false,
  },
  {
    title: "Utility Room Cabinetry",
    category: "Cabinetry",
    material: "Painted MDF & Oak",
    year: "2021",
    img: "https://images.unsplash.com/photo-1558618047-f4e90f9a78b0?q=80&w=1200&auto=format&fit=crop",
    tall: false,
  },
];

export default function PortfolioGrid() {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All"
      ? projects
      : projects.filter((p) => p.category === active);

  return (
    <>
      {/* Filter tabs */}
      <div className="flex flex-wrap gap-3 mb-14">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`px-6 py-2.5 rounded-full font-label text-sm font-medium transition-all duration-300 ${
              active === cat
                ? "bg-[#5C3D1E] text-white"
                : "bg-surface-container text-on-surface-variant hover:bg-surface-container-high"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
        {filtered.map((project, i) => (
          <ScrollReveal key={project.title} variant="fade-up" delay={i * 60}>
            <div className="group relative overflow-hidden rounded-xl break-inside-avoid cursor-pointer">
              <div className={`relative w-full overflow-hidden ${project.tall ? "aspect-[3/4]" : "aspect-[4/3]"}`}>
                <Image
                  src={project.img}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C1108]/80 via-[#1C1108]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
                <span className="font-label text-xs text-[#C4A882] uppercase tracking-widest mb-1">
                  {project.category} · {project.material}
                </span>
                <h3 className="font-headline text-lg font-bold text-white">{project.title}</h3>
                <p className="font-body text-sm text-white/60 mt-1">{project.year}</p>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-center font-body text-on-surface-variant py-20">
          No projects in this category yet.
        </p>
      )}
    </>
  );
}
