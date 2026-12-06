
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Zap,
  Cable,
  HardHat,
  Building2,
  ShieldCheck,
  Settings2,
  ClipboardCheck,
  Factory,
  Home,
  BriefcaseBusiness,
  Truck,
  PlugZap,
  MoveUpRight,
  Check,
  Sparkles,
} from "lucide-react";

/* =========================
   CHARZBOX BRAND COLORS
========================= */

const BLUE = "#064DAA";
const GREEN = "#32D400";

/* =========================
   ANIMATION VARIANTS
========================= */

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 50,
    filter: "blur(6px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.85,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

const fadeLeft = {
  hidden: {
    opacity: 0,
    x: -60,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

const fadeRight = {
  hidden: {
    opacity: 0,
    x: 60,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13,
    },
  },
};

const floatAnimation = {
  y: [0, -18, 0],
  transition: {
    duration: 5,
    repeat: Infinity,
    ease: "easeInOut" as const,
  },
};

const glowAnimation = {
  opacity: [0.2, 0.6, 0.2],
  scale: [1, 1.2, 1],
  transition: {
    duration: 4,
    repeat: Infinity,
    ease: "easeInOut" as const,
  },
};

/* =========================
   SERVICES DATA
========================= */

const services = [
  {
    number: "01",
    icon: Zap,
    title: "EV Charging Infrastructure",
    href: "/services",
    description:
      "End-to-end EV charging solutions for residential, commercial and enterprise environments.",
    items: [
      "AC & DC charger installation",
      "DC fast charger integration",
      "EV charger commissioning",
      "Commercial charging solutions",
    ],
    color: "green",
  },
  {
    number: "02",
    icon: Cable,
    title: "Electrical & EPC Solutions",
    href: "/services",
    description:
      "Reliable electrical infrastructure execution built around project requirements and site conditions.",
    items: [
      "LT panel & DB installation",
      "Cable laying & termination",
      "Earthing & protection systems",
      "Electrical EPC execution",
    ],
    color: "blue",
  },
  {
    number: "03",
    icon: HardHat,
    title: "Project Support Services",
    href: "/services",
    description:
      "Practical project coordination and technical support from site assessment to final handover.",
    items: [
      "Site survey & feasibility",
      "Vendor coordination",
      "Project management",
      "Testing & commissioning",
    ],
    color: "green",
  },
];

/* =========================
   PROJECTS DATA
========================= */

const projects = [
  {
    number: "01",
    type: "DC FAST CHARGER · 30 KW",
    name: "ACS Energy",
    location: "VISISTA, Bengaluru",
    description:
      "30 kW DC charger installation with electrical infrastructure, panel integration and on-site cable routing.",
  },
  {
    number: "02",
    type: "ELECTRICAL INTEGRATION",
    name: "Shilpita Tech Park",
    location: "Electrical infrastructure",
    description:
      "EB-DG meter installation and electrical integration works for on-site charger deployment.",
  },
  {
    number: "03",
    type: "INSTALLATION & COMMISSIONING",
    name: "ThunderPlus Projects",
    location: "Multi-site execution",
    description:
      "EV charger installation and commissioning, including electrical cabling and panel works across sites.",
  },
  {
    number: "04",
    type: "SURVEY & PLANNING",
    name: "Godrej Nurture Society",
    location: "Residential infrastructure",
    description:
      "Site survey and charging infrastructure planning for a residential society rollout.",
  },
];

/* =========================
   INDUSTRIES DATA
========================= */

const industries = [
  { icon: Home, name: "Residential Apartments", id: "01" },
  { icon: Building2, name: "Commercial Buildings", id: "02" },
  { icon: BriefcaseBusiness, name: "Corporate Offices", id: "03" },
  { icon: Truck, name: "EV Fleet Operators", id: "04" },
  { icon: PlugZap, name: "Charging Point Operators", id: "05" },
  { icon: Factory, name: "Builders & Developers", id: "06" },
];

/* =========================
   WHY CHARZBOX DATA
========================= */

const reasons = [
  "Experienced project execution team",
  "End-to-end EV infrastructure support",
  "Commercial & residential expertise",
  "Strong vendor & contractor network",
  "Safety & quality focused execution",
  "Timely delivery & professional coordination",
  "Customised EV charging solutions",
];

/* =========================
   HOME PAGE
========================= */

export default function HomePage() {
  return (
    <main className="overflow-hidden bg-white text-[#101B2B]">

      {/* =========================================
          HERO SECTION
      ========================================= */}

      <section className="relative min-h-[760px] overflow-hidden bg-[#061A38] pt-[86px] text-white lg:min-h-[850px]">

        {/* HERO BACKGROUND IMAGE */}

        <motion.div
          initial={{ scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{
            duration: 2,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1593941707882-a5bba14938c7?q=85&w=2200&auto=format&fit=crop')",
          }}
        />

        {/* DARK OVERLAY */}

        <div className="absolute inset-0 bg-gradient-to-r from-[#061A38]/95 via-[#061A38]/80 to-[#061A38]/35" />

        <div className="absolute inset-0 bg-gradient-to-t from-[#061A38]/80 via-transparent to-[#061A38]/20" />

        {/* ANIMATED GREEN GLOW */}

        <motion.div
          animate={glowAnimation}
          className="absolute right-[8%] top-[15%] h-[400px] w-[400px] rounded-full bg-[#32D400] blur-[140px]"
        />

        {/* ANIMATED RINGS */}

        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            duration: 45,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute right-[8%] top-[18%] hidden h-[470px] w-[470px] rounded-full border border-white/10 lg:block"
        >
          <div className="absolute -top-1 left-1/2 h-2 w-2 rounded-full bg-[#32D400] shadow-[0_0_20px_#32D400]" />
        </motion.div>

        <motion.div
          animate={{ rotate: -360 }}
          transition={{
            duration: 60,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute right-[13%] top-[23%] hidden h-[360px] w-[360px] rounded-full border border-[#32D400]/15 lg:block"
        />

        {/* FLOATING LIGHTNING VISUAL */}

        <motion.div
          animate={floatAnimation}
          className="absolute right-[15%] top-[27%] z-10 hidden lg:block"
        >
          <div className="relative flex h-[260px] w-[260px] items-center justify-center rounded-full border border-[#32D400]/20 bg-[#32D400]/5 backdrop-blur-sm">

            <motion.div
              animate={glowAnimation}
              className="absolute inset-8 rounded-full bg-[#32D400]/20 blur-3xl"
            />

            <Zap
              size={100}
              strokeWidth={1.3}
              className="relative z-10 text-[#32D400] drop-shadow-[0_0_30px_rgba(50,212,0,0.6)]"
            />
          </div>
        </motion.div>

        {/* HERO CONTENT */}

        <div className="relative z-20 mx-auto flex min-h-[678px] max-w-[1440px] items-center px-6 py-20 sm:px-10 lg:px-16">

          <div className="max-w-[850px]">

            {/* EYEBROW */}

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mb-8 flex items-center gap-3"
            >
              <motion.span
                initial={{ width: 0 }}
                animate={{ width: 40 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="h-[2px] bg-[#32D400]"
              />

              <span className="text-[10px] font-bold uppercase tracking-[3px] text-[#A5E88C] sm:text-xs">
                VBEZT Infra & Solutions
              </span>

              <motion.div
                animate={{
                  rotate: [0, 20, -20, 0],
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                }}
              >
                <Sparkles size={15} className="text-[#32D400]" />
              </motion.div>
            </motion.div>

            {/* MAIN HEADING */}

            <motion.h1
              initial={{ opacity: 0, y: 70, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{
                duration: 1.1,
                delay: 0.3,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="max-w-[850px] text-[clamp(3.3rem,8vw,7.2rem)] font-bold uppercase leading-[0.94] tracking-[-0.065em]"
            >
              Powering
              <br />

              What&apos;s

              <motion.span
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.8,
                  delay: 0.7,
                }}
                className="relative ml-3 inline-block text-[#32D400]"
              >
                Next.

                <motion.span
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{
                    duration: 1,
                    delay: 1.1,
                  }}
                  className="absolute -bottom-2 left-0 h-[3px] bg-[#32D400]"
                />
              </motion.span>
            </motion.h1>

            {/* DESCRIPTION */}

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.8,
              }}
              className="mt-8 max-w-[590px] text-base leading-8 text-white/75 sm:text-lg"
            >
              Reliable EV charging infrastructure and electrical
              engineering solutions for the future of mobility.
            </motion.p>

            {/* CTA BUTTONS */}

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 1,
              }}
              className="mt-10 flex flex-col gap-4 sm:flex-row"
            >

              {/* PRIMARY BUTTON */}

              <Link
                href="/services"
                className="group inline-flex items-center justify-center gap-4 rounded-full bg-[#32D400] px-7 py-4 text-sm font-bold uppercase tracking-wide text-[#061A38] transition-all duration-500 hover:bg-white hover:shadow-[0_0_35px_rgba(50,212,0,0.25)]"
              >
                Explore Our Services

                <motion.span
                  whileHover={{ rotate: 45 }}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-[#061A38]/10 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                >
                  <ArrowUpRight size={17} />
                </motion.span>
              </Link>

              {/* SECONDARY BUTTON */}

              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-3 rounded-full border border-white/30 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:border-[#32D400] hover:bg-white/10"
              >
                Discuss a Project

                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-2"
                />
              </Link>
            </motion.div>

            {/* EXPERTISE STRIP */}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 1,
                delay: 1.3,
              }}
              className="mt-20 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/20 pt-6 text-[10px] font-semibold uppercase tracking-[2px] text-white/60 sm:text-xs"
            >
              <span>EV Charging</span>

              <motion.span
                animate={{ scale: [1, 1.8, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="h-1 w-1 rounded-full bg-[#32D400]"
              />

              <span>Electrical Infrastructure</span>

              <motion.span
                animate={{ scale: [1, 1.8, 1] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: 0.5,
                }}
                className="h-1 w-1 rounded-full bg-[#32D400]"
              />

              <span>EPC Execution</span>
            </motion.div>
          </div>
        </div>

        {/* LOCATION */}

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="absolute bottom-10 right-8 z-20 hidden text-right sm:block lg:right-16"
        >
          <p className="text-[9px] font-bold uppercase tracking-[2px] text-[#32D400]">
            Headquarters
          </p>

          <p className="mt-2 text-lg font-bold text-white">
            Bengaluru
          </p>

          <p className="mt-1 text-xs text-white/50">
            Karnataka, India
          </p>
        </motion.div>

        {/* SCROLL INDICATOR */}

        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{
            duration: 1.8,
            repeat: Infinity,
          }}
          className="absolute bottom-10 left-8 z-20 hidden items-center gap-3 text-[9px] font-bold uppercase tracking-[2px] text-white/50 lg:flex"
        >
          <div className="h-8 w-[1px] bg-[#32D400]" />
          Scroll to explore
        </motion.div>
      </section>

      {/* =========================================
          INTRODUCTION SECTION
      ========================================= */}

      <section className="px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
        <div className="mx-auto grid max-w-[1300px] gap-14 lg:grid-cols-[1fr_1.15fr] lg:items-end">

          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <p className="mb-6 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[3px] text-[#064DAA]">
              <span className="h-[2px] w-8 bg-[#32D400]" />
              Built for the Next Era
            </p>

            <h2 className="max-w-[570px] text-4xl font-bold uppercase leading-[1.08] tracking-[-2px] sm:text-5xl lg:text-6xl">
              End-to-End EV Charging
              <span className="text-[#064DAA]">
                {" "}Infrastructure.
              </span>
            </h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="grid gap-9 sm:grid-cols-2"
          >
            <motion.div variants={fadeUp}>
              <p className="mb-4 text-[10px] font-bold uppercase tracking-[2px] text-[#064DAA]">
                Who We Are
              </p>

              <p className="text-[15px] leading-8 text-[#687587]">
                VBEZT Infra & Solutions, operating under the brand
                CharzBox, is a Bengaluru-based EV charging and
                infrastructure solutions company.
              </p>
            </motion.div>

            <motion.div variants={fadeUp}>
              <p className="mb-4 text-[10px] font-bold uppercase tracking-[2px] text-[#064DAA]">
                What We Do
              </p>

              <p className="text-[15px] leading-8 text-[#687587]">
                We specialise in EV charger installation, electrical
                infrastructure, EPC execution and commissioning for
                residential, commercial and enterprise projects.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* =========================================
          SERVICES SECTION
      ========================================= */}

      <section className="bg-[#F3F7FC] px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
        <div className="mx-auto max-w-[1300px]">

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end"
          >
            <div>
              <p className="mb-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[3px] text-[#064DAA]">
                <span className="h-[2px] w-8 bg-[#32D400]" />
                Our Capabilities
              </p>

              <h2 className="text-4xl font-bold uppercase tracking-[-2px] sm:text-5xl lg:text-6xl">
                What We Build.
              </h2>

              <p className="mt-4 text-sm text-[#687587] sm:text-base">
                Three integrated practice areas — one delivery team.
              </p>
            </div>

            <Link
              href="/services"
              className="group inline-flex items-center gap-3 text-sm font-bold text-[#064DAA]"
            >
              View All Services

              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid gap-5 lg:grid-cols-3"
          >
            {services.map((service) => {
              const Icon = service.icon;

              const accent =
                service.color === "blue" ? BLUE : GREEN;

              return (
                <motion.div
                  key={service.number}
                  variants={fadeUp}
                  whileHover={{
                    y: -12,
                    scale: 1.015,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 250,
                    damping: 20,
                  }}
                  className="group relative flex flex-col overflow-hidden border border-[#E0E8F2] bg-white p-7 shadow-sm transition-shadow duration-500 hover:shadow-[0_25px_55px_rgba(6,77,170,0.10)] sm:p-9"
                >

                  {/* ANIMATED TOP BORDER */}

                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    style={{ backgroundColor: accent }}
                    className="absolute left-0 top-0 h-[3px] w-full origin-left"
                  />

                  {/* HOVER LIGHT */}

                  <motion.div
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "100%" }}
                    transition={{ duration: 0.7 }}
                    className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-[#32D400]/10 to-transparent"
                  />

                  <div className="relative z-10 flex items-start justify-between">

                    <motion.div
                      whileHover={{
                        rotate: 8,
                        scale: 1.12,
                      }}
                      style={{
                        backgroundColor:
                          service.color === "blue"
                            ? "#EAF1FC"
                            : "#EDFAE7",
                        color: accent,
                      }}
                      className="flex h-14 w-14 items-center justify-center rounded-xl transition-colors duration-300"
                    >
                      <Icon size={25} strokeWidth={1.7} />
                    </motion.div>

                    <span className="text-[11px] font-bold tracking-[2px] text-[#A7B4C4]">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="relative z-10 mt-9 text-[25px] font-bold uppercase leading-tight tracking-[-1px]">
                    {service.title}
                  </h3>

                  <p className="relative z-10 mt-4 min-h-[75px] text-sm leading-7 text-[#687587]">
                    {service.description}
                  </p>

                  <div className="my-7 h-px bg-[#E5EBF3]" />

                  <ul className="relative z-10 space-y-4">
                    {service.items.map((item) => (
                      <motion.li
                        key={item}
                        whileHover={{ x: 5 }}
                        className="flex items-center gap-3 text-[13px] text-[#536175]"
                      >
                        <Check
                          size={15}
                          style={{ color: accent }}
                          className="shrink-0"
                        />

                        {item}
                      </motion.li>
                    ))}
                  </ul>

                  <Link
                    href={service.href}
                    className="group/link relative z-10 mt-10 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[1.5px] text-[#064DAA]"
                  >
                    Explore Service

                    <ArrowUpRight
                      size={16}
                      className="transition-transform duration-300 group-hover/link:translate-x-1 group-hover/link:-translate-y-1"
                    />
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* =========================================
          WHY CHARZBOX
      ========================================= */}

      <section className="bg-[#061A38] px-6 py-24 text-white sm:px-10 lg:px-16 lg:py-32">
        <div className="mx-auto max-w-[1300px]">
          <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr]">

            <motion.div
              variants={fadeLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <p className="mb-6 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[3px] text-[#9BEA81]">
                <span className="h-[2px] w-8 bg-[#32D400]" />
                The CharzBox Approach
              </p>

              <h2 className="max-w-[550px] text-4xl font-bold uppercase leading-[1.08] tracking-[-2px] sm:text-5xl lg:text-6xl">
                Seven Reasons Clients Partner With Us.
              </h2>

              <p className="mt-7 max-w-[440px] text-sm leading-8 text-white/55">
                Every project needs dependable execution. Our approach
                brings together technical coordination, safety-focused
                practices and infrastructure expertise.
              </p>

              <Link
                href="/about"
                className="group mt-9 inline-flex items-center gap-3 rounded-full border border-white/25 px-6 py-3.5 text-xs font-bold uppercase tracking-wide text-white transition-all hover:border-[#32D400] hover:bg-white/5"
              >
                Discover CharzBox

                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="grid gap-px bg-white/10 sm:grid-cols-2"
            >
              {reasons.map((item, index) => (
                <motion.div
                  key={item}
                  variants={fadeUp}
                  whileHover={{
                    backgroundColor: "#12315D",
                    y: -4,
                  }}
                  className={`group min-h-[145px] bg-[#0B2447] p-7 transition-colors duration-300 ${
                    index === 6 ? "sm:col-span-2" : ""
                  }`}
                >
                  <motion.span
                    whileHover={{ scale: 1.2 }}
                    className="inline-block text-[10px] font-bold tracking-[2px] text-[#32D400]"
                  >
                    0{index + 1}
                  </motion.span>

                  <h3 className="mt-5 max-w-[260px] text-[16px] font-semibold leading-7 text-white/90">
                    {item}
                  </h3>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* =========================================
          PROJECTS SECTION
      ========================================= */}

      <section className="px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
        <div className="mx-auto max-w-[1300px]">

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end"
          >
            <div>
              <p className="mb-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[3px] text-[#064DAA]">
                <span className="h-[2px] w-8 bg-[#32D400]" />
                Recent Project Executions
              </p>

              <h2 className="text-4xl font-bold uppercase tracking-[-2px] sm:text-5xl lg:text-6xl">
                Work That Moves Us.
              </h2>

              <p className="mt-4 text-sm text-[#687587] sm:text-base">
                A selection of charger installation and electrical execution projects.
              </p>
            </div>

            <Link
              href="/projects"
              className="group inline-flex items-center gap-3 text-sm font-bold text-[#064DAA]"
            >
              Explore Projects

              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid gap-4 md:grid-cols-2"
          >
            {projects.map((project, index) => (
              <motion.div
                key={project.number}
                variants={fadeUp}
                whileHover={{
                  y: -8,
                  scale: 1.01,
                }}
                transition={{
                  type: "spring",
                  stiffness: 250,
                  damping: 20,
                }}
                className="group relative overflow-hidden border border-[#E2E9F2] bg-white p-7 transition-shadow duration-500 hover:shadow-[0_20px_45px_rgba(6,77,170,0.08)] sm:p-10"
              >
                {/* ANIMATED LEFT LINE */}

                <motion.div
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.8,
                    delay: index * 0.1,
                  }}
                  className={`absolute left-0 top-0 h-full w-[3px] origin-top ${
                    index % 2 === 0
                      ? "bg-[#32D400]"
                      : "bg-[#064DAA]"
                  }`}
                />

                {/* CARD CONTENT */}

                <div className="flex items-center justify-between gap-4">
                  <span className="text-[9px] font-bold uppercase tracking-[2px] text-[#064DAA]">
                    {project.type}
                  </span>

                  <span className="text-[11px] font-bold text-[#B1BED0]">
                    {project.number}
                  </span>
                </div>

                <h3 className="mt-8 text-2xl font-bold uppercase tracking-[-1px] transition-colors duration-300 group-hover:text-[#064DAA] sm:text-[28px]">
                  {project.name}
                </h3>

                <p className="mt-2 text-xs font-semibold text-[#8996A8]">
                  {project.location}
                </p>

                <p className="mt-7 max-w-[470px] text-sm leading-7 text-[#687587]">
                  {project.description}
                </p>

                <div className="mt-8 flex items-center justify-between border-t border-[#E8EDF4] pt-5">
                  <span className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#8996A8]">
                    Project Execution
                  </span>

                  <motion.div
                    whileHover={{
                      rotate: 45,
                      scale: 1.2,
                    }}
                  >
                    <MoveUpRight
                      size={18}
                      className="text-[#064DAA]"
                    />
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* =========================================
          SAFETY SECTION
      ========================================= */}

      <section className="bg-[#F3F7FC]">
        <div className="grid lg:grid-cols-2">

          {/* IMAGE */}

          <motion.div
            initial={{ opacity: 0, scale: 1.08 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
            className="relative min-h-[400px] overflow-hidden bg-cover bg-center lg:min-h-[650px]"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=85&w=1400&auto=format&fit=crop')",
            }}
          >
            <div className="absolute inset-0 bg-[#061A38]/25" />

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="absolute bottom-8 left-8 sm:bottom-12 sm:left-12"
            >
              <span className="border-l-4 border-[#32D400] bg-white px-5 py-3 text-xs font-bold uppercase tracking-wide text-[#064DAA]">
                Engineering With Responsibility
              </span>
            </motion.div>
          </motion.div>

          {/* CONTENT */}

          <div className="flex flex-col justify-center px-7 py-20 sm:px-12 lg:px-16 xl:px-24">
            <motion.div
              variants={fadeRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <p className="mb-6 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[3px] text-[#064DAA]">
                <span className="h-[2px] w-8 bg-[#32D400]" />
                Safety, Quality & Compliance
              </p>

              <h2 className="max-w-[570px] text-4xl font-bold uppercase leading-[1.08] tracking-[-2px] sm:text-5xl">
                Safety Is a
                <span className="text-[#064DAA]">
                  {" "}Specification,
                </span>
                Not an Afterthought.
              </h2>

              <p className="mt-7 max-w-[550px] text-sm leading-8 text-[#687587]">
                Our projects follow standard electrical safety practices,
                quality workmanship standards and site compliance
                requirements — supporting safe and reliable charging
                infrastructure.
              </p>

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="mt-10 grid gap-4 sm:grid-cols-2"
              >
                {[
                  {
                    icon: ShieldCheck,
                    title: "Electrical Safety",
                    text: "Earthing, protection and load-safe installation practices.",
                  },
                  {
                    icon: ClipboardCheck,
                    title: "Quality Workmanship",
                    text: "Standards-led termination, panel work and finishing.",
                  },
                  {
                    icon: Settings2,
                    title: "Site Compliance",
                    text: "Testing, documentation and handover coordination.",
                  },
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <motion.div
                      key={item.title}
                      variants={fadeUp}
                      whileHover={{
                        y: -6,
                        borderColor: GREEN,
                      }}
                      className="border border-[#DDE6F2] bg-white p-5 transition-shadow duration-300 hover:shadow-lg"
                    >
                      <motion.div
                        whileHover={{ rotate: 10, scale: 1.1 }}
                      >
                        <Icon
                          size={22}
                          className="text-[#064DAA]"
                        />
                      </motion.div>

                      <h3 className="mt-5 text-sm font-bold uppercase tracking-wide">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-xs leading-6 text-[#7A8799]">
                        {item.text}
                      </p>
                    </motion.div>
                  );
                })}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =========================================
          INDUSTRIES SECTION
      ========================================= */}

      <section className="px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
        <div className="mx-auto max-w-[1300px]">

          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-14"
          >
            <p className="mb-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[3px] text-[#064DAA]">
              <span className="h-[2px] w-8 bg-[#32D400]" />
              Industries We Serve
            </p>

            <h2 className="text-4xl font-bold uppercase tracking-[-2px] sm:text-5xl lg:text-6xl">
              Built Across Every Site Type.
            </h2>

            <p className="mt-4 max-w-[570px] text-sm leading-7 text-[#687587]">
              Charging infrastructure for the different environments
              shaping India&apos;s mobility transition.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
          >
            {industries.map((industry) => {
              const Icon = industry.icon;

              return (
                <motion.div
                  key={industry.id}
                  variants={fadeUp}
                  whileHover={{
                    y: -8,
                    scale: 1.02,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 250,
                    damping: 20,
                  }}
                  className="group flex min-h-[175px] flex-col justify-between border border-[#E1E9F3] bg-[#F3F7FC] p-7 transition-all duration-300 hover:border-[#32D400] hover:bg-white hover:shadow-[0_15px_35px_rgba(6,77,170,0.08)]"
                >
                  <div className="flex items-center justify-between">
                    <motion.div
                      whileHover={{
                        rotate: 10,
                        scale: 1.15,
                      }}
                    >
                      <Icon
                        size={25}
                        strokeWidth={1.7}
                        className="text-[#064DAA] transition-colors duration-300 group-hover:text-[#32D400]"
                      />
                    </motion.div>

                    <span className="text-[10px] font-bold tracking-[2px] text-[#A6B3C4]">
                      {industry.id}
                    </span>
                  </div>

                  <h3 className="max-w-[250px] text-xl font-bold uppercase tracking-[-0.6px]">
                    {industry.name}
                  </h3>
                </motion.div>
              );
            })}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="mt-8 flex justify-end"
          >
            <Link
              href="/industries"
              className="group inline-flex items-center gap-3 text-sm font-bold text-[#064DAA]"
            >
              View Industries

              <ArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* =========================================
          REGISTRATIONS SECTION
      ========================================= */}

      <section className="border-y border-[#E2E9F2] bg-[#F3F7FC] px-6 py-12 sm:px-10 lg:px-16">
        <div className="mx-auto grid max-w-[1300px] gap-8 md:grid-cols-[1fr_1.3fr] md:items-center">

          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <p className="text-[10px] font-bold uppercase tracking-[2.5px] text-[#064DAA]">
              Registrations & Business Readiness
            </p>

            <h2 className="mt-4 text-3xl font-bold uppercase tracking-[-1.5px]">
              A Business Built to Do Business.
            </h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid gap-4 sm:grid-cols-3"
          >
            {[
              "GST Registered",
              "MSME Registered",
              "Current Account",
            ].map((item) => (
              <motion.div
                key={item}
                variants={fadeUp}
                whileHover={{
                  y: -5,
                  scale: 1.03,
                }}
                className="flex items-center gap-3 border border-[#DDE6F2] bg-white p-4"
              >
                <motion.div
                  animate={{
                    scale: [1, 1.15, 1],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                  }}
                >
                  <Check
                    size={17}
                    className="shrink-0 text-[#32D400]"
                  />
                </motion.div>

                <span className="text-xs font-bold text-[#064DAA]">
                  {item}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* =========================================
          FINAL CTA SECTION
      ========================================= */}

      <section className="relative overflow-hidden bg-[#061A38] px-6 py-24 text-white sm:px-10 lg:px-16 lg:py-32">

        {/* ANIMATED CIRCLES */}

        <motion.div
          animate={{
            scale: [1, 1.12, 1],
            rotate: [0, 10, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-24 -top-32 h-[450px] w-[450px] rounded-full border border-[#32D400]/15"
        />

        <motion.div
          animate={{
            rotate: -360,
          }}
          transition={{
            duration: 50,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute -right-8 -top-16 h-[320px] w-[320px] rounded-full border border-white/[0.06]"
        />

        {/* GREEN GLOW */}

        <motion.div
          animate={glowAnimation}
          className="absolute bottom-0 left-[20%] h-[200px] w-[300px] rounded-full bg-[#32D400]/10 blur-[100px]"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative z-10 mx-auto flex max-w-[1300px] flex-col justify-between gap-12 lg:flex-row lg:items-end"
        >
          <div className="max-w-[750px]">

            <motion.p
              variants={fadeUp}
              className="mb-6 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[3px] text-[#9BEA81]"
            >
              <span className="h-[2px] w-8 bg-[#32D400]" />
              Let&apos;s Build Together
            </motion.p>

            <motion.h2
              variants={fadeUp}
              className="text-4xl font-bold uppercase leading-[1.08] tracking-[-2px] sm:text-6xl lg:text-7xl"
            >
              Have an Infrastructure Project in Mind?
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mt-7 max-w-[520px] text-sm leading-8 text-white/55"
            >
              Tell us about your EV charging or electrical infrastructure
              requirements. Let&apos;s discuss how CharzBox can support
              your project.
            </motion.p>
          </div>

          <motion.div variants={fadeUp}>
            <Link
              href="/contact"
              className="group inline-flex shrink-0 items-center justify-between gap-10 rounded-full bg-[#32D400] py-4 pl-7 pr-4 text-sm font-bold uppercase tracking-wide text-[#061A38] transition-all duration-500 hover:bg-white hover:shadow-[0_0_35px_rgba(50,212,0,0.2)]"
            >
              Start a Conversation

              <motion.span
                whileHover={{
                  rotate: 45,
                  scale: 1.1,
                }}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#061A38] text-white transition-transform duration-300 group-hover:translate-x-1"
              >
                <ArrowUpRight size={18} />
              </motion.span>
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </main>
  );
}
