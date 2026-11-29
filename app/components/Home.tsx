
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
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const services = [
  {
    number: "01",
    icon: Zap,
    title: "EV Charging Infrastructure",
    description:
      "End-to-end EV charging solutions for residential, commercial and enterprise environments.",
    items: [
      "AC & DC charger installation",
      "DC fast charger integration",
      "EV charger commissioning",
      "Commercial charging solutions",
    ],
    href: "/services",
    accent: "green",
  },
  {
    number: "02",
    icon: Cable,
    title: "Electrical & EPC Solutions",
    description:
      "Reliable electrical infrastructure execution built around project requirements and site conditions.",
    items: [
      "LT panel & DB installation",
      "Cable laying & termination",
      "Earthing & protection systems",
      "Electrical EPC execution",
    ],
    href: "/services",
    accent: "blue",
  },
  {
    number: "03",
    icon: HardHat,
    title: "Project Support Services",
    description:
      "Practical project coordination and technical support from site assessment to final handover.",
    items: [
      "Site survey & feasibility",
      "Vendor coordination",
      "Project management",
      "Testing & commissioning",
    ],
    href: "/services",
    accent: "dark",
  },
];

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

const industries = [
  { icon: Home, name: "Residential Apartments", id: "01" },
  { icon: Building2, name: "Commercial Buildings", id: "02" },
  { icon: BriefcaseBusiness, name: "Corporate Offices", id: "03" },
  { icon: Truck, name: "EV Fleet Operators", id: "04" },
  { icon: PlugZap, name: "Charging Point Operators", id: "05" },
  { icon: Factory, name: "Builders & Developers", id: "06" },
];

