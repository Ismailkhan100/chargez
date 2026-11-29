
"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Zap,
} from "lucide-react";

const services = [
  "EV Charging Infrastructure",
  "AC / DC Charger Installation",
  "Electrical & EPC Solutions",
  "Site Survey & Feasibility",
  "Project Management",
  "Testing & Commissioning",
  "Maintenance & Support",
  "Other Enquiry",
];

const contactItems = [
  {
    icon: Phone,
    label: "Call us",
    value: "+91 91874 58516",
    href: "tel:+919187458516",
    detail: "Speak with our team",
  },
  {
    icon: Mail,
    label: "Email us",
    value: "charzbox@gmail.com",
    href: "mailto:charzbox@gmail.com",
    detail: "Send us your requirements",
  },
  {
    icon: MapPin,
    label: "Visit us",
    value: "#08 Chamrajpet, Bengaluru",
    href: "https://www.google.com/maps/search/?api=1&query=%2308+Chamrajpet+Bengaluru+Karnataka+560018",
    detail: "Karnataka 560018, India",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" as const },
  },
};

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    service: "",
    location: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      `Website Enquiry - ${form.name}`
    );

    const body = encodeURIComponent(
      `Hello CharzBox Team,

Name: ${form.name}
Company: ${form.company || "Not provided"}
Email: ${form.email}
Phone: ${form.phone}
Service: ${form.service}
Project Location: ${form.location || "Not provided"}

Project Details:
${form.message}

Regards,
${form.name}`
    );

    window.location.href = `mailto:charzbox@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <main className="overflow-hidden bg-[#F5F4EE] text-[#202820]">

      {/* HERO */}
      <section className="relative px-6 pb-20 pt-36 md:px-12 md:pb-28 md:pt-44">
        <div className="absolute right-0 top-0 -z-0 h-[450px] w-[450px] rounded-full bg-[#DCE7D8]/50 blur-[110px]" />

        <div className="relative z-10 mx-auto grid max-w-7xl items-end gap-14 lg:grid-cols-[1.2fr_0.8fr]">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            <span className="mb-7 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#66816B]">
              <span className="h-px w-9 bg-[#66816B]" />
              Contact CharzBox
            </span>

            <h1 className="max-w-4xl text-5xl font-medium leading-[1.08] tracking-[-0.055em] sm:text-6xl md:text-7xl lg:text-[86px]">
              Let&apos;s build
              <br />
              <span className="font-serif italic text-[#66816B]">
                something meaningful.
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-base leading-8 text-[#697269] md:text-lg">
              Have an EV infrastructure project or electrical requirement
              in mind? Tell us what you are planning. We&apos;d be glad to
              understand your requirements and explore how we can help.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative min-h-[280px] overflow-hidden rounded-[4px] bg-[#20352A] p-8 text-[#F5F4EE] md:min-h-[340px] md:p-11">
              <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/10" />
              <div className="absolute -right-10 -top-10 h-52 w-52 rounded-full border border-white/10" />

              <div className="relative flex h-full min-h-[220px] flex-col justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20">
                  <Zap size={21} strokeWidth={1.5} />
                </div>

                <div>
                  <p className="text-xs uppercase tracking-[0.22em] text-[#B4CDB0]">
                    VBEZT Infra & Solutions
                  </p>
                  <h2 className="mt-5 max-w-sm text-3xl font-medium leading-tight tracking-tight md:text-4xl">
                    Better connections start with a conversation.
                  </h2>
                  <p className="mt-5 text-sm leading-7 text-white/65">
                    EV charging. Electrical infrastructure. Reliable
                    project support.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CONTACT DETAILS */}
      <section className="px-6 pb-24 md:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex items-center gap-4">
            <span className="h-px w-10 bg-[#66816B]" />
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#66816B]">
              Get in touch
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {contactItems.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.a
                  key={item.label}
                  href={item.href}
                  target={item.label === "Visit us" ? "_blank" : undefined}
                  rel={item.label === "Visit us" ? "noreferrer" : undefined}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="group border border-[#E2E3D9] bg-[#F9F8F3] p-8 transition-colors hover:border-[#A9BCA6] md:p-9"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#E8EDE4] text-[#47745B]">
                      <Icon size={21} strokeWidth={1.6} />
                    </div>
                    <ArrowUpRight
                      size={20}
                      className="text-[#89948A] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </div>

                  <p className="mt-9 text-xs font-semibold uppercase tracking-[0.18em] text-[#7D887D]">
                    {item.label}
                  </p>
                  <h3 className="mt-3 break-words text-xl font-medium tracking-tight text-[#202820]">
                    {item.value}
                  </h3>
                  <p className="mt-2 text-sm text-[#899087]">
                    {item.detail}
                  </p>
                </motion.a>
              );
            })}
          </div>
        </div>
      </section>

      {/* ENQUIRY FORM */}
      <section className="bg-[#EAECE3] px-6 py-24 md:px-12 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="lg:sticky lg:top-32 lg:h-fit"
          >
            <span className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#66816B]">
              <span className="h-px w-9 bg-[#66816B]" />
              Start a conversation
            </span>

            <h2 className="mt-7 text-4xl font-medium leading-tight tracking-[-0.045em] md:text-5xl">
              Tell us about
              <br />
              your <span className="font-serif italic text-[#66816B]">project.</span>
            </h2>

            <p className="mt-7 max-w-md text-base leading-8 text-[#737C72]">
              Share a few details about your requirements. Our team can
              understand your project and discuss the next steps with you.
            </p>

            <div className="mt-12 space-y-6 border-t border-[#D5D9CE] pt-8">
              <div className="flex items-start gap-4">
                <Clock3 size={20} className="mt-1 text-[#66816B]" />
                <div>
                  <p className="font-medium">Let&apos;s discuss your needs</p>
                  <p className="mt-1 text-sm leading-6 text-[#7C857B]">
                    Contact us by phone or email for project enquiries.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <CheckCircle2 size={20} className="mt-1 text-[#66816B]" />
                <div>
                  <p className="font-medium">Requirement-focused approach</p>
                  <p className="mt-1 text-sm leading-6 text-[#7C857B]">
                    We start by understanding your site, scope and
                    infrastructure needs.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="border border-[#DCE0D5] bg-[#F8F7F1] p-7 md:p-12"
          >
            <div className="mb-10">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#66816B]">
                Project enquiry
              </p>
              <h3 className="mt-3 text-2xl font-medium tracking-tight md:text-3xl">
                How can we help you?
              </h3>
              <p className="mt-3 text-sm leading-6 text-[#818A80]">
                Fields marked with * are required.
              </p>
            </div>

            {submitted ? (
              <div className="border border-[#DCE0D5] bg-[#EDF1E9] p-8">
                <CheckCircle2 size={35} className="text-[#47745B]" />
                <h4 className="mt-5 text-2xl font-medium">
                  Your email is ready!
                </h4>
                <p className="mt-3 text-sm leading-7 text-[#737C72]">
                  Your email application should open with the enquiry
                  details filled in. Please send the email from your
                  mail application to complete the enquiry.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 text-sm font-semibold text-[#47745B] underline underline-offset-4"
                >
                  Submit another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-7">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium">
                      Your name *
                    </label>
                    <input
                      required
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      className="w-full border-b border-[#D4D9CE] bg-transparent px-0 py-3 text-sm outline-none transition-colors placeholder:text-[#A3AAA1] focus:border-[#47745B]"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium">
                      Company / Organisation
                    </label>
                    <input
                      name="company"
                      value={form.company}
                      onChange={handleChange}
                      placeholder="Company name"
                      className="w-full border-b border-[#D4D9CE] bg-transparent px-0 py-3 text-sm outline-none transition-colors placeholder:text-[#A3AAA1] focus:border-[#47745B]"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium">
                      Email address *
                    </label>
                    <input
                      required
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full border-b border-[#D4D9CE] bg-transparent px-0 py-3 text-sm outline-none transition-colors placeholder:text-[#A3AAA1] focus:border-[#47745B]"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium">
                      Phone number *
                    </label>
                    <input
                      required
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91"
                      className="w-full border-b border-[#D4D9CE] bg-transparent px-0 py-3 text-sm outline-none transition-colors placeholder:text-[#A3AAA1] focus:border-[#47745B]"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Service you&apos;re interested in *
                  </label>
                  <select
                    required
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    className="w-full appearance-none border-b border-[#D4D9CE] bg-transparent px-0 py-3 text-sm text-[#596258] outline-none focus:border-[#47745B]"
                  >
                    <option value="">Select a service</option>
                    {services.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Project location
                  </label>
                  <input
                    name="location"
                    value={form.location}
                    onChange={handleChange}
                    placeholder="City / Project site"
                    className="w-full border-b border-[#D4D9CE] bg-transparent px-0 py-3 text-sm outline-none transition-colors placeholder:text-[#A3AAA1] focus:border-[#47745B]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Tell us about your project *
                  </label>
                  <textarea
                    required
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Describe your requirements..."
                    className="w-full resize-none border-b border-[#D4D9CE] bg-transparent px-0 py-3 text-sm outline-none transition-colors placeholder:text-[#A3AAA1] focus:border-[#47745B]"
                  />
                </div>

                <button
                  type="submit"
                  className="group inline-flex w-full items-center justify-center gap-3 bg-[#20352A] px-8 py-5 text-sm font-semibold text-white transition-colors hover:bg-[#365B43] sm:w-auto"
                >
                  Send your enquiry
                  <Send
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </button>

                <p className="text-xs leading-6 text-[#92998F]">
                  This form opens your default email application. Your
                  enquiry is not stored on the website.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </section>

      {/* WHATSAPP CTA */}
      <section className="px-6 py-24 md:px-12 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden bg-[#20352A] px-8 py-14 text-center text-[#F5F4EE] md:px-16 md:py-20">
            <div className="absolute -left-24 -top-28 h-80 w-80 rounded-full border border-white/10" />
            <div className="absolute -bottom-40 -right-20 h-96 w-96 rounded-full border border-white/10" />

            <div className="relative z-10 mx-auto max-w-2xl">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-white/20">
                <MessageCircle size={25} />
              </div>

              <p className="mt-7 text-xs font-semibold uppercase tracking-[0.22em] text-[#B4CDB0]">
                Prefer a quick conversation?
              </p>

              <h2 className="mt-5 text-3xl font-medium leading-tight tracking-tight md:text-5xl">
                Let&apos;s connect on WhatsApp.
              </h2>

              <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-white/65 md:text-base">
                Have a quick question or want to discuss your project?
                Reach out to us directly.
              </p>

              <a
                href="https://wa.me/919187458516"
                target="_blank"
                rel="noreferrer"
                className="mt-9 inline-flex items-center gap-3 bg-[#B4CDB0] px-8 py-4 text-sm font-semibold text-[#20352A] transition-colors hover:bg-white"
              >
                Chat with us
                <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL LINE */}
      <section className="border-t border-[#E1E3DA] px-6 py-10 md:px-12">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 text-sm text-[#7D877C] sm:flex-row sm:items-center">
          <p>CharzBox — VBEZT Infra & Solutions</p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-medium text-[#47745B] hover:text-[#20352A]"
          >
            Back to home
            <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </main>
  );
}
