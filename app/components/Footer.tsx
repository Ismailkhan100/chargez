
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  MapPin,
  Phone,
  Mail,
  Zap,
  MoveUpRight,
  ShieldCheck,
  Cable,
  PlugZap,
} from "lucide-react";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Our Services", href: "/services" },
  { name: "Projects", href: "/projects" },
  { name: "Industries", href: "/industries" },
  { name: "Gallery", href: "/gallery" },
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

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

export default function Footer() {
  const [year, setYear] = useState<number>();

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="relative overflow-hidden bg-[#061A38] text-white">

      {/* BACKGROUND GLOW */}

      <motion.div
        animate={{
          opacity: [0.15, 0.35, 0.15],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -right-32 -top-32 h-[450px] w-[450px] rounded-full bg-[#32D400]/20 blur-[140px]"
      />

      <motion.div
        animate={{
          opacity: [0.08, 0.2, 0.08],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute bottom-0 left-0 h-[300px] w-[400px] rounded-full bg-[#064DAA]/30 blur-[120px]"
      />

    

      {/* =========================================
          MAIN FOOTER
      ========================================= */}

      <div className="relative mx-auto max-w-[1440px] px-6 py-16 sm:px-10 lg:px-16 lg:py-20">

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid gap-14 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.8fr_1.1fr_1.15fr] lg:gap-10"
        >

          {/* =====================================
              BRAND COLUMN
          ===================================== */}

          <motion.div variants={fadeUp}>
            <Link
              href="/"
              className="group inline-flex h-16 items-center"
              aria-label="CharzBox Home"
            >
              <Image
                src="/logo/logo.jpeg"
                alt="CharzBox EV Infrastructure Solutions"
                width={184}
                height={92}
                className="h-16 w-auto max-w-[184px] rounded-lg object-contain transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </Link>

            <p className="mt-7 max-w-[320px] text-sm leading-8 text-white/55">
              CharzBox, a brand of VBEZT Infra & Solutions,
              delivers EV charging infrastructure and electrical
              engineering solutions for residential, commercial
              and enterprise projects.
            </p>

            {/* BRAND TAG */}

            <div className="mt-8 flex items-center gap-3">
              <motion.span
                animate={{
                  boxShadow: [
                    "0 0 0px rgba(50,212,0,0)",
                    "0 0 15px rgba(50,212,0,0.3)",
                    "0 0 0px rgba(50,212,0,0)",
                  ],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                }}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#32D400]/30 bg-[#32D400]/10 text-[#32D400]"
              >
                <Zap size={16} />
              </motion.span>

              <span className="text-[10px] font-bold uppercase tracking-[2px] text-white/60">
                Powering the Future of Mobility
              </span>
            </div>
          </motion.div>

          {/* =====================================
              QUICK LINKS
          ===================================== */}

          <motion.div variants={fadeUp}>
            <h3 className="mb-8 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[2.5px] text-[#32D400]">
              Explore

              <span className="h-px w-8 bg-[#32D400]/30" />
            </h3>

            <ul className="space-y-5">
              {quickLinks.map((link, index) => (
                <motion.li
                  key={link.href}
                  whileHover={{ x: 5 }}
                >
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-[13px] text-white/60 transition-colors duration-300 hover:text-[#32D400]"
                  >
                    <span className="text-[9px] font-semibold text-white/25">
                      0{index + 1}
                    </span>

                    <span>{link.name}</span>

                    <ArrowUpRight
                      size={13}
                      className="opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                    />
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* =====================================
              SERVICES
          ===================================== */}

          <motion.div variants={fadeUp}>
            <h3 className="mb-8 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[2.5px] text-[#32D400]">
              Our Expertise

              <span className="h-px w-8 bg-[#32D400]/30" />
            </h3>

            <ul className="space-y-5">
              {serviceLinks.map((service, index) => (
                <motion.li
                  key={service}
                  whileHover={{ x: 5 }}
                >
                  <Link
                    href="/services"
                    className="group inline-flex items-start gap-3 text-[13px] leading-5 text-white/60 transition-colors duration-300 hover:text-white"
                  >
                    <span className="mt-1.5 flex h-3 w-3 shrink-0 items-center justify-center rounded-full border border-[#32D400]/30 transition-all duration-300 group-hover:border-[#32D400] group-hover:bg-[#32D400]">
                      <span className="h-1 w-1 rounded-full bg-[#32D400] transition-colors group-hover:bg-[#061A38]" />
                    </span>

                    {service}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* =====================================
              CONTACT
          ===================================== */}

          <motion.div variants={fadeUp}>
            <h3 className="mb-8 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[2.5px] text-[#32D400]">
              Get in Touch

              <span className="h-px w-8 bg-[#32D400]/30" />
            </h3>

            <div className="space-y-7">

              {/* PHONE */}

              <a
                href="tel:+919187458516"
                className="group flex items-start gap-4"
              >
                <motion.span
                  whileHover={{
                    scale: 1.1,
                    rotate: 5,
                  }}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-[#32D400] transition-colors duration-300 group-hover:border-[#32D400]/40 group-hover:bg-[#32D400]/10"
                >
                  <Phone size={16} />
                </motion.span>

                <span>
                  <span className="block text-[10px] font-semibold uppercase tracking-[1.5px] text-white/40">
                    Call Us
                  </span>

                  <span className="mt-2 block text-[13px] font-medium text-white/80 transition-colors group-hover:text-[#32D400]">
                    +91 91874 58516
                  </span>
                </span>
              </a>

              {/* EMAIL */}

              <a
                href="mailto:charzbox@gmail.com"
                className="group flex items-start gap-4"
              >
                <motion.span
                  whileHover={{
                    scale: 1.1,
                    rotate: -5,
                  }}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-[#32D400] transition-colors duration-300 group-hover:border-[#32D400]/40 group-hover:bg-[#32D400]/10"
                >
                  <Mail size={16} />
                </motion.span>

                <span className="min-w-0">
                  <span className="block text-[10px] font-semibold uppercase tracking-[1.5px] text-white/40">
                    Email Us
                  </span>

                  <span className="mt-2 block break-all text-[13px] font-medium text-white/80 transition-colors group-hover:text-[#32D400]">
                    charzbox@gmail.com
                  </span>
                </span>
              </a>

              {/* LOCATION */}

              <div className="flex items-start gap-4">
                <motion.span
                  whileHover={{
                    scale: 1.1,
                  }}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-[#32D400]"
                >
                  <MapPin size={16} />
                </motion.span>

                <span>
                  <span className="block text-[10px] font-semibold uppercase tracking-[1.5px] text-white/40">
                    Our Location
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
        </motion.div>

        {/* =====================================
            BOTTOM BRAND STRIP
        ===================================== */}

        <div className="mt-16 border-t border-white/10 pt-8 lg:mt-20">

          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">

            {/* COMPANY DETAILS */}

            <div>
              <p className="text-[10px] font-bold uppercase tracking-[2.5px] text-[#32D400]">
                VBEZT Infra & Solutions
              </p>

              <p className="mt-3 max-w-[400px] text-xs leading-6 text-white/55">
                Your Reliable EV Infrastructure Partner.
                Engineering solutions for a smarter,
                more connected mobility future.
              </p>
            </div>

            {/* BOTTOM LINKS */}

            <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
              <Link
                href="/about"
                className="text-xs text-white/50 transition-colors hover:text-[#32D400]"
              >
                About CharzBox
              </Link>

              <Link
                href="/contact"
                className="text-xs text-white/50 transition-colors hover:text-[#32D400]"
              >
                Contact Us
              </Link>

              <Link
                href="/projects"
                className="group inline-flex items-center gap-2 text-xs font-semibold text-[#32D400] transition-colors hover:text-white"
              >
                View Our Work

                <MoveUpRight
                  size={14}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </div>
          </div>

          {/* COPYRIGHT */}

          <div className="mt-8 flex flex-col justify-between gap-4 border-t border-white/[0.07] pt-6 text-[10px] text-white/35 sm:flex-row sm:items-center">

            <p>
              © {year} VBEZT Infra & Solutions.
              All Rights Reserved.
            </p>

            <p className="flex items-center gap-2">
              <ShieldCheck
                size={13}
                className="text-[#32D400]"
              />

              Designed for the Future of Mobility.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
