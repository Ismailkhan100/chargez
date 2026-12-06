
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  Zap,
  ShieldCheck,
  Building2,
  Target,
  Eye,
  CheckCircle2,
  MoveUpRight,
  HardHat,
  Workflow,
} from "lucide-react";

const NAVY = "#061A38";
const GREEN = "#32D400";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 35 },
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

const principles = [
  {
    number: "01",
    title: "Experienced project execution team",
    description:
      "A practical approach to planning and executing infrastructure projects with attention to site requirements.",
    icon: HardHat,
  },
  {
    number: "02",
    title: "End-to-end EV infrastructure support",
    description:
      "Support across charger installation, electrical infrastructure, commissioning and project coordination.",
    icon: Zap,
  },
  {
    number: "03",
    title: "Commercial & residential expertise",
    description:
      "Infrastructure solutions designed around the needs of different property and project environments.",
    icon: Building2,
  },
  {
    number: "04",
    title: "Strong vendor & contractor network",
    description:
      "Coordination with relevant vendors and contractors to support project execution.",
    icon: Workflow,
  },
  {
    number: "05",
    title: "Safety & quality focused execution",
    description:
      "A focus on electrical safety practices, quality workmanship and proper project handover.",
    icon: ShieldCheck,
  },
  {
    number: "06",
    title: "Timely delivery & coordination",
    description:
      "Organised communication and coordination throughout the project lifecycle.",
    icon: CheckCircle2,
  },
];

const capabilities = [
  "EV charger installation",
  "Electrical infrastructure",
  "EPC execution",
  "Testing & commissioning",
  "Project coordination",
  "Maintenance support",
];

