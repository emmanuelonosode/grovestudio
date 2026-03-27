"use client";

import { useState, FormEvent } from "react";
import { useSearchParams } from "next/navigation";

const projectTypes = [
  "Custom Furniture",
  "Kitchen Cabinetry",
  "Architectural Millwork",
  "Restoration & Repair",
  "Bespoke Installation",
  "Shop Enquiry",
  "Other",
];

export default function ContactForm() {
  const searchParams = useSearchParams();
  const prefilledSubject = searchParams.get("subject") || "";

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: prefilledSubject.includes("Enquiry about:")
      ? "Shop Enquiry"
      : "",
    message: prefilledSubject ? `Re: ${prefilledSubject}\n\n` : "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Name is required.";
    if (!form.email.trim()) e.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "Please enter a valid email.";
    if (!form.projectType) e.projectType = "Please select a project type.";
    if (!form.message.trim()) e.message = "Message is required.";
    return e;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const field = (
    id: keyof typeof form,
    label: string,
    type = "text",
    required = true
  ) => (
    <div>
      <label
        htmlFor={id}
        className="block font-label text-sm font-medium text-on-surface mb-2"
      >
        {label}
        {!required && (
          <span className="text-on-surface-variant font-normal ml-1">(optional)</span>
        )}
      </label>
      <input
        id={id}
        type={type}
        value={form[id]}
        onChange={(e) => setForm({ ...form, [id]: e.target.value })}
        className={`w-full px-5 py-3.5 rounded-xl border bg-white font-body text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none focus:ring-2 focus:ring-[#5C3D1E]/30 transition-all ${
          errors[id]
            ? "border-error"
            : "border-outline-variant/60 hover:border-outline focus:border-[#5C3D1E]"
        }`}
        placeholder={
          id === "name"
            ? "Your full name"
            : id === "email"
            ? "you@example.com"
            : id === "phone"
            ? "+44 7700 000000"
            : ""
        }
      />
      {errors[id] && (
        <p className="mt-1.5 font-body text-xs text-error">{errors[id]}</p>
      )}
    </div>
  );

  if (submitted) {
    return (
      <div className="text-center py-16 px-8">
        <div className="w-16 h-16 rounded-full bg-[#5C3D1E]/10 flex items-center justify-center mx-auto mb-6">
          <span className="material-symbols-outlined text-[#5C3D1E] text-3xl">check_circle</span>
        </div>
        <h3 className="font-headline text-2xl font-bold text-on-surface mb-4">
          Message Received
        </h3>
        <p className="font-body text-on-surface-variant leading-relaxed max-w-sm mx-auto">
          Thank you, {form.name.split(" ")[0]}. We&apos;ll be in touch within one business day.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {field("name", "Full Name")}
        {field("email", "Email Address", "email")}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {field("phone", "Phone Number", "tel", false)}
        <div>
          <label
            htmlFor="projectType"
            className="block font-label text-sm font-medium text-on-surface mb-2"
          >
            Project Type
          </label>
          <select
            id="projectType"
            value={form.projectType}
            onChange={(e) => setForm({ ...form, projectType: e.target.value })}
            className={`w-full px-5 py-3.5 rounded-xl border bg-white font-body text-on-surface focus:outline-none focus:ring-2 focus:ring-[#5C3D1E]/30 transition-all ${
              errors.projectType
                ? "border-error"
                : "border-outline-variant/60 hover:border-outline focus:border-[#5C3D1E]"
            }`}
          >
            <option value="" disabled>
              Select a type…
            </option>
            {projectTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          {errors.projectType && (
            <p className="mt-1.5 font-body text-xs text-error">
              {errors.projectType}
            </p>
          )}
        </div>
      </div>
      <div>
        <label
          htmlFor="message"
          className="block font-label text-sm font-medium text-on-surface mb-2"
        >
          Tell us about your project
        </label>
        <textarea
          id="message"
          rows={6}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Describe your vision — dimensions, materials, timeline, budget…"
          className={`w-full px-5 py-3.5 rounded-xl border bg-white font-body text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none focus:ring-2 focus:ring-[#5C3D1E]/30 transition-all resize-none ${
            errors.message
              ? "border-error"
              : "border-outline-variant/60 hover:border-outline focus:border-[#5C3D1E]"
          }`}
        />
        {errors.message && (
          <p className="mt-1.5 font-body text-xs text-error">{errors.message}</p>
        )}
      </div>
      <button
        type="submit"
        className="w-full bg-[#5C3D1E] text-white py-4 rounded-full font-label font-semibold text-sm tracking-wide uppercase hover:bg-[#4A3015] active:scale-[0.98] transition-all duration-300 shadow-lg hover:shadow-xl"
      >
        Send Message
      </button>
      <p className="font-body text-xs text-on-surface-variant text-center">
        We typically respond within one business day.
      </p>
    </form>
  );
}
