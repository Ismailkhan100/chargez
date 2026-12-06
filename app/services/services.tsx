
"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Zap,
  Cable,
  Building2,
  ClipboardCheck,
  Settings,
  ShieldCheck,
  Wrench,
  Check,
  PlugZap,
  Activity,
} from "lucide-react";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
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
      staggerChildren: 0.12,
    },
  },
};

const services = [
  {
    number: "01",
    title: "EV Charging Infrastructure",
    subtitle: "Powering the electric mobility transition",
    description:
      "Complete support for EV charging infrastructure projects, from initial site assessment to installation and commissioning.",
    features: [
      "AC & DC charger installation",
      "Site survey and feasibility assessment",
      "Electrical panel integration",
      "Cable routing and termination",
      "Testing and commissioning",
    ],
    icon: PlugZap,
    image:
      "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?q=85&w=1200&auto=format&fit=crop",
  },
  {
    number: "02",
    title: "Electrical & EPC Solutions",
    subtitle: "The foundation of dependable infrastructure",
    description:
      "Electrical infrastructure and EPC support for residential, commercial and enterprise environments, planned around project requirements.",
    features: [
      "Electrical infrastructure works",
      "LT panels and distribution boards",
      "Cable laying and termination",
      "Earthing and protection systems",
      "Electrical integration support",
    ],
    icon: Cable,
    image:
      "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=85&w=1200&auto=format&fit=crop",
  },
  {
    number: "03",
    title: "Site Survey & Feasibility",
    subtitle: "Planning every connection with purpose",
    description:
      "Site-level assessment to understand technical requirements, electrical readiness and installation possibilities before execution.",
    features: [
      "Initial site assessment",
      "Electrical load considerations",
      "Installation feasibility",
      "Cable routing assessment",
      "Project requirement evaluation",
    ],
    icon: ClipboardCheck,
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=85&w=1200&auto=format&fit=crop",
  },
  {
    number: "04",
    title: "Project Management & Coordination",
    subtitle: "Keeping projects aligned from start to finish",
    description:
      "Structured coordination between clients, vendors and project teams to support organised and efficient infrastructure execution.",
    features: [
      "Project planning support",
      "Vendor coordination",
      "Installation scheduling",
      "Site execution monitoring",
      "Project communication",
    ],
    icon: Settings,
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=85&w=1200&auto=format&fit=crop",
  },
  {
    number: "05",
    title: "Testing & Commissioning",
    subtitle: "Preparing systems for dependable operation",
    description:
      "Installation verification and commissioning support to help ensure electrical and charging infrastructure is ready for handover.",
    features: [
      "Installation checks",
      "Electrical testing support",
      "Charger commissioning",
      "System verification",
      "Handover coordination",
    ],
    icon: Activity,
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=85&w=1200&auto=format&fit=crop",
  },
  {
    number: "06",
    title: "Maintenance & Support",
    subtitle: "Supporting infrastructure beyond installation",
    description:
      "Maintenance and after-installation support to help clients maintain their EV charging and electrical infrastructure.",
    features: [
      "Maintenance support",
      "Installation-related assistance",
      "Technical coordination",
      "Issue assessment",
      "AMC support based on requirements",
    ],
    icon: Wrench,
    image:
      "https://images.unsplash.com/photo-1581092921461-eab62e97a780?q=85&w=1200&auto=format&fit=crop",
  },
];

const sectors = [
  {
    title: "Residential Communities",
    description:
      "EV charging infrastructure for apartments and housing societies.",
    icon: Building2,
  },
  {
    title: "Commercial Buildings",
    description:
      "Electrical and charging solutions for commercial properties.",
    icon: Activity,
  },
  {
    title: "Corporate Offices",
    description:
      "Infrastructure support for workplaces and office facilities.",
    icon: Zap,
  },
  {
    title: "EV Fleet Operators",
    description:
      "Charging infrastructure support for fleet-based operations.",
    icon: PlugZap,
  },
];

const process = [
  {
    number: "01",
    title: "Understand",
    description:
      "We understand your project goals, site conditions and technical requirements.",
  },
  {
    number: "02",
    title: "Plan",
    description:
      "We assess the site and identify a suitable execution approach.",
  },
  {
    number: "03",
    title: "Execute",
    description:
      "Our team coordinates the required installation and infrastructure work.",
  },
  {
    number: "04",
    title: "Commission",
    description:
      "We support testing, commissioning and project handover.",
  },
];

