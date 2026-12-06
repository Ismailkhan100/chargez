
"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  Building2,
  House,
  BriefcaseBusiness,
  Truck,
  Factory,
  Network,
  ParkingSquare,
  MapPin,
  Zap,
  Check,
  Cable,
  PlugZap,
  BatteryCharging,
  MoveUpRight,
} from "lucide-react";

const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 35,
    filter: "blur(5px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const stagger: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.15,
    },
  },
};

const industries = [
  {
    number: "01",
    title: "Residential Communities",
    subtitle: "Infrastructure for modern living",
    description:
      "EV charging infrastructure solutions for apartments, gated communities and residential societies looking to support electric vehicle adoption.",
    services: [
      "EV charger installation",
      "Parking-area charging infrastructure",
      "Electrical feasibility assessment",
      "Cable routing and panel integration",
    ],
    icon: House,
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=85&w=1200&auto=format&fit=crop",
  },
  {
    number: "02",
    title: "Commercial Buildings",
    subtitle: "Infrastructure for business environments",
    description:
      "Electrical and EV charging infrastructure support for commercial properties, retail spaces and multi-use developments.",
    services: [
      "Commercial EV charging setup",
      "Electrical infrastructure works",
      "Site survey and planning",
      "Installation and commissioning",
    ],
    icon: Building2,
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=85&w=1200&auto=format&fit=crop",
  },
  {
    number: "03",
    title: "Corporate Offices",
    subtitle: "Workplace-ready charging solutions",
    description:
      "Infrastructure support for corporate workplaces seeking to accommodate EV charging facilities for employees, visitors and company vehicles.",
    services: [
      "Workplace charging infrastructure",
      "Electrical installation support",
      "Load and site assessment",
      "Project coordination",
    ],
    icon: BriefcaseBusiness,
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=85&w=1200&auto=format&fit=crop",
  },
  {
    number: "04",
    title: "EV Fleet Operators",
    subtitle: "Supporting electric fleet operations",
    description:
      "Charging infrastructure and electrical project support for fleet operators working towards electric mobility.",
    services: [
      "Fleet charging infrastructure",
      "AC and DC charger installation",
      "Electrical panel integration",
      "Commissioning support",
    ],
    icon: Truck,
    image:
      "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?q=85&w=1200&auto=format&fit=crop",
  },
  {
    number: "05",
    title: "Charging Point Operators",
    subtitle: "Infrastructure for charging networks",
    description:
      "Installation and technical execution support for charging point operators developing and expanding EV charging locations.",
    services: [
      "Charger installation",
      "Site feasibility assessment",
      "Cabling and electrical works",
      "Multi-site project coordination",
    ],
    icon: Network,
    image:
      "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?q=85&w=1200&auto=format&fit=crop",
  },
  {
    number: "06",
    title: "Builders & Developers",
    subtitle: "Planning for future-ready properties",
    description:
      "Electrical and EV infrastructure planning support for real estate developers and construction projects incorporating modern mobility requirements.",
    services: [
      "Infrastructure planning",
      "Electrical integration",
      "EV charging readiness",
      "Site coordination",
    ],
    icon: Factory,
    image:
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=85&w=1200&auto=format&fit=crop",
  },
];

const environments = [
  {
    title: "Private Parking",
    description:
      "Charging infrastructure for dedicated parking spaces.",
    icon: ParkingSquare,
  },
  {
    title: "Shared Facilities",
    description:
      "Solutions for common-use residential and commercial spaces.",
    icon: Building2,
  },
  {
    title: "Fleet Locations",
    description:
      "Infrastructure support for operational vehicle facilities.",
    icon: Truck,
  },
];

