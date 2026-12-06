
"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  Zap,
  Building2,
  Cable,
  MapPin,
  CheckCircle2,
  Layers3,
} from "lucide-react";

const NAVY = "#061A38";
const BLUE = "#0B3F91";
const GREEN = "#32D400";
const LIGHT = "#F4F8FC";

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
    transition: { staggerChildren: 0.13 },
  },
};

const projects = [
  {
    number: "01",
    name: "ACS Energy",
    category: "EV Charging Infrastructure",
    title: "30kW DC Charger Installation",
    location: "VISISTA, Bengaluru",
    description:
      "EV charging infrastructure installation involving a 30kW DC charger, electrical panel integration and cable routing at VISISTA, Bengaluru.",
    scope: [
      "30kW DC charger installation",
      "Electrical infrastructure works",
      "Panel integration",
      "Cable routing",
    ],
    image:
      "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?q=85&w=1600&auto=format&fit=crop",
    icon: Zap,
  },
  {
    number: "02",
    name: "Shilpita Tech Park",
    category: "Electrical Infrastructure",
    title: "EB-DG Meter Installation",
    location: "Bengaluru",
    description:
      "Electrical integration work involving EB-DG meter installation to support the site's electrical infrastructure requirements.",
    scope: [
      "EB-DG meter installation",
      "Electrical integration",
      "Site-level coordination",
      "Infrastructure support",
    ],
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=85&w=1600&auto=format&fit=crop",
    icon: Building2,
  },
  {
    number: "03",
    name: "ThunderPlus",
    category: "EV Charging Infrastructure",
    title: "Multi-site Charger Installation",
    location: "Multiple project locations",
    description:
      "Multi-site EV charger installation and commissioning support, including cabling and electrical panel-related works.",
    scope: [
      "Charger installation",
      "Cabling works",
      "Panel-related works",
      "Commissioning support",
    ],
    image:
      "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?q=85&w=1600&auto=format&fit=crop",
    icon: Cable,
  },
  {
    number: "04",
    name: "Godrej Nurture Society",
    category: "Site Assessment & Planning",
    title: "EV Charging Infrastructure Survey",
    location: "Bengaluru",
    description:
      "Site survey and charging infrastructure planning to assess installation requirements within a residential community environment.",
    scope: [
      "Site survey",
      "Infrastructure assessment",
      "Installation planning",
      "Requirement evaluation",
    ],
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=85&w=1600&auto=format&fit=crop",
    icon: Layers3,
  },
];

const highlights = [
  {
    icon: Zap,
    title: "EV Infrastructure",
    description: "Charging installations and related electrical works.",
  },
  {
    icon: Building2,
    title: "Electrical Projects",
    description: "Infrastructure integration and site-level execution.",
  },
  {
    icon: Cable,
    title: "Technical Execution",
    description: "Cabling, panel works and commissioning support.",
  },
];