export default function ServicesPage() {
  return (
    <main className="overflow-hidden bg-[#F7F9FC] text-[#061A38]">

      {/* HERO SECTION */}
      <section className="relative min-h-[680px] overflow-hidden bg-[#061A38] text-white md:min-h-[760px]">

        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1593941707882-a5bba14938c7?q=85&w=2200&auto=format&fit=crop"
            alt="Electric vehicle charging infrastructure"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-30"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#061A38] via-[#061A38]/95 to-[#061A38]/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#061A38] via-transparent to-black/20" />

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 0.15, scale: 1 }}
            transition={{ duration: 1.5 }}
            className="absolute -right-40 top-20 h-[550px] w-[550px] rounded-full border border-[#32D400]"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 0.12, scale: 1 }}
            transition={{ duration: 1.8, delay: 0.2 }}
            className="absolute -right-20 top-40 h-[350px] w-[350px] rounded-full border border-[#32D400]"
          />
        </div>

        <div className="relative mx-auto flex min-h-[680px] max-w-[1440px] flex-col justify-center px-6 pb-24 pt-36 md:min-h-[760px] md:px-14 lg:px-24">

          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="max-w-5xl"
          >
            <motion.div
              variants={fadeUp}
              className="mb-8 flex items-center gap-3"
            >
              <span className="h-px w-12 bg-[#32D400]" />

              <span className="text-[10px] font-bold uppercase tracking-[0.32em] text-[#32D400]">
                What we do
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="text-5xl font-semibold leading-[1.08] tracking-[-0.055em] sm:text-6xl md:text-7xl lg:text-[90px]"
            >
              Infrastructure
              <br />
              built around
              <br />
              <span className="text-[#32D400]">
                your needs.
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-8 max-w-2xl text-base leading-8 text-white/70 md:text-lg"
            >
              From EV charging installations to electrical EPC solutions,
              we bring together technical expertise and project execution
              to support the infrastructure behind tomorrow.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-10 flex flex-wrap gap-4"
            >
              <Link
                href="#our-services"
                className="group inline-flex items-center gap-3 rounded-full bg-[#32D400] px-7 py-4 text-sm font-bold text-[#061A38] transition-all duration-300 hover:bg-white hover:shadow-[0_0_30px_rgba(50,212,0,0.25)]"
              >
                Explore services

                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-3 rounded-full border border-white/30 px-7 py-4 text-sm font-medium text-white transition-all duration-300 hover:border-[#32D400] hover:bg-[#32D400]/10"
              >
                Discuss a project
                <ArrowRight size={17} />
              </Link>
            </motion.div>
          </motion.div>

          <div className="absolute bottom-8 left-6 right-6 flex justify-between border-t border-white/15 pt-5 md:left-14 md:right-14 lg:left-24 lg:right-24">
            <span className="text-[10px] uppercase tracking-[0.25em] text-white/50">
              Our services
            </span>

            <span className="text-[10px] uppercase tracking-[0.25em] text-white/50">
              VBEZT Infra & Solutions
            </span>
          </div>
        </div>
      </section>

      {/* INTRO SECTION */}
      <section className="px-6 py-24 md:px-14 md:py-32 lg:px-24">
        <div className="mx-auto grid max-w-[1280px] gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-9 bg-[#32D400]" />

              <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#061A38]">
                Our expertise
              </span>
            </div>

            <h2 className="text-4xl font-semibold leading-[1.15] tracking-[-0.045em] md:text-5xl lg:text-[58px]">
              Connected
              <br />
              solutions.
              <br />
              <span className="text-[#32D400]">
                One direction.
              </span>
            </h2>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="flex flex-col justify-center"
          >
            <p className="text-xl leading-9 text-[#263B59] md:text-2xl md:leading-10">
              Infrastructure projects need more than equipment. They need
              careful planning, reliable execution and the right technical
              support.
            </p>

            <p className="mt-6 text-base leading-8 text-[#6B7890]">
              At CharzBox, we bring EV charging infrastructure, electrical
              works and project coordination together to support the
              requirements of residential, commercial and enterprise projects.
              Each engagement is approached according to its site conditions
              and project scope.
            </p>
          </motion.div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section
        id="our-services"
        className="scroll-mt-24 bg-[#EDF2F8] px-6 py-24 md:px-14 md:py-32 lg:px-24"
      >
        <div className="mx-auto max-w-[1280px]">

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="mb-16 flex flex-col justify-between gap-7 lg:flex-row lg:items-end"
          >
            <div>
              <div className="mb-7 flex items-center gap-3">
                <span className="h-px w-9 bg-[#32D400]" />

                <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#061A38]">
                  Our services
                </span>
              </div>

              <h2 className="text-4xl font-semibold leading-[1.15] tracking-[-0.045em] md:text-6xl">
                What we bring
                <br />
                <span className="text-[#32D400]">
                  to your project.
                </span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-[#6B7890]">
              Explore our core capabilities across EV charging,
              electrical infrastructure and project support.
            </p>
          </motion.div>

          <div className="space-y-6">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <motion.article
                  key={service.number}
                  initial={{ opacity: 0, y: 45 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.7,
                    delay: index * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group grid overflow-hidden rounded-2xl border border-[#DCE5F0] bg-white shadow-sm transition-all duration-500 hover:-translate-y-1 hover:border-[#32D400]/50 hover:shadow-[0_20px_60px_rgba(6,26,56,0.08)] lg:grid-cols-[0.95fr_1.05fr]"
                >

                  {/* IMAGE */}
                  <div
                    className={`relative min-h-[280px] overflow-hidden ${
                      index % 2 === 1 ? "lg:order-2" : ""
                    }`}
                  >
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition-transform duration-1000 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-[#061A38]/25 transition-all duration-500 group-hover:bg-[#061A38]/10" />

                    <div className="absolute left-7 top-7 flex h-12 w-12 items-center justify-center rounded-xl border border-white/30 bg-[#061A38]/80 text-[#32D400] backdrop-blur-md transition-all duration-500 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-[#32D400] group-hover:text-[#061A38]">
                      <Icon size={22} strokeWidth={1.7} />
                    </div>

                    <span className="absolute bottom-7 left-7 text-sm font-bold tracking-[0.2em] text-white drop-shadow">
                      {service.number}
                    </span>

                    <div className="absolute bottom-7 right-7 flex h-11 w-11 items-center justify-center rounded-full border border-white/50 text-white transition-all duration-500 group-hover:rotate-45 group-hover:border-[#32D400] group-hover:bg-[#32D400] group-hover:text-[#061A38]">
                      <ArrowUpRight size={19} />
                    </div>
                  </div>

                  {/* CONTENT */}
                  <div className="flex flex-col justify-center p-8 md:p-12 lg:p-14">

                    <span className="text-[10px] font-bold uppercase tracking-[0.23em] text-[#32D400]">
                      {service.subtitle}
                    </span>

                    <h3 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.04em] text-[#061A38] md:text-4xl">
                      {service.title}
                    </h3>

                    <p className="mt-5 max-w-xl text-sm leading-7 text-[#6B7890]">
                      {service.description}
                    </p>

                    <div className="mt-8 grid gap-x-6 gap-y-4 sm:grid-cols-2">
                      {service.features.map((feature, featureIndex) => (
                        <motion.div
                          key={feature}
                          initial={{ opacity: 0, x: -12 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 0.4,
                            delay: featureIndex * 0.06,
                          }}
                          className="flex items-start gap-3"
                        >
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#32D400]/10 text-[#32D400] transition-colors duration-300 group-hover:bg-[#32D400] group-hover:text-[#061A38]">
                            <Check size={12} strokeWidth={3} />
                          </span>

                          <span className="text-xs leading-5 text-[#4F6079]">
                            {feature}
                          </span>
                        </motion.div>
                      ))}
                    </div>

                    <Link
                      href="/contact"
                      className="group/link mt-9 inline-flex w-fit items-center gap-3 border-b border-[#32D400]/50 pb-2 text-sm font-bold text-[#061A38] transition-colors hover:border-[#32D400] hover:text-[#32D400]"
                    >
                      Discuss this service

                      <ArrowUpRight
                        size={17}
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

      {/* INDUSTRIES SECTION */}
      <section className="px-6 py-24 md:px-14 md:py-32 lg:px-24">
        <div className="mx-auto max-w-[1280px]">

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="max-w-3xl"
          >
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-9 bg-[#32D400]" />

              <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#061A38]">
                Where we work
              </span>
            </div>

            <h2 className="text-4xl font-semibold leading-[1.15] tracking-[-0.045em] md:text-6xl">
              Solutions across
              <br />
              <span className="text-[#32D400]">
                different environments.
              </span>
            </h2>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {sectors.map((sector, index) => {
              const Icon = sector.icon;

              return (
                <motion.div
                  variants={fadeUp}
                  key={sector.title}
                  className="group min-h-[270px] rounded-2xl border border-[#DCE5F0] bg-white p-7 transition-all duration-500 hover:-translate-y-2 hover:border-[#32D400]/60 hover:bg-[#061A38] hover:shadow-[0_20px_45px_rgba(6,26,56,0.12)]"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs tracking-widest text-[#9AA8BB] transition-colors group-hover:text-white/50">
                      0{index + 1}
                    </span>

                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EDF2F8] text-[#061A38] transition-all duration-500 group-hover:rotate-6 group-hover:bg-[#32D400]">
                      <Icon size={20} strokeWidth={1.7} />
                    </div>
                  </div>

                  <h3 className="mt-14 text-xl font-semibold leading-snug text-[#061A38] transition-colors group-hover:text-white">
                    {sector.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[#6B7890] transition-colors group-hover:text-white/60">
                    {sector.description}
                  </p>

                  <div className="mt-6 h-1 w-8 rounded-full bg-[#32D400] transition-all duration-500 group-hover:w-16" />
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* PROCESS SECTION */}
      <section className="relative overflow-hidden bg-[#061A38] px-6 py-24 text-white md:px-14 md:py-32 lg:px-24">

        <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full border border-[#32D400]/10" />

        <div className="pointer-events-none absolute -right-20 -top-20 h-[350px] w-[350px] rounded-full border border-[#32D400]/10" />

        <div className="mx-auto max-w-[1280px]">

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-9 bg-[#32D400]" />

              <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#32D400]">
                How we work
              </span>
            </div>

            <h2 className="text-4xl font-semibold leading-[1.15] tracking-[-0.045em] md:text-6xl">
              A considered approach.
              <br />
              <span className="text-[#32D400]">
                From start to handover.
              </span>
            </h2>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="relative mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4"
          >
            {process.map((item, index) => (
              <motion.div
                variants={fadeUp}
                key={item.number}
                className="group relative border-t border-white/20 pt-7 transition-colors duration-500 hover:border-[#32D400]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs tracking-[0.2em] text-[#32D400]">
                    {item.number}
                  </span>

                  {index !== 3 && (
                    <ArrowUpRight
                      size={17}
                      className="text-white/40 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#32D400]"
                    />
                  )}
                </div>

                <h3 className="mt-12 text-2xl font-semibold transition-colors group-hover:text-[#32D400]">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-white/55">
                  {item.description}
                </p>

                <div className="mt-7 h-1 w-8 rounded-full bg-[#32D400]/40 transition-all duration-500 group-hover:w-16 group-hover:bg-[#32D400]" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* QUALITY SECTION */}
      <section className="px-6 py-24 md:px-14 md:py-28 lg:px-24">
        <div className="mx-auto grid max-w-[1280px] gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-center">

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-9 bg-[#32D400]" />

              <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#061A38]">
                Our commitment
              </span>
            </div>

            <h2 className="text-4xl font-semibold leading-[1.15] tracking-[-0.045em] md:text-5xl lg:text-6xl">
              Quality is not
              <br />
              an afterthought.
            </h2>

            <p className="mt-7 max-w-xl text-base leading-8 text-[#6B7890]">
              Every infrastructure project deserves attention to detail.
              We focus on electrical safety practices, quality workmanship,
              technical coordination and appropriate testing throughout
              the execution process.
            </p>

            <div className="mt-9 space-y-4">
              {[
                "Safety-conscious execution",
                "Attention to technical requirements",
                "Quality-focused workmanship",
                "Testing and handover coordination",
              ].map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.1 }}
                  className="group flex items-center gap-3"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#32D400]/10 transition-all duration-300 group-hover:bg-[#32D400]">
                    <ShieldCheck
                      size={18}
                      className="text-[#32D400] transition-colors group-hover:text-[#061A38]"
                    />
                  </div>

                  <span className="text-sm font-medium text-[#4F6079]">
                    {item}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94, x: 30 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="group relative min-h-[420px] overflow-hidden rounded-2xl"
          >
            <Image
              src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=85&w=1200&auto=format&fit=crop"
              alt="Electrical engineering and technical inspection"
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover transition-transform duration-1000 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#061A38]/80 via-[#061A38]/10 to-transparent" />

            <div className="absolute bottom-8 left-8 flex items-center gap-3 text-white">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#32D400] text-[#061A38]">
                <ShieldCheck size={21} />
              </div>

              <span className="text-sm font-semibold">
                Safety. Quality. Reliability.
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-[#EDF2F8] px-6 py-24 md:px-14 md:py-32 lg:px-24">

        <div className="pointer-events-none absolute -right-20 -top-32 h-[450px] w-[450px] rounded-full border border-[#061A38]/10" />

        <div className="pointer-events-none absolute -right-5 -top-16 h-[320px] w-[320px] rounded-full border border-[#32D400]/20" />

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

              <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#061A38]">
                Start your project
              </span>
            </div>

            <h2 className="max-w-3xl text-4xl font-semibold leading-[1.15] tracking-[-0.045em] md:text-6xl">
              Let&apos;s find the
              <br />
              <span className="text-[#32D400]">
                right solution.
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-[#6B7890]">
              Have an EV charging or electrical infrastructure requirement?
              Tell us about your project.
            </p>
          </div>

          <Link
            href="/contact"
            className="group inline-flex shrink-0 items-center gap-5 rounded-full bg-[#061A38] px-8 py-5 text-sm font-bold text-white transition-all duration-300 hover:bg-[#32D400] hover:text-[#061A38] hover:shadow-[0_0_30px_rgba(50,212,0,0.2)]"
          >
            Talk to our team

            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#32D400] text-[#061A38] transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#061A38] group-hover:text-[#32D400]">
              <ArrowUpRight size={18} />
            </span>
          </Link>
        </motion.div>
      </section>
    </main>
  );
}
