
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
  MoveUpRight,
  Cable,
  PlugZap,
} from "lucide-react";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const stagger: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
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
      "https://images.unsplash.com/photo-1592833159117-adf7b8e7a4c5?q=85&w=1200&auto=format&fit=crop",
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
    description: "Charging infrastructure for dedicated parking spaces.",
    icon: ParkingSquare,
  },
  {
    title: "Shared Facilities",
    description: "Solutions for common-use residential and commercial spaces.",
    icon: Building2,
  },
  {
    title: "Fleet Locations",
    description: "Infrastructure support for operational vehicle facilities.",
    icon: Truck,
  },
];

export default function IndustriesPage() {
  return (
    <main className="overflow-hidden bg-[#F5F4EE] text-[#202820]">

      {/* HERO */}
      <section className="relative min-h-[650px] overflow-hidden bg-[#17251E] text-white md:min-h-[730px]">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=85&w=2200&auto=format&fit=crop"
            alt="Modern commercial infrastructure"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#101A15] via-[#17251E]/90 to-[#17251E]/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#17251E] via-transparent to-black/10" />
        </div>

        <div className="relative mx-auto flex min-h-[650px] max-w-[1440px] flex-col justify-center px-6 pb-24 pt-36 md:min-h-[730px] md:px-14 lg:px-24">
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="max-w-5xl"
          >
            <motion.div variants={fadeUp} className="mb-8 flex items-center gap-3">
              <span className="h-px w-12 bg-[#A9C9A9]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.32em] text-[#A9C9A9]">
                Industries we serve
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="text-5xl font-medium leading-[1.08] tracking-[-0.055em] sm:text-6xl md:text-7xl lg:text-[90px]"
            >
              Different spaces.
              <br />
              Shared vision.
              <br />
              <span className="text-[#A9C9A9]">Smarter mobility.</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-8 max-w-2xl text-base leading-8 text-white/70 md:text-lg"
            >
              From residential communities to commercial developments and
              EV fleet facilities, we support infrastructure requirements
              across diverse environments.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-10 flex flex-wrap gap-4">
              <Link
                href="#industries"
                className="group inline-flex items-center gap-3 rounded-full bg-[#B4CDB0] px-7 py-4 text-sm font-semibold text-[#17251E] transition-all duration-300 hover:bg-white"
              >
                Explore industries
                <ArrowUpRight size={17} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-3 rounded-full border border-white/30 px-7 py-4 text-sm font-medium text-white transition-all duration-300 hover:border-white hover:bg-white/10"
              >
                Discuss your requirements
                <ArrowRight size={17} />
              </Link>
            </motion.div>
          </motion.div>

          <div className="absolute bottom-8 left-6 right-6 flex justify-between border-t border-white/15 pt-5 md:left-14 md:right-14 lg:left-24 lg:right-24">
            <span className="text-[10px] uppercase tracking-[0.25em] text-white/50">
              Industries & applications
            </span>
            <span className="text-[10px] uppercase tracking-[0.25em] text-white/50">
              CharzBox
            </span>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="px-6 py-24 md:px-14 md:py-32 lg:px-24">
        <div className="mx-auto grid max-w-[1280px] gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-9 bg-[#66816B]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#66816B]">
                Built for different needs
              </span>
            </div>

            <h2 className="text-4xl font-medium leading-[1.15] tracking-[-0.045em] md:text-5xl lg:text-[58px]">
              Infrastructure
              <br />
              that fits
              <br />
              <span className="text-[#66816B]">the environment.</span>
            </h2>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-col justify-center"
          >
            <p className="text-xl leading-9 text-[#38453C] md:text-2xl md:leading-10">
              Every property and business has different infrastructure
              requirements. The right solution begins with understanding
              the environment.
            </p>

            <p className="mt-6 text-base leading-8 text-[#737B72]">
              CharzBox works across residential, commercial and mobility-related
              environments, offering EV charging infrastructure, electrical
              works, site assessment and project coordination based on the
              specific scope and needs of each project.
            </p>
          </motion.div>
        </div>
      </section>

      {/* INDUSTRIES GRID */}
      <section id="industries" className="scroll-mt-24 bg-[#E9ECE4] px-6 py-24 md:px-14 md:py-32 lg:px-24">
        <div className="mx-auto max-w-[1280px]">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-16 flex flex-col justify-between gap-7 lg:flex-row lg:items-end"
          >
            <div>
              <div className="mb-7 flex items-center gap-3">
                <span className="h-px w-9 bg-[#66816B]" />
                <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#66816B]">
                  Our sectors
                </span>
              </div>

              <h2 className="text-4xl font-medium leading-[1.15] tracking-[-0.045em] md:text-6xl">
                Who we
                <br />
                <span className="text-[#66816B]">work with.</span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-[#727D70]">
              Infrastructure solutions shaped around the practical needs
              of different properties, businesses and mobility operators.
            </p>
          </motion.div>

          <div className="grid gap-5 md:grid-cols-2">
            {industries.map((industry, index) => {
              const Icon = industry.icon;

              return (
                <motion.article
                  key={industry.number}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.65, delay: (index % 2) * 0.08 }}
                  className="group grid overflow-hidden bg-[#F7F7F2] sm:grid-cols-[0.85fr_1.15fr]"
                >
                  <div className="relative min-h-[260px] overflow-hidden">
                    <Image
                      src={industry.image}
                      alt={industry.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 40vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-[#17251E]/15 transition-colors group-hover:bg-[#17251E]/5" />

                    <div className="absolute left-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-[#F5F4EE] text-[#66816B]">
                      <Icon size={20} strokeWidth={1.6} />
                    </div>

                    <span className="absolute bottom-5 left-5 text-xs font-medium tracking-[0.2em] text-white">
                      {industry.number}
                    </span>
                  </div>

                  <div className="flex flex-col justify-center p-7 md:p-8">
                    <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#66816B]">
                      {industry.subtitle}
                    </span>

                    <h3 className="mt-3 text-2xl font-medium leading-tight tracking-[-0.035em]">
                      {industry.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-[#737B72]">
                      {industry.description}
                    </p>

                    <div className="mt-6 border-t border-[#DADDD3] pt-5">
                      <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#899186]">
                        Relevant support
                      </span>

                      <div className="mt-4 space-y-3">
                        {industry.services.map((service) => (
                          <div key={service} className="flex items-start gap-2.5">
                            <Check size={14} className="mt-0.5 shrink-0 text-[#66816B]" />
                            <span className="text-xs leading-5 text-[#596358]">
                              {service}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <Link
                      href="/contact"
                      className="group/link mt-7 inline-flex w-fit items-center gap-2 text-xs font-semibold text-[#42664A]"
                    >
                      Discuss your project
                      <ArrowUpRight size={15} className="transition-transform group-hover/link:translate-x-1 group-hover/link:-translate-y-1" />
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* APPLICATIONS */}
      <section className="px-6 py-24 md:px-14 md:py-32 lg:px-24">
        <div className="mx-auto grid max-w-[1280px] gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="relative min-h-[470px] overflow-hidden"
          >
            <Image
              src="https://images.unsplash.com/photo-1593941707882-a5bba14938c7?q=85&w=1400&auto=format&fit=crop"
              alt="EV charging infrastructure"
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#17251E]/60 via-transparent to-transparent" />

            <div className="absolute bottom-8 left-8 text-white">
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#B4CDB0]">
                Built for tomorrow
              </span>
              <p className="mt-3 max-w-xs text-3xl font-medium leading-tight">
                Making spaces ready for electric mobility.
              </p>
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-9 bg-[#66816B]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#66816B]">
                Project environments
              </span>
            </div>

            <h2 className="text-4xl font-medium leading-[1.15] tracking-[-0.045em] md:text-5xl">
              Different spaces.
              <br />
              <span className="text-[#66816B]">One connected approach.</span>
            </h2>

            <p className="mt-6 text-sm leading-8 text-[#737B72]">
              Whether it is a dedicated parking space, a shared facility or
              a fleet location, we consider the site's practical and
              electrical requirements before planning the solution.
            </p>

            <div className="mt-10 space-y-0 border-t border-[#DADDD3]">
              {environments.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="flex items-center gap-5 border-b border-[#DADDD3] py-6"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#E9ECE4] text-[#66816B]">
                      <Icon size={20} strokeWidth={1.6} />
                    </div>

                    <div>
                      <h3 className="text-base font-medium">{item.title}</h3>
                      <p className="mt-1 text-sm leading-6 text-[#858D82]">
                        {item.description}
                      </p>
                    </div>

                    <span className="ml-auto text-xs text-[#A0A89D]">
                      0{index + 1}
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* WHY CHARZBOX */}
      <section className="bg-[#17251E] px-6 py-24 text-white md:px-14 md:py-32 lg:px-24">
        <div className="mx-auto max-w-[1280px]">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="max-w-3xl"
          >
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-9 bg-[#A9C9A9]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#A9C9A9]">
                The CharzBox approach
              </span>
            </div>

            <h2 className="text-4xl font-medium leading-[1.15] tracking-[-0.045em] md:text-6xl">
              The right support
              <br />
              <span className="text-[#A9C9A9]">for every environment.</span>
            </h2>

            <p className="mt-7 max-w-2xl text-base leading-8 text-white/60">
              Our approach combines technical understanding, coordinated
              execution and attention to site-specific requirements.
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-16 grid gap-5 md:grid-cols-3"
          >
            {[
              {
                number: "01",
                title: "Understand the site",
                description:
                  "We begin by understanding the property, electrical conditions and project objectives.",
                icon: MapPin,
              },
              {
                number: "02",
                title: "Plan the solution",
                description:
                  "We consider the installation requirements and coordinate the appropriate scope of work.",
                icon: Cable,
              },
              {
                number: "03",
                title: "Support execution",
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
                  className="border border-white/10 bg-white/[0.035] p-8 transition-colors duration-300 hover:bg-white/[0.07] md:p-9"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs tracking-[0.2em] text-[#A9C9A9]">
                      {item.number}
                    </span>
                    <Icon size={21} className="text-[#A9C9A9]" strokeWidth={1.6} />
                  </div>

                  <h3 className="mt-14 text-2xl font-medium">{item.title}</h3>

                  <p className="mt-4 text-sm leading-7 text-white/55">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-[#E5EAE0] px-6 py-24 md:px-14 md:py-32 lg:px-24">
        <div className="pointer-events-none absolute -right-20 -top-32 h-[450px] w-[450px] rounded-full border border-[#9AAA95]/30" />

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative mx-auto flex max-w-[1280px] flex-col justify-between gap-10 lg:flex-row lg:items-end"
        >
          <div>
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-9 bg-[#66816B]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#66816B]">
                Have a requirement?
              </span>
            </div>

            <h2 className="text-4xl font-medium leading-[1.15] tracking-[-0.045em] md:text-6xl">
              Your industry.
              <br />
              <span className="text-[#66816B]">Our infrastructure expertise.</span>
            </h2>

            <p className="mt-7 max-w-xl text-base leading-8 text-[#737D71]">
              Tell us about your property, business or EV charging
              infrastructure requirements. Let's explore the right approach.
            </p>
          </div>

          <Link
            href="/contact"
            className="group inline-flex shrink-0 items-center gap-5 rounded-full bg-[#17251E] px-8 py-5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#42664A]"
          >
            Talk to CharzBox
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#B4CDB0] text-[#17251E] transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight size={18} />
            </span>
          </Link>
        </motion.div>
      </section>
    </main>
  );
}