export default function ProjectsPage() {
  return (
    <main className="overflow-hidden bg-[#F4F8FC] text-[#061A38]">

      {/* HERO */}
      <section className="relative min-h-[650px] overflow-hidden bg-[#061A38] text-white md:min-h-[730px]">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=85&w=2200&auto=format&fit=crop"
            alt="Electrical infrastructure project"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-35"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#061A38] via-[#061A38]/90 to-[#0B3F91]/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#061A38] via-transparent to-black/10" />

          <div className="absolute -right-24 top-20 h-[450px] w-[450px] rounded-full border border-[#32D400]/20" />
          <div className="absolute -right-10 top-36 h-[300px] w-[300px] rounded-full border border-[#32D400]/15" />
        </div>

        <div className="relative mx-auto flex min-h-[650px] max-w-[1440px] flex-col justify-center px-6 pb-24 pt-36 md:min-h-[730px] md:px-14 lg:px-24">
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="max-w-5xl"
          >
            <motion.div variants={fadeUp} className="mb-8 flex items-center gap-3">
              <span className="h-[2px] w-12 bg-[#32D400]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.32em] text-[#32D400]">
                Our work · CharzBox
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="text-5xl font-semibold leading-[1.08] tracking-[-0.055em] sm:text-6xl md:text-7xl lg:text-[90px]"
            >
              Projects that
              <br />
              move ideas
              <br />
              <span className="text-[#32D400]">into reality.</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-8 max-w-2xl text-base leading-8 text-white/70 md:text-lg"
            >
              A look at selected EV charging and electrical infrastructure
              projects associated with VBEZT Infra & Solutions, operating
              under CharzBox.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-10 flex flex-wrap gap-4">
              <Link
                href="#project-list"
                className="group inline-flex items-center gap-3 rounded-full bg-[#32D400] px-7 py-4 text-sm font-bold text-[#061A38] transition-all duration-300 hover:bg-white"
              >
                Explore projects
                <ArrowUpRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-3 rounded-full border border-white/30 px-7 py-4 text-sm font-medium text-white transition-all duration-300 hover:border-[#32D400] hover:bg-[#32D400]/10"
              >
                Start a project
                <ArrowRight size={17} className="text-[#32D400]" />
              </Link>
            </motion.div>
          </motion.div>

          <div className="absolute bottom-8 left-6 right-6 flex justify-between border-t border-white/15 pt-5 md:left-14 md:right-14 lg:left-24 lg:right-24">
            <span className="text-[10px] uppercase tracking-[0.25em] text-white/50">
              Selected projects
            </span>
            <span className="text-[10px] uppercase tracking-[0.25em] text-white/50">
              Bengaluru, India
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
              <span className="h-[2px] w-9 bg-[#32D400]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#0B3F91]">
                Our experience
              </span>
            </div>

            <h2 className="text-4xl font-semibold leading-[1.15] tracking-[-0.045em] md:text-5xl lg:text-[58px]">
              Practical work.
              <br />
              <span className="text-[#0B3F91]">Real infrastructure.</span>
            </h2>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-col justify-center"
          >
            <p className="text-xl leading-9 text-[#18345C] md:text-2xl md:leading-10">
              Every project comes with its own technical requirements,
              environment and execution challenges.
            </p>

            <p className="mt-6 text-base leading-8 text-[#64748B]">
              Our project experience includes EV charger installation,
              electrical integration, multi-site charging infrastructure
              and site assessment. These selected examples reflect the
              range of infrastructure work covered in our company profile.
            </p>
          </motion.div>
        </div>
      </section>

      {/* PROJECT HIGHLIGHTS */}
      <section className="bg-[#EAF1FA] px-6 py-20 md:px-14 lg:px-24">
        <div className="mx-auto grid max-w-[1280px] gap-8 md:grid-cols-3">
          {highlights.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start gap-5 border-b border-[#D1DFEF] pb-7 md:border-b-0 md:border-r md:pb-0 last:border-0"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-[#0B3F91] shadow-sm transition-colors duration-300 hover:bg-[#32D400] hover:text-[#061A38]">
                  <Icon size={21} strokeWidth={1.6} />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-[#061A38]">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-xs text-sm leading-7 text-[#64748B]">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* PROJECT LIST */}
      <section
        id="project-list"
        className="scroll-mt-24 px-6 py-24 md:px-14 md:py-32 lg:px-24"
      >
        <div className="mx-auto max-w-[1280px]">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-16"
          >
            <div className="mb-7 flex items-center gap-3">
              <span className="h-[2px] w-9 bg-[#32D400]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#0B3F91]">
                Selected work
              </span>
            </div>

            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <h2 className="text-4xl font-semibold leading-[1.15] tracking-[-0.045em] md:text-6xl">
                Projects &amp;
                <br />
                <span className="text-[#0B3F91]">installations.</span>
              </h2>

              <p className="max-w-md text-sm leading-7 text-[#64748B]">
                A selection of project references highlighting our work
                across EV charging and electrical infrastructure.
              </p>
            </div>
          </motion.div>

          <div className="space-y-20 md:space-y-28">
            {projects.map((project, index) => {
              const Icon = project.icon;
              const reverse = index % 2 !== 0;

              return (
                <motion.article
                  key={project.number}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.7 }}
                  className={`grid items-center gap-9 lg:grid-cols-2 lg:gap-16 ${
                    reverse ? "lg:[&>div:first-child]:order-2" : ""
                  }`}
                >
                  {/* PROJECT IMAGE */}
                  <div className="group relative min-h-[340px] overflow-hidden rounded-2xl bg-[#EAF1FA] md:min-h-[470px]">
                    <Image
                      src={project.image}
                      alt={`${project.name} - ${project.title}`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#061A38]/70 via-transparent to-[#061A38]/10" />

                    <div className="absolute left-7 top-7 flex items-center gap-3 rounded-full bg-white px-4 py-2.5 text-xs font-bold text-[#0B3F91] shadow-lg">
                      <Icon size={15} className="text-[#32D400]" />
                      {project.category}
                    </div>

                    <span className="absolute bottom-7 left-7 text-sm font-semibold tracking-[0.2em] text-white">
                      PROJECT {project.number}
                    </span>

                    <div className="absolute bottom-7 right-7 flex h-11 w-11 items-center justify-center rounded-full border border-white/60 text-white transition-all duration-300 group-hover:rotate-45 group-hover:border-[#32D400] group-hover:bg-[#32D400] group-hover:text-[#061A38]">
                      <ArrowUpRight size={19} />
                    </div>
                  </div>

                  {/* PROJECT DETAILS */}
                  <div className="flex flex-col justify-center">
                    <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#0B3F91]">
                      <span>{project.number}</span>
                      <span className="h-[2px] w-9 bg-[#32D400]" />
                      <span>{project.category}</span>
                    </div>

                    <h3 className="mt-6 text-3xl font-semibold leading-tight tracking-[-0.04em] md:text-4xl lg:text-5xl">
                      {project.name}
                    </h3>

                    <h4 className="mt-3 text-lg font-semibold text-[#0B3F91]">
                      {project.title}
                    </h4>

                    <div className="mt-5 flex items-center gap-2 text-xs font-medium text-[#64748B]">
                      <MapPin size={15} className="text-[#32D400]" />
                      {project.location}
                    </div>

                    <p className="mt-7 max-w-xl text-sm leading-8 text-[#64748B]">
                      {project.description}
                    </p>

                    <div className="mt-8 border-t border-[#D8E3F0] pt-7">
                      <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#0B3F91]">
                        Project scope
                      </span>

                      <div className="mt-5 grid gap-4 sm:grid-cols-2">
                        {project.scope.map((item) => (
                          <div key={item} className="flex items-start gap-3">
                            <CheckCircle2
                              size={16}
                              className="mt-0.5 shrink-0 text-[#32D400]"
                            />
                            <span className="text-xs leading-5 text-[#475569]">
                              {item}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-[#061A38] px-6 py-24 text-white md:px-14 md:py-32 lg:px-24">
        <div className="pointer-events-none absolute -right-20 -top-32 h-[450px] w-[450px] rounded-full border border-[#32D400]/20" />
        <div className="pointer-events-none absolute -right-5 -top-16 h-[320px] w-[320px] rounded-full border border-[#32D400]/15" />

        <div className="pointer-events-none absolute left-0 top-0 h-full w-1 bg-[#32D400]" />

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative mx-auto flex max-w-[1280px] flex-col justify-between gap-12 lg:flex-row lg:items-end"
        >
          <div>
            <div className="mb-7 flex items-center gap-3">
              <span className="h-[2px] w-9 bg-[#32D400]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#32D400]">
                Your project starts here
              </span>
            </div>

            <h2 className="text-4xl font-semibold leading-[1.15] tracking-[-0.045em] md:text-6xl lg:text-7xl">
              Let&apos;s create
              <br />
              <span className="text-[#32D400]">what&apos;s next.</span>
            </h2>

            <p className="mt-7 max-w-xl text-base leading-8 text-white/60">
              Have an upcoming EV charging or electrical infrastructure
              project? We would be glad to understand your requirements.
            </p>
          </div>

          <Link
            href="/contact"
            className="group inline-flex shrink-0 items-center gap-5 rounded-full bg-[#32D400] px-8 py-5 text-sm font-bold text-[#061A38] transition-all duration-300 hover:bg-white"
          >
            Discuss your project
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#061A38] text-white transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight size={18} />
            </span>
          </Link>
        </motion.div>
      </section>
    </main>
  );
}