export default function IndustriesPage() {
  return (
    <main className="overflow-hidden bg-[#F7FAFF] text-[#061A38]">

      {/* HERO SECTION */}
      <section className="relative min-h-[680px] overflow-hidden bg-[#061A38] text-white md:min-h-[760px]">

        {/* BACKGROUND IMAGE */}
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=85&w=2200&auto=format&fit=crop"
            alt="Modern commercial infrastructure"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-25"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#061A38] via-[#073F9C]/85 to-[#061A38]/45" />

          <div className="absolute inset-0 bg-gradient-to-t from-[#061A38] via-transparent to-[#061A38]/30" />
        </div>

        {/* ANIMATED GLOW */}
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.25, 0.5, 0.25],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-32 -top-32 h-[500px] w-[500px] rounded-full bg-[#32D400]/20 blur-[130px]"
        />

        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.15, 0.3, 0.15],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-0 left-0 h-[400px] w-[400px] rounded-full bg-blue-500/30 blur-[120px]"
        />

        <div className="relative mx-auto flex min-h-[680px] max-w-[1440px] flex-col justify-center px-6 pb-28 pt-36 md:min-h-[760px] md:px-14 lg:px-24">

          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="max-w-5xl"
          >
            {/* EYEBROW */}
            <motion.div
              variants={fadeUp}
              className="mb-8 flex items-center gap-3"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#32D400]/30 bg-[#32D400]/10">
                <Zap className="h-5 w-5 text-[#32D400]" />
              </div>

              <span className="text-[10px] font-bold uppercase tracking-[0.35em] text-[#32D400]">
                Industries We Serve
              </span>
            </motion.div>

            {/* HERO HEADING */}
            <motion.h1
              variants={fadeUp}
              className="text-5xl font-bold leading-[1.06] tracking-[-0.055em] sm:text-6xl md:text-7xl lg:text-[88px]"
            >
              Powering Every
              <br />

              <span className="bg-gradient-to-r from-[#32D400] via-[#65F52B] to-[#A4FF77] bg-clip-text text-transparent">
                Industry.
              </span>

              <br />

              Enabling Smarter
              <br />

              <span className="text-white/70">
                Mobility.
              </span>
            </motion.h1>

            {/* DESCRIPTION */}
            <motion.p
              variants={fadeUp}
              className="mt-8 max-w-2xl text-base leading-8 text-white/70 md:text-lg"
            >
              From residential communities to commercial developments
              and EV fleet facilities, CharzBox delivers intelligent
              EV charging and infrastructure solutions designed
              for a more connected and sustainable future.
            </motion.p>

            {/* BUTTONS */}
            <motion.div
              variants={fadeUp}
              className="mt-10 flex flex-wrap gap-4"
            >
              <Link
                href="#industries"
                className="group inline-flex items-center gap-3 rounded-full bg-[#32D400] px-7 py-4 text-sm font-bold text-[#061A38] transition-all duration-300 hover:scale-105 hover:bg-[#65F52B] hover:shadow-[0_0_35px_rgba(50,212,0,0.25)]"
              >
                Explore Industries

                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-full border border-white/25 px-7 py-4 text-sm font-medium text-white transition-all duration-300 hover:border-[#32D400]/50 hover:bg-[#32D400]/10"
              >
                Discuss Your Requirements

                <ArrowRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </motion.div>
          </motion.div>

          {/* HERO BOTTOM */}
          <div className="absolute bottom-8 left-6 right-6 flex items-center justify-between border-t border-white/15 pt-5 md:left-14 md:right-14 lg:left-24 lg:right-24">
            <span className="text-[10px] uppercase tracking-[0.25em] text-white/50">
              EV Charging & Infrastructure Solutions
            </span>

            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#32D400]">
              CHARZBOX
            </span>
          </div>
        </div>
      </section>

      {/* INTRO SECTION */}
      <section className="relative px-6 py-24 md:px-14 md:py-32 lg:px-24">

        <div className="mx-auto grid max-w-[1280px] gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-9 bg-[#32D400]" />

              <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#073F9C]">
                Built for Different Needs
              </span>
            </div>

            <h2 className="text-4xl font-bold leading-[1.15] tracking-[-0.045em] md:text-5xl lg:text-[58px]">
              Infrastructure
              <br />

              that fits
              <br />

              <span className="text-[#073F9C]">
                every environment.
              </span>
            </h2>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-col justify-center"
          >
            <p className="text-xl leading-9 text-[#243C60] md:text-2xl md:leading-10">
              Every property and business has different infrastructure
              requirements. The right solution begins with understanding
              the environment.
            </p>

            <p className="mt-6 text-base leading-8 text-[#6B7B91]">
              CharzBox works across residential, commercial and
              mobility-related environments, offering EV charging
              infrastructure, electrical works, site assessment and
              project coordination based on the specific scope and
              needs of each project.
            </p>

            <div className="mt-8 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#32D400]/10">
                <BatteryCharging className="h-5 w-5 text-[#32D400]" />
              </div>

              <span className="text-sm font-semibold text-[#073F9C]">
                Smart Infrastructure. Sustainable Mobility.
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* INDUSTRIES GRID */}
      <section
        id="industries"
        className="scroll-mt-24 bg-[#EDF3FC] px-6 py-24 md:px-14 md:py-32 lg:px-24"
      >
        <div className="mx-auto max-w-[1280px]">

          {/* SECTION HEADER */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-16 flex flex-col justify-between gap-7 lg:flex-row lg:items-end"
          >
            <div>
              <div className="mb-7 flex items-center gap-3">
                <span className="h-px w-9 bg-[#32D400]" />

                <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#073F9C]">
                  Our Sectors
                </span>
              </div>

              <h2 className="text-4xl font-bold leading-[1.15] tracking-[-0.045em] md:text-6xl">
                Who We
                <br />

                <span className="text-[#073F9C]">
                  Work With.
                </span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-[#6B7B91]">
              Infrastructure solutions shaped around the practical
              needs of different properties, businesses and
              mobility operators.
            </p>
          </motion.div>

          {/* INDUSTRY CARDS */}
          <div className="grid gap-6 md:grid-cols-2">
            {industries.map((industry, index) => {
              const Icon = industry.icon;

              return (
                <motion.article
                  key={industry.number}
                  initial={{
                    opacity: 0,
                    y: 45,
                    scale: 0.97,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                  }}
                  viewport={{
                    once: true,
                    amount: 0.15,
                  }}
                  transition={{
                    duration: 0.7,
                    delay: (index % 2) * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group grid overflow-hidden rounded-2xl border border-[#DCE6F5] bg-white shadow-sm transition-all duration-500 hover:-translate-y-1 hover:border-[#32D400]/50 hover:shadow-[0_20px_60px_rgba(7,63,156,0.08)] sm:grid-cols-[0.85fr_1.15fr]"
                >
                  {/* IMAGE */}
                  <div className="relative min-h-[280px] overflow-hidden">
                    <Image
                      src={industry.image}
                      alt={industry.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 40vw"
                      className="object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-[#061A38]/20 transition-all duration-700 group-hover:bg-[#061A38]/5" />

                    {/* ICON */}
                    <div className="absolute left-5 top-5 flex h-12 w-12 items-center justify-center rounded-xl border border-white/40 bg-white/90 text-[#073F9C] backdrop-blur-xl transition-all duration-500 group-hover:scale-110 group-hover:bg-[#32D400] group-hover:text-[#061A38]">
                      <Icon size={21} strokeWidth={1.7} />
                    </div>

                    {/* NUMBER */}
                    <span className="absolute bottom-5 left-5 rounded-full border border-white/30 bg-[#061A38]/60 px-4 py-2 text-xs font-bold tracking-[0.2em] text-white backdrop-blur-xl">
                      {industry.number}
                    </span>
                  </div>

                  {/* CONTENT */}
                  <div className="flex flex-col justify-center p-7 md:p-8">

                    <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#32A900]">
                      {industry.subtitle}
                    </span>

                    <h3 className="mt-3 text-2xl font-bold leading-tight tracking-[-0.035em] text-[#061A38]">
                      {industry.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-[#6B7B91]">
                      {industry.description}
                    </p>

                    {/* SERVICES */}
                    <div className="mt-6 border-t border-[#E2EAF5] pt-5">
                      <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#073F9C]">
                        Relevant Support
                      </span>

                      <div className="mt-4 space-y-3">
                        {industry.services.map((service) => (
                          <div
                            key={service}
                            className="flex items-start gap-2.5"
                          >
                            <div className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#32D400]/15">
                              <Check
                                size={10}
                                className="text-[#32A900]"
                                strokeWidth={3}
                              />
                            </div>

                            <span className="text-xs leading-5 text-[#536781]">
                              {service}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* CARD LINK */}
                    <Link
                      href="/contact"
                      className="group/link mt-7 inline-flex w-fit items-center gap-2 text-xs font-bold text-[#073F9C]"
                    >
                      Discuss Your Project

                      <ArrowUpRight
                        size={15}
                        className="transition-transform duration-300 group-hover/link:translate-x-1 group-hover/link:-translate-y-1"
                      />
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* APPLICATIONS SECTION */}
      <section className="px-6 py-24 md:px-14 md:py-32 lg:px-24">
        <div className="mx-auto grid max-w-[1280px] gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">

          {/* IMAGE */}
          <motion.div
            initial={{
              opacity: 0,
              x: -40,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="group relative min-h-[470px] overflow-hidden rounded-2xl"
          >
            <Image
              src="https://images.unsplash.com/photo-1593941707882-a5bba14938c7?q=85&w=1400&auto=format&fit=crop"
              alt="EV charging infrastructure"
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover transition-transform duration-1000 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#061A38]/85 via-[#061A38]/10 to-transparent" />

            <div className="absolute bottom-8 left-8 right-8 text-white">
              <div className="mb-4 flex items-center gap-3">
                <Zap className="h-5 w-5 text-[#32D400]" />

                <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#32D400]">
                  Built For Tomorrow
                </span>
              </div>

              <p className="max-w-sm text-3xl font-bold leading-tight md:text-4xl">
                Making Spaces Ready For Electric Mobility.
              </p>
            </div>
          </motion.div>

          {/* CONTENT */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div
              variants={fadeUp}
              className="mb-7 flex items-center gap-3"
            >
              <span className="h-px w-9 bg-[#32D400]" />

              <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#073F9C]">
                Project Environments
              </span>
            </motion.div>

            <motion.h2
              variants={fadeUp}
              className="text-4xl font-bold leading-[1.15] tracking-[-0.045em] md:text-5xl"
            >
              Different Spaces.
              <br />

              <span className="text-[#073F9C]">
                One Connected Approach.
              </span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mt-6 text-sm leading-8 text-[#6B7B91]"
            >
              Whether it is a dedicated parking space, a shared
              facility or a fleet location, we consider the site's
              practical and electrical requirements before planning
              the solution.
            </motion.p>

            {/* ENVIRONMENT LIST */}
            <div className="mt-10 border-t border-[#DCE6F5]">
              {environments.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    variants={fadeUp}
                    key={item.title}
                    className="group flex items-center gap-5 border-b border-[#DCE6F5] py-6"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#DCE6F5] bg-[#EDF3FC] text-[#073F9C] transition-all duration-500 group-hover:border-[#32D400]/40 group-hover:bg-[#32D400]/10 group-hover:text-[#32A900]">
                      <Icon size={20} strokeWidth={1.6} />
                    </div>

                    <div>
                      <h3 className="text-base font-bold text-[#061A38]">
                        {item.title}
                      </h3>

                      <p className="mt-1 text-sm leading-6 text-[#6B7B91]">
                        {item.description}
                      </p>
                    </div>

                    <span className="ml-auto text-xs font-bold text-[#32A900]">
                      0{index + 1}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CHARZBOX APPROACH */}
      <section className="relative overflow-hidden bg-[#061A38] px-6 py-24 text-white md:px-14 md:py-32 lg:px-24">

        {/* BACKGROUND GLOW */}
        <motion.div
          animate={{
            x: [0, 40, 0],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="pointer-events-none absolute -right-20 -top-32 h-[500px] w-[500px] rounded-full bg-[#32D400]/15 blur-[130px]"
        />

        <div className="relative mx-auto max-w-[1280px]">

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="max-w-3xl"
          >
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-9 bg-[#32D400]" />

              <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#32D400]">
                The CharzBox Approach
              </span>
            </div>

            <h2 className="text-4xl font-bold leading-[1.15] tracking-[-0.045em] md:text-6xl">
              The Right Support
              <br />

              <span className="text-[#32D400]">
                For Every Environment.
              </span>
            </h2>

            <p className="mt-7 max-w-2xl text-base leading-8 text-white/60">
              Our approach combines technical understanding,
              coordinated execution and attention to site-specific
              requirements.
            </p>
          </motion.div>

          {/* PROCESS CARDS */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.2,
            }}
            className="mt-16 grid gap-5 md:grid-cols-3"
          >
            {[
              {
                number: "01",
                title: "Understand The Site",
                description:
                  "We begin by understanding the property, electrical conditions and project objectives.",
                icon: MapPin,
              },
              {
                number: "02",
                title: "Plan The Solution",
                description:
                  "We consider the installation requirements and coordinate the appropriate scope of work.",
                icon: Cable,
              },
              {
                number: "03",
                title: "Support Execution",
                description:
                  "We support installation, technical coordination and commissioning based on project scope.",
                icon: PlugZap,
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <motion.div
                  variants={fadeUp}
                  key={item.number}
                  className="group rounded-2xl border border-white/10 bg-white/[0.035] p-8 transition-all duration-500 hover:-translate-y-2 hover:border-[#32D400]/30 hover:bg-white/[0.06] md:p-9"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold tracking-[0.2em] text-[#32D400]">
                      {item.number}
                    </span>

                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#32D400]/20 bg-[#32D400]/10 transition-all duration-500 group-hover:rotate-6 group-hover:bg-[#32D400]">
                      <Icon
                        size={21}
                        className="text-[#32D400] transition-colors group-hover:text-[#061A38]"
                        strokeWidth={1.6}
                      />
                    </div>
                  </div>

                  <h3 className="mt-14 text-2xl font-bold">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-white/55">
                    {item.description}
                  </p>

                  <div className="mt-7 h-[2px] w-10 bg-[#32D400] transition-all duration-500 group-hover:w-20" />
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="relative overflow-hidden bg-[#EDF3FC] px-6 py-24 md:px-14 md:py-32 lg:px-24">

        <motion.div
          animate={{
            rotate: [0, 360],
          }}
          transition={{
            duration: 45,
            repeat: Infinity,
            ease: "linear",
          }}
          className="pointer-events-none absolute -right-24 -top-32 h-[450px] w-[450px] rounded-full border border-[#073F9C]/10"
        />

        <div className="pointer-events-none absolute -right-20 bottom-0 h-[350px] w-[350px] rounded-full bg-[#32D400]/10 blur-[100px]" />

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative mx-auto flex max-w-[1280px] flex-col justify-between gap-10 lg:flex-row lg:items-end"
        >
          <div>
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-9 bg-[#32D400]" />

              <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#073F9C]">
                Have A Requirement?
              </span>
            </div>

            <h2 className="text-4xl font-bold leading-[1.15] tracking-[-0.045em] md:text-6xl">
              Your Industry.
              <br />

              <span className="text-[#073F9C]">
                Our Infrastructure Expertise.
              </span>
            </h2>

            <p className="mt-7 max-w-xl text-base leading-8 text-[#6B7B91]">
              Tell us about your property, business or EV charging
              infrastructure requirements. Let's explore the right
              approach for your next project.
            </p>
          </div>

          <Link
            href="/contact"
            className="group inline-flex shrink-0 items-center gap-5 rounded-full bg-[#073F9C] px-8 py-5 text-sm font-bold text-white transition-all duration-300 hover:scale-105 hover:bg-[#061A38] hover:shadow-[0_15px_40px_rgba(7,63,156,0.2)]"
          >
            Talk To CharzBox

            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#32D400] text-[#061A38] transition-all duration-500 group-hover:rotate-45 group-hover:scale-110">
              <ArrowUpRight size={19} />
            </span>
          </Link>
        </motion.div>
      </section>
    </main>
  );
}
