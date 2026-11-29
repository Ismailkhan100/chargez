
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  MapPin,
  Phone,
  Mail,
  Zap,
  MoveUpRight,
  Camera,
} from "lucide-react";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Our Services", href: "/services" },
  { name: "Projects", href: "/projects" },
  { name: "Industries", href: "/industries" },
  { name: "Contact", href: "/contact" },
];

const serviceLinks = [
  "EV Charging Infrastructure",
  "AC & DC Charger Installation",
  "Electrical & EPC Solutions",
  "LT Panel & DB Installation",
  "Cable Laying & Termination",
  "Testing & Commissioning",
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#17251E] text-white">

      {/* TOP CTA */}
      <div className="border-b border-white/10">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-8 px-6 py-16 sm:px-10 md:flex-row md:items-center lg:px-16 lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="mb-4 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[3px] text-[#A9C7A7]">
              <span className="h-[2px] w-8 bg-[#A9C7A7]" />
              Have a project in mind?
            </p>

            <h2 className="max-w-[650px] text-3xl font-semibold leading-tight tracking-[-1.5px] sm:text-4xl lg:text-5xl">
              Let&apos;s create infrastructure that moves the future.
            </h2>
          </motion.div>

          <Link
            href="/contact"
            className="group inline-flex shrink-0 items-center justify-between gap-8 rounded-full bg-[#A9C7A7] py-3 pl-7 pr-3 text-sm font-semibold text-[#17251E] transition-all duration-300 hover:bg-white"
          >
            Talk to our team
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#17251E] text-white transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight size={19} />
            </span>
          </Link>
        </div>
      </div>

      {/* MAIN FOOTER */}
      <div className="mx-auto max-w-[1440px] px-6 py-16 sm:px-10 lg:px-16 lg:py-20">
        <div className="grid gap-14 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.8fr_1.1fr_1.15fr] lg:gap-10">

          {/* BRAND COLUMN */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#A9C7A7]">
                <span className="text-[23px] font-bold tracking-[-2px] text-[#17251E]">
                  C<span className="text-[#557A5C]">.</span>
                </span>
              </div>

              <div>
                <p className="text-[23px] font-bold leading-none tracking-[-1px]">
                  charz<span className="font-medium text-[#A9C7A7]">box</span>
                </p>
                <p className="mt-1.5 text-[8px] font-semibold uppercase tracking-[2px] text-white/45">
                  VBEZT Infra & Solutions
                </p>
              </div>
            </Link>

            <p className="mt-8 max-w-[320px] text-sm leading-8 text-white/55">
              Your reliable EV infrastructure partner. Delivering EV
              charging installations and electrical engineering solutions
              for the future of mobility.
            </p>

            <div className="mt-8 flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-[#A9C7A7]">
                <Zap size={15} />
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[2px] text-white/60">
                Powering the future of mobility
              </span>
            </div>
          </motion.div>

          {/* QUICK LINKS */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="mb-8 text-[11px] font-bold uppercase tracking-[2.5px] text-[#A9C7A7]">
              Explore
            </h3>

            <ul className="space-y-5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-[13px] text-white/60 transition-colors duration-300 hover:text-white"
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight
                      size={13}
                      className="opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* SERVICES */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="mb-8 text-[11px] font-bold uppercase tracking-[2.5px] text-[#A9C7A7]">
              Our Expertise
            </h3>

            <ul className="space-y-5">
              {serviceLinks.map((service) => (
                <li key={service}>
                  <Link
                    href="/services"
                    className="group inline-flex items-start gap-2 text-[13px] leading-5 text-white/60 transition-colors duration-300 hover:text-white"
                  >
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#82A889] transition-transform group-hover:scale-150" />
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* CONTACT */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="mb-8 text-[11px] font-bold uppercase tracking-[2.5px] text-[#A9C7A7]">
              Get in Touch
            </h3>

            <div className="space-y-7">
              <a
                href="tel:+919187458516"
                className="group flex items-start gap-4"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 text-[#A9C7A7] transition-colors group-hover:bg-white/10">
                  <Phone size={16} />
                </span>
                <span>
                  <span className="block text-[10px] uppercase tracking-[1.5px] text-white/40">
                    Call us
                  </span>
                  <span className="mt-2 block text-[13px] font-medium text-white/80 transition-colors group-hover:text-[#A9C7A7]">
                    +91 91874 58516
                  </span>
                </span>
              </a>

              <a
                href="mailto:charzbox@gmail.com"
                className="group flex items-start gap-4"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 text-[#A9C7A7] transition-colors group-hover:bg-white/10">
                  <Mail size={16} />
                </span>
                <span className="min-w-0">
                  <span className="block text-[10px] uppercase tracking-[1.5px] text-white/40">
                    Email us
                  </span>
                  <span className="mt-2 block break-all text-[13px] font-medium text-white/80 transition-colors group-hover:text-[#A9C7A7]">
                    charzbox@gmail.com
                  </span>
                </span>
              </a>

              <div className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 text-[#A9C7A7]">
                  <MapPin size={16} />
                </span>
                <span>
                  <span className="block text-[10px] uppercase tracking-[1.5px] text-white/40">
                    Our location
                  </span>
                  <span className="mt-2 block text-[13px] leading-6 text-white/70">
                    #08 Chamrajpet,
                    <br />
                    Bengaluru, Karnataka 560018,
                    <br />
                    India
                  </span>
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* BOTTOM BRAND STRIP */}
        <div className="mt-16 border-t border-white/10 pt-8 lg:mt-20">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[2px] text-white/40">
                VBEZT Infra & Solutions
              </p>
              <p className="mt-2 text-xs text-white/65">
                Reliable EV Infrastructure Partner for the Future of Mobility.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
              <Link
                href="/about"
                className="text-xs text-white/50 transition-colors hover:text-white"
              >
                About CharzBox
              </Link>
              <Link
                href="/contact"
                className="text-xs text-white/50 transition-colors hover:text-white"
              >
                Contact Us
              </Link>
              <Link
                href="/projects"
                className="group inline-flex items-center gap-2 text-xs font-semibold text-[#A9C7A7] transition-colors hover:text-white"
              >
                View our work
                <MoveUpRight
                  size={14}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </div>
          </div>

          <div className="mt-8 flex flex-col justify-between gap-3 border-t border-white/[0.07] pt-6 text-[10px] text-white/35 sm:flex-row sm:items-center">
            <p>
              © 2026 VBEZT Infra & Solutions. All
              rights reserved.
            </p>
            <p>
              Designed for the future of mobility.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