export default function HomePage() {
  return (
    <main className="overflow-hidden bg-[#F7F7F2] text-[#202820]">

      {/* HERO */}
      <section className="relative min-h-[760px] overflow-hidden bg-[#17251E] pt-[82px] text-white lg:min-h-[820px]">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1593941707882-a5bba14938c7?q=85&w=2200&auto=format&fit=crop')",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#101A15]/95 via-[#101A15]/75 to-[#101A15]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#101A15]/70 via-transparent to-[#101A15]/10" />

        {/* Decorative details */}
        <div className="absolute right-[12%] top-[25%] hidden h-[360px] w-[360px] rounded-full border border-white/10 lg:block" />
        <div className="absolute right-[16%] top-[30%] hidden h-[280px] w-[280px] rounded-full border border-white/10 lg:block" />

        <div className="relative z-10 mx-auto flex min-h-[678px] max-w-[1440px] items-center px-6 py-20 sm:px-10 lg:px-16">
          <div className="max-w-[900px]">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="mb-8 flex items-center gap-3"
            >
              <span className="h-[2px] w-10 bg-[#77B68B]" />
              <span className="text-[10px] font-semibold uppercase tracking-[3px] text-[#A8CBB0] sm:text-xs">
                VBEZT Infra & Solutions
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.1 }}
              className="max-w-[900px] text-[clamp(3.4rem,8vw,7.5rem)] font-semibold leading-[0.94] tracking-[-0.075em]"
            >
              Powering
              <br />
              what&apos;s
              <span className="text-[#80B98C]"> next.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-8 max-w-[590px] text-base leading-8 text-white/75 sm:text-lg"
            >
              Reliable EV charging infrastructure and electrical
              engineering solutions for the future of mobility.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="mt-10 flex flex-col gap-4 sm:flex-row"
            >
              <Link
                href="/services"
                className="group inline-flex items-center justify-center gap-4 rounded-full bg-[#A9C7A7] px-7 py-4 text-sm font-semibold text-[#17251E] transition-all duration-300 hover:bg-white"
              >
                Explore our services
                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-3 rounded-full border border-white/30 px-7 py-4 text-sm font-medium text-white transition-all duration-300 hover:border-white hover:bg-white/10"
              >
                Discuss a project
                <ArrowRight size={16} />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 1 }}
              className="mt-20 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/20 pt-6 text-[10px] font-medium uppercase tracking-[2px] text-white/55 sm:text-xs"
            >
              <span>EV Charging</span>
              <span className="h-1 w-1 rounded-full bg-[#80B98C]" />
              <span>Electrical Infrastructure</span>
              <span className="h-1 w-1 rounded-full bg-[#80B98C]" />
              <span>EPC Execution</span>
            </motion.div>
          </div>
        </div>

        {/* Location label */}
        <div className="absolute bottom-10 right-8 z-10 hidden text-right sm:block lg:right-16">
          <p className="text-[9px] font-semibold uppercase tracking-[2px] text-[#A8CBB0]">
            Headquarters
          </p>
          <p className="mt-2 text-lg font-medium text-white">Bengaluru</p>
          <p className="mt-1 text-xs text-white/50">Karnataka, India</p>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
        <div className="mx-auto grid max-w-[1300px] gap-14 lg:grid-cols-[1fr_1.15fr] lg:items-end">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <p className="mb-6 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[3px] text-[#66816B]">
              <span className="h-[2px] w-8 bg-[#66816B]" />
              Built for the next era
            </p>

            <h2 className="max-w-[570px] text-4xl font-semibold leading-[1.08] tracking-[-2px] sm:text-5xl lg:text-6xl">
              End-to-end EV charging
              <span className="text-[#66816B]"> infrastructure.</span>
            </h2>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="grid gap-9 sm:grid-cols-2"
          >
            <div>
              <p className="mb-4 text-[10px] font-bold uppercase tracking-[2px] text-[#66816B]">
                Who we are
              </p>
              <p className="text-[15px] leading-8 text-[#6F756D]">
                VBEZT Infra & Solutions, operating under the brand CharzBox,
                is a Bengaluru-based EV charging and infrastructure
                solutions company.
              </p>
            </div>

            <div>
              <p className="mb-4 text-[10px] font-bold uppercase tracking-[2px] text-[#66816B]">
                What we do
              </p>
              <p className="text-[15px] leading-8 text-[#6F756D]">
                We specialise in EV charger installation, electrical
                infrastructure, EPC execution and commissioning for
                residential, commercial and enterprise projects.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-[#ECEFE8] px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
        <div className="mx-auto max-w-[1300px]">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end"
          >
            <div>
              <p className="mb-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[3px] text-[#66816B]">
                <span className="h-[2px] w-8 bg-[#66816B]" />
                Our capabilities
              </p>
              <h2 className="text-4xl font-semibold tracking-[-2px] sm:text-5xl lg:text-6xl">
                What we build.
              </h2>
              <p className="mt-4 text-sm text-[#777E75] sm:text-base">
                Three integrated practice areas — one delivery team.
              </p>
            </div>

            <Link
              href="/services"
              className="group inline-flex items-center gap-3 text-sm font-semibold text-[#3E6047]"
            >
              View all services
              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid gap-5 lg:grid-cols-3"
          >
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <motion.div
                  key={service.number}
                  variants={fadeUp}
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.3 }}
                  className="group flex flex-col border border-[#DDE2D9] bg-[#F9FAF6] p-7 transition-shadow duration-300 hover:shadow-[0_22px_50px_rgba(32,40,32,0.08)] sm:p-9"
                >
                  <div className="flex items-start justify-between">
                    <div
                      className={`flex h-12 w-12 items-center justify-center ${
                        service.accent === "blue"
                          ? "bg-[#E5EFF0] text-[#438B91]"
                          : service.accent === "dark"
                          ? "bg-[#E7EAE3] text-[#263D30]"
                          : "bg-[#E6F0E5] text-[#54835F]"
                      }`}
                    >
                      <Icon size={23} strokeWidth={1.5} />
                    </div>
                    <span className="text-[11px] font-semibold tracking-[2px] text-[#A3A99F]">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="mt-9 text-[25px] font-semibold leading-tight tracking-[-1px]">
                    {service.title}
                  </h3>

                  <p className="mt-4 min-h-[75px] text-sm leading-7 text-[#777E75]">
                    {service.description}
                  </p>

                  <div className="my-7 h-px bg-[#E2E5DE]" />

                  <ul className="space-y-4">
                    {service.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-3 text-[13px] text-[#596259]"
                      >
                        <Check size={15} className="shrink-0 text-[#66816B]" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={service.href}
                    className="mt-10 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[1.5px] text-[#496B51]"
                  >
                    Explore service
                    <ArrowUpRight
                      size={16}
                      className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* WHY CHARZBOX */}
      <section className="bg-[#1D2A22] px-6 py-24 text-white sm:px-10 lg:px-16 lg:py-32">
        <div className="mx-auto max-w-[1300px]">
          <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr]">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <p className="mb-6 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[3px] text-[#9CC6A1]">
                <span className="h-[2px] w-8 bg-[#9CC6A1]" />
                The CharzBox approach
              </p>

              <h2 className="max-w-[550px] text-4xl font-semibold leading-[1.08] tracking-[-2px] sm:text-5xl lg:text-6xl">
                Seven reasons clients partner with us.
              </h2>

              <p className="mt-7 max-w-[440px] text-sm leading-8 text-white/55">
                Every project needs dependable execution. Our approach
                brings together technical coordination, safety-focused
                practices and infrastructure expertise.
              </p>

              <Link
                href="/about"
                className="mt-9 inline-flex items-center gap-3 rounded-full border border-white/25 px-6 py-3.5 text-xs font-semibold text-white transition-all hover:border-[#A9C7A7] hover:bg-white/5"
              >
                Discover CharzBox
                <ArrowUpRight size={16} />
              </Link>
            </motion.div>

            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="grid gap-px bg-white/10 sm:grid-cols-2"
            >
              {[
                "Experienced project execution team",
                "End-to-end EV infrastructure support",
                "Commercial & residential expertise",
                "Strong vendor & contractor network",
                "Safety & quality focused execution",
                "Timely delivery & professional coordination",
                "Customised EV charging solutions",
              ].map((item, index) => (
                <motion.div
                  key={item}
                  variants={fadeUp}
                  className={`group min-h-[145px] bg-[#24342A] p-7 transition-colors duration-300 hover:bg-[#31483A] ${
                    index === 6 ? "sm:col-span-2" : ""
                  }`}
                >
                  <span className="text-[10px] font-bold tracking-[2px] text-[#91B89A]">
                    0{index + 1}
                  </span>
                  <h3 className="mt-5 max-w-[260px] text-[16px] font-medium leading-7 text-white/90">
                    {item}
                  </h3>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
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
              <p className="mb-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[3px] text-[#66816B]">
                <span className="h-[2px] w-8 bg-[#66816B]" />
                Recent project executions
              </p>
              <h2 className="text-4xl font-semibold tracking-[-2px] sm:text-5xl lg:text-6xl">
                Work that moves us.
              </h2>
              <p className="mt-4 text-sm text-[#777E75] sm:text-base">
                A selection of charger installation and electrical execution projects.
              </p>
            </div>

            <Link
              href="/projects"
              className="group inline-flex items-center gap-3 text-sm font-semibold text-[#3E6047]"
            >
              Explore projects
              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid gap-4 md:grid-cols-2"
          >
            {projects.map((project, index) => (
              <motion.div
                key={project.number}
                variants={fadeUp}
                whileHover={{ y: -5 }}
                className="group relative overflow-hidden border border-[#E3E6DF] bg-white p-7 transition-shadow duration-300 hover:shadow-[0_20px_45px_rgba(32,40,32,0.07)] sm:p-10"
              >
                <div
                  className={`absolute left-0 top-0 h-full w-[3px] ${
                    index % 2 === 0 ? "bg-[#6C9C75]" : "bg-[#70A6AC]"
                  }`}
                />

                <div className="flex items-center justify-between gap-4">
                  <span className="text-[9px] font-bold uppercase tracking-[2px] text-[#66816B]">
                    {project.type}
                  </span>
                  <span className="text-[11px] font-semibold text-[#B1B7AC]">
                    {project.number}
                  </span>
                </div>

                <h3 className="mt-8 text-2xl font-semibold tracking-[-1px] sm:text-[28px]">
                  {project.name}
                </h3>

                <p className="mt-2 text-xs font-medium text-[#8B9288]">
                  {project.location}
                </p>

                <p className="mt-7 max-w-[470px] text-sm leading-7 text-[#737B72]">
                  {project.description}
                </p>

                <div className="mt-8 flex items-center justify-between border-t border-[#EAEBE6] pt-5">
                  <span className="text-[10px] font-semibold uppercase tracking-[1.5px] text-[#9BA197]">
                    Project execution
                  </span>
                  <MoveUpRight
                    size={18}
                    className="text-[#66816B] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* SAFETY FEATURE */}
      <section className="bg-[#E9EDE6]">
        <div className="grid lg:grid-cols-2">
          <div
            className="relative min-h-[400px] bg-cover bg-center lg:min-h-[650px]"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=85&w=1400&auto=format&fit=crop')",
            }}
          >
            <div className="absolute inset-0 bg-[#17251E]/15" />
            <div className="absolute bottom-8 left-8 sm:bottom-12 sm:left-12">
              <span className="bg-[#F7F7F2] px-5 py-3 text-xs font-semibold text-[#263D30]">
                Engineering with responsibility
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-center px-7 py-20 sm:px-12 lg:px-16 xl:px-24">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <p className="mb-6 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[3px] text-[#66816B]">
                <span className="h-[2px] w-8 bg-[#66816B]" />
                Safety, quality & compliance
              </p>

              <h2 className="max-w-[570px] text-4xl font-semibold leading-[1.08] tracking-[-2px] sm:text-5xl">
                Safety is a
                <span className="text-[#66816B]"> specification,</span>
                not an afterthought.
              </h2>

              <p className="mt-7 max-w-[550px] text-sm leading-8 text-[#737B72]">
                Our projects follow standard electrical safety practices,
                quality workmanship standards and site compliance
                requirements — supporting safe and reliable charging
                infrastructure.
              </p>

              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                {[
                  {
                    icon: ShieldCheck,
                    title: "Electrical safety",
                    text: "Earthing, protection and load-safe installation practices.",
                  },
                  {
                    icon: ClipboardCheck,
                    title: "Quality workmanship",
                    text: "Standards-led termination, panel work and finishing.",
                  },
                  {
                    icon: Settings2,
                    title: "Site compliance",
                    text: "Testing, documentation and handover coordination.",
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="border border-[#DDE3D9] bg-[#F7F8F4] p-5"
                    >
                      <Icon size={22} className="text-[#66816B]" />
                      <h3 className="mt-5 text-sm font-semibold">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-xs leading-6 text-[#7A8177]">
                        {item.text}
                      </p>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
        <div className="mx-auto max-w-[1300px]">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-14"
          >
            <p className="mb-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[3px] text-[#66816B]">
              <span className="h-[2px] w-8 bg-[#66816B]" />
              Industries we serve
            </p>
            <h2 className="text-4xl font-semibold tracking-[-2px] sm:text-5xl lg:text-6xl">
              Built across every site type.
            </h2>
            <p className="mt-4 max-w-[570px] text-sm leading-7 text-[#777E75]">
              Charging infrastructure for the different environments
              shaping India&apos;s mobility transition.
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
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
                  whileHover={{ y: -5 }}
                  className="group flex min-h-[175px] flex-col justify-between border border-[#E1E5DD] bg-[#F1F3ED] p-7 transition-all duration-300 hover:border-[#66816B] hover:bg-[#E7EEE5]"
                >
                  <div className="flex items-center justify-between">
                    <Icon
                      size={25}
                      strokeWidth={1.5}
                      className="text-[#66816B]"
                    />
                    <span className="text-[10px] font-semibold tracking-[2px] text-[#A6ADA2]">
                      {industry.id}
                    </span>
                  </div>

                  <h3 className="max-w-[250px] text-xl font-semibold tracking-[-0.6px]">
                    {industry.name}
                  </h3>
                </motion.div>
              );
            })}
          </motion.div>

          <div className="mt-8 flex justify-end">
            <Link
              href="/industries"
              className="group inline-flex items-center gap-3 text-sm font-semibold text-[#496B51]"
            >
              View industries
              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* REGISTRATION STRIP */}
      <section className="border-y border-[#E2E6DE] bg-[#F0F2EC] px-6 py-12 sm:px-10 lg:px-16">
        <div className="mx-auto grid max-w-[1300px] gap-8 md:grid-cols-[1fr_1.3fr] md:items-center">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[2.5px] text-[#66816B]">
              Registrations & business readiness
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-1.5px]">
              A business built to do business.
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {["GST Registered", "MSME Registered", "Current Account"].map(
              (item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 border border-[#DDE2D9] bg-[#F9FAF6] p-4"
                >
                  <Check size={17} className="shrink-0 text-[#66816B]" />
                  <span className="text-xs font-semibold text-[#4C574D]">
                    {item}
                  </span>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-[#1D2A22] px-6 py-24 text-white sm:px-10 lg:px-16 lg:py-32">
        <div className="absolute -right-24 -top-32 h-[450px] w-[450px] rounded-full border border-white/[0.06]" />
        <div className="absolute -right-8 -top-16 h-[320px] w-[320px] rounded-full border border-white/[0.06]" />

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative z-10 mx-auto flex max-w-[1300px] flex-col justify-between gap-12 lg:flex-row lg:items-end"
        >
          <div className="max-w-[750px]">
            <p className="mb-6 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[3px] text-[#9CC6A1]">
              <span className="h-[2px] w-8 bg-[#9CC6A1]" />
              Let&apos;s build together
            </p>

            <h2 className="text-4xl font-semibold leading-[1.08] tracking-[-2px] sm:text-6xl lg:text-7xl">
              Have an infrastructure project in mind?
            </h2>

            <p className="mt-7 max-w-[520px] text-sm leading-8 text-white/55">
              Tell us about your EV charging or electrical infrastructure
              requirements. Let&apos;s discuss how CharzBox can support
              your project.
            </p>
          </div>

          <Link
            href="/contact"
            className="group inline-flex shrink-0 items-center justify-between gap-10 rounded-full bg-[#A9C7A7] py-4 pl-7 pr-4 text-sm font-bold text-[#1D2A22] transition-all duration-300 hover:bg-white"
          >
            Start a conversation
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1D2A22] text-white transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight size={18} />
            </span>
          </Link>
        </motion.div>
      </section>
    </main>
  );
}