export default function AboutPage() {
  return (
    <main className="overflow-hidden bg-white text-[#061A38]">
      {/* HERO */}
      <section className="relative min-h-[680px] overflow-hidden bg-[#061A38] text-white md:min-h-[760px]">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1593941707882-a5bba14938c7?q=85&w=2200&auto=format&fit=crop"
            alt="Modern electric vehicle charging infrastructure"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-35"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#061A38] via-[#061A38]/90 to-[#061A38]/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#061A38] via-transparent to-black/10" />
        </div>

        <div className="relative mx-auto flex min-h-[680px] max-w-[1440px] flex-col justify-center px-6 pb-24 pt-36 md:min-h-[760px] md:px-14 lg:px-24">
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="max-w-5xl"
          >
            <motion.div variants={fadeUp} className="mb-8 flex items-center gap-3">
              <span className="h-px w-12 bg-[#32D400]" />

              <span className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#32D400]">
                About CharzBox
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="max-w-5xl text-5xl font-medium leading-[1.08] tracking-[-0.055em] sm:text-6xl md:text-7xl lg:text-[92px]"
            >
              Building the
              <br />
              infrastructure
              <br />
              <span className="text-[#32D400]">behind tomorrow.</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-9 max-w-2xl text-base leading-8 text-white/70 md:text-lg"
            >
              We are VBEZT Infra & Solutions, operating under the brand
              CharzBox — a Bengaluru-based company focused on EV charging
              infrastructure and electrical solutions.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/services"
                className="group inline-flex items-center gap-3 rounded-full bg-[#32D400] px-7 py-4 text-sm font-semibold text-[#061A38] transition-all duration-300 hover:bg-white"
              >
                Explore our services
                <ArrowUpRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-3 rounded-full border border-white/30 px-7 py-4 text-sm font-medium text-white transition-all duration-300 hover:border-[#32D400] hover:bg-[#32D400]/10"
              >
                Get in touch
                <ArrowRight size={17} />
              </Link>
            </motion.div>
          </motion.div>

          <div className="absolute bottom-8 left-6 right-6 flex items-center justify-between border-t border-white/15 pt-5 md:left-14 md:right-14 lg:left-24 lg:right-24">
            <span className="text-[10px] uppercase tracking-[0.25em] text-white/50">
              VBEZT Infra & Solutions
            </span>

            <span className="text-[10px] uppercase tracking-[0.25em] text-white/50">
              Bengaluru, India
            </span>
          </div>
        </div>
      </section>

      {/* COMPANY INTRO */}
      <section className="px-6 py-24 md:px-14 md:py-32 lg:px-24">
        <div className="mx-auto grid max-w-[1280px] gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-9 bg-[#32D400]" />

              <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#061A38]/60">
                Who we are
              </span>
            </div>

            <h2 className="text-4xl font-medium leading-[1.15] tracking-[-0.045em] md:text-5xl lg:text-[58px]">
              More than
              <br />
              infrastructure.
              <br />
              <span className="text-[#061A38]/55">A reliable partner.</span>
            </h2>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="flex flex-col justify-center"
          >
            <p className="text-xl leading-9 text-[#061A38]/85 md:text-2xl md:leading-10">
              VBEZT Infra & Solutions, operating under the brand{" "}
              <span className="font-semibold text-[#061A38]">CharzBox</span>,
              is a Bengaluru-based EV charging and infrastructure solutions
              company.
            </p>

            <p className="mt-7 text-base leading-8 text-[#061A38]/60">
              We specialise in EV charger installation, electrical
              infrastructure, EPC execution and commissioning for residential,
              commercial and enterprise projects. Our approach is centred on
              reliable execution, technical expertise, safety and quality
              workmanship.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-[#061A38]/10 pt-7">
              <div>
                <span className="mb-2 block text-3xl font-medium tracking-tight">
                  EV
                </span>
                <span className="text-xs uppercase tracking-[0.16em] text-[#061A38]/50">
                  Charging infrastructure
                </span>
              </div>

              <div>
                <span className="mb-2 block text-3xl font-medium tracking-tight">
                  EPC
                </span>
                <span className="text-xs uppercase tracking-[0.16em] text-[#061A38]/50">
                  Electrical solutions
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* IMAGE + STATEMENT */}
      <section className="px-6 pb-24 md:px-14 lg:px-24">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="relative mx-auto max-w-[1440px] overflow-hidden bg-[#F3F6F1]"
        >
          <div className="grid min-h-[480px] lg:grid-cols-[1.1fr_0.9fr]">
            <div className="relative min-h-[350px]">
              <Image
                src="https://images.unsplash.com/photo-1593941707882-a5bba14938c7?q=85&w=1400&auto=format&fit=crop"
                alt="EV charging station installation"
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover"
              />
            </div>

            <div className="flex flex-col justify-center px-8 py-14 md:px-14 lg:px-16">
              <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#061A38]/60">
                What drives us
              </span>

              <h2 className="mt-7 text-4xl font-medium leading-[1.15] tracking-[-0.045em] md:text-5xl">
                Powering what&apos;s next.
              </h2>

              <p className="mt-7 max-w-lg text-base leading-8 text-[#061A38]/60">
                We work towards building reliable and scalable EV
                infrastructure that supports the future of sustainable
                mobility across India.
              </p>

              <div className="mt-9 flex items-center gap-3 text-sm font-semibold text-[#061A38]">
                <span className="h-px w-10 bg-[#32D400]" />
                Built around reliability and execution
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* VISION & MISSION */}
      <section className="bg-[#061A38] px-6 py-24 text-white md:px-14 md:py-32 lg:px-24">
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
                Vision & mission
              </span>
            </div>

            <h2 className="max-w-3xl text-4xl font-medium tracking-[-0.045em] md:text-6xl">
              A clear direction.
              <br />
              <span className="text-[#32D400]">A meaningful purpose.</span>
            </h2>
          </motion.div>

          <div className="mt-16 grid gap-5 lg:grid-cols-2">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="group relative min-h-[350px] border border-white/10 bg-white/[0.035] p-8 transition-colors duration-500 hover:bg-white/[0.07] md:p-12"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 text-[#32D400]">
                  <Eye size={20} />
                  <span className="text-[10px] font-bold uppercase tracking-[0.28em]">
                    Our vision
                  </span>
                </div>

                <MoveUpRight
                  size={20}
                  className="text-white/30 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </div>

              <p className="mt-16 max-w-xl text-2xl leading-[1.5] tracking-[-0.025em] text-white/90 md:text-3xl">
                To build reliable and scalable EV infrastructure that supports
                the future of{" "}
                <span className="text-[#32D400]">sustainable mobility</span>{" "}
                across India.
              </p>

              <div className="absolute bottom-8 left-8 h-px w-16 bg-[#32D400] md:left-12" />
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="group relative min-h-[350px] border border-white/10 bg-white/[0.035] p-8 transition-colors duration-500 hover:bg-white/[0.07] md:p-12"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 text-[#32D400]">
                  <Target size={20} />
                  <span className="text-[10px] font-bold uppercase tracking-[0.28em]">
                    Our mission
                  </span>
                </div>

                <MoveUpRight
                  size={20}
                  className="text-white/30 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </div>

              <p className="mt-16 max-w-xl text-2xl leading-[1.5] tracking-[-0.025em] text-white/90 md:text-3xl">
                Deliver high-quality EV charging and electrical infrastructure
                through{" "}
                <span className="text-[#32D400]">efficient execution</span>,
                technical expertise, safety standards and long-term client
                trust.
              </p>

              <div className="absolute bottom-8 left-8 h-px w-16 bg-[#32D400] md:left-12" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* WHY CHARZBOX */}
      <section className="px-6 py-24 md:px-14 md:py-32 lg:px-24">
        <div className="mx-auto max-w-[1280px]">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="lg:sticky lg:top-32 lg:h-fit"
            >
              <div className="mb-7 flex items-center gap-3">
                <span className="h-px w-9 bg-[#32D400]" />

                <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#061A38]/60">
                  Why CharzBox
                </span>
              </div>

              <h2 className="text-4xl font-medium leading-[1.15] tracking-[-0.045em] md:text-5xl">
                Built on
                <br />
                <span className="text-[#061A38]/55">strong principles.</span>
              </h2>

              <p className="mt-7 max-w-md text-base leading-8 text-[#061A38]/60">
                Our approach brings together project execution, technical
                support, safety and coordination to deliver dependable
                infrastructure solutions.
              </p>

              <Link
                href="/contact"
                className="group mt-9 inline-flex items-center gap-3 border-b border-[#32D400] pb-2 text-sm font-semibold text-[#061A38]"
              >
                Work with us
                <ArrowUpRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </motion.div>

            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              className="divide-y divide-[#061A38]/10 border-t border-[#061A38]/10"
            >
              {principles.map((item) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    variants={fadeUp}
                    key={item.number}
                    className="group grid gap-5 py-7 transition-all duration-300 md:grid-cols-[55px_1fr_42px] md:items-center"
                  >
                    <span className="text-xs font-medium tracking-widest text-[#061A38]/35">
                      {item.number}
                    </span>

                    <div>
                      <h3 className="text-xl font-medium tracking-tight transition-colors group-hover:text-[#061A38]/60 md:text-2xl">
                        {item.title}
                      </h3>

                      <p className="mt-3 max-w-xl text-sm leading-7 text-[#061A38]/55">
                        {item.description}
                      </p>
                    </div>

                    <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#061A38]/10 text-[#061A38] transition-all duration-300 group-hover:border-[#32D400] group-hover:bg-[#32D400]">
                      <Icon size={19} strokeWidth={1.6} />
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </section>

      {/* OUR APPROACH */}
      <section className="bg-[#F3F6F1] px-6 py-24 md:px-14 md:py-28 lg:px-24">
        <div className="mx-auto max-w-[1280px]">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="max-w-3xl"
          >
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-9 bg-[#32D400]" />

              <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#061A38]/60">
                Our capabilities
              </span>
            </div>

            <h2 className="text-4xl font-medium leading-[1.15] tracking-[-0.045em] md:text-6xl">
              One partner.
              <br />
              <span className="text-[#061A38]/55">Connected solutions.</span>
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-8 text-[#061A38]/60">
              Our work brings together EV charging, electrical infrastructure
              and project support services to address different project
              requirements.
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
          >
            {capabilities.map((item, index) => (
              <motion.div
                variants={fadeUp}
                key={item}
                className="group flex min-h-[115px] items-center justify-between border border-[#061A38]/10 bg-white px-6 py-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#32D400] hover:shadow-[0_12px_35px_rgba(6,26,56,0.06)]"
              >
                <div className="flex items-center gap-4">
                  <span className="text-xs text-[#061A38]/35">
                    0{index + 1}
                  </span>

                  <span className="text-base font-medium">{item}</span>
                </div>

                <ArrowUpRight
                  size={18}
                  className="text-[#061A38]/50 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#32D400]"
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="relative overflow-hidden bg-[#061A38] px-6 py-24 text-white md:px-14 md:py-32 lg:px-24">
        <div className="pointer-events-none absolute -right-20 -top-32 h-[450px] w-[450px] rounded-full border border-white/[0.07]" />

        <div className="pointer-events-none absolute -right-5 -top-16 h-[320px] w-[320px] rounded-full border border-[#32D400]/20" />

        <div className="pointer-events-none absolute right-20 top-20 h-32 w-32 rounded-full bg-[#32D400]/10 blur-3xl" />

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-12 lg:flex-row lg:items-end"
        >
          <div>
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-9 bg-[#32D400]" />

              <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#32D400]">
                Let&apos;s build together
              </span>
            </div>

            <h2 className="max-w-3xl text-4xl font-medium leading-[1.13] tracking-[-0.045em] md:text-6xl lg:text-7xl">
              Have a project
              <br />
              <span className="text-[#32D400]">in mind?</span>
            </h2>

            <p className="mt-7 max-w-xl text-base leading-8 text-white/60">
              Let&apos;s discuss your EV charging or electrical infrastructure
              requirements and explore how we can support your project.
            </p>
          </div>

          <Link
            href="/contact"
            className="group inline-flex shrink-0 items-center gap-5 rounded-full bg-[#32D400] px-8 py-5 text-sm font-semibold text-[#061A38] transition-all duration-300 hover:bg-white"
          >
            Start a conversation

            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#061A38] text-white transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight size={18} />
            </span>
          </Link>
        </motion.div>
      </section>
    </main>
  );
}
