
"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Zap,
  X,
  ChevronLeft,
  ChevronRight,
  Images,
  BatteryCharging,
} from "lucide-react";

const categories = [
  "All Projects",
  "EV Charging",
  "Installation",
  "Infrastructure",
  "Equipment",
];

const galleryItems = [
  {
    id: 1,
    title: "Premium EV Charging Station",
    category: "EV Charging",
    image:
      "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?q=80&w=1200",
    size: "large",
  },
  {
    id: 2,
    title: "Modern Charging Infrastructure",
    category: "Infrastructure",
    image:
      "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?q=80&w=1200",
    size: "small",
  },
  {
    id: 3,
    title: "Electric Vehicle Technology",
    category: "Equipment",
    image:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1200",
    size: "small",
  },
  {
    id: 4,
    title: "Smart Charging Solutions",
    category: "EV Charging",
    image:
      "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?q=80&w=1200",
    size: "small",
  },
  {
    id: 5,
    title: "Professional EV Installation",
    category: "Installation",
    image:
      "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?q=80&w=1200",
    size: "large",
  },
  {
    id: 6,
    title: "Next Generation Charging",
    category: "Infrastructure",
    image:
      "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?q=80&w=1200",
    size: "small",
  },
];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] =
    useState("All Projects");

  const [selectedImage, setSelectedImage] =
    useState<number | null>(null);

  const filteredItems =
    activeCategory === "All Projects"
      ? galleryItems
      : galleryItems.filter(
          (item) => item.category === activeCategory
        );

  const currentIndex = filteredItems.findIndex(
    (item) => item.id === selectedImage
  );

  const nextImage = () => {
    if (filteredItems.length === 0) return;

    const next =
      (currentIndex + 1) % filteredItems.length;

    setSelectedImage(filteredItems[next].id);
  };

  const prevImage = () => {
    if (filteredItems.length === 0) return;

    const prev =
      (currentIndex - 1 + filteredItems.length) %
      filteredItems.length;

    setSelectedImage(filteredItems[prev].id);
  };

  const selectedItem = filteredItems.find(
    (item) => item.id === selectedImage
  );

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#030B1B] text-white">

      {/* BACKGROUND GLOW */}
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute -top-40 left-1/2 h-[550px] w-[550px] -translate-x-1/2 rounded-full bg-[#32D400]/10 blur-[150px]" />

        <div className="absolute right-0 top-[40%] h-[400px] w-[400px] rounded-full bg-blue-600/10 blur-[130px]" />

        <div className="absolute bottom-0 left-0 h-[350px] w-[350px] rounded-full bg-[#32D400]/[0.06] blur-[120px]" />
      </div>

      {/* HERO SECTION */}
      <section className="relative px-5 pb-16 pt-28 sm:px-10 lg:px-20 lg:pt-36">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-7xl"
        >
          <div className="mb-8 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#32D400]/30 bg-[#32D400]/10">
              <Images className="h-5 w-5 text-[#32D400]" />
            </div>

            <span className="text-xs font-semibold uppercase tracking-[0.35em] text-[#32D400]">
              Our Visual Journey
            </span>
          </div>

          <div className="grid items-end gap-10 lg:grid-cols-2">
            <div>
              <h1 className="text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl lg:text-8xl">
                Powering
                <br />

                <span className="bg-gradient-to-r from-[#32D400] via-[#65F52B] to-[#A4FF77] bg-clip-text text-transparent">
                  Tomorrow.
                </span>
              </h1>
            </div>

            <div className="max-w-xl lg:justify-self-end">
              <p className="text-base leading-8 text-slate-400 sm:text-lg">
                Explore our world of intelligent EV charging
                solutions, cutting-edge infrastructure, and
                innovative installations. Every project reflects
                our commitment to a greener future.
              </p>

              <div className="mt-8 flex items-center gap-4">
                <div className="h-px w-12 bg-[#32D400]" />

                <span className="text-sm tracking-widest text-[#32D400]">
                  CHARGE THE FUTURE
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* FEATURE STRIP */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mx-auto mt-16 grid max-w-7xl grid-cols-1 gap-4 sm:grid-cols-3"
        >
          {[
            {
              icon: Zap,
              title: "Smart Technology",
              text: "Intelligent charging solutions",
            },
            {
              icon: BatteryCharging,
              title: "Reliable Power",
              text: "Efficient energy infrastructure",
            },
            {
              icon: Images,
              title: "Our Projects",
              text: "Innovation in every installation",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="group flex items-center gap-4 rounded-2xl border border-white/[0.07] bg-[#061A38]/60 p-5 backdrop-blur-xl transition-all duration-300 hover:border-[#32D400]/40 hover:bg-[#32D400]/[0.05]"
            >
              <item.icon className="h-6 w-6 text-[#32D400] transition-transform duration-300 group-hover:scale-110" />

              <div>
                <h3 className="font-semibold text-white">
                  {item.title}
                </h3>

                <p className="mt-1 text-sm text-slate-400">
                  {item.text}
                </p>
              </div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* GALLERY SECTION */}
      <section className="relative px-5 pb-24 sm:px-10 lg:px-20">
        <div className="mx-auto max-w-7xl">

          {/* SECTION HEADER */}
          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#32D400]">
                Discover Our Work
              </p>

              <h2 className="text-3xl font-bold sm:text-5xl">
                Project{" "}
                <span className="text-slate-500">
                  Gallery
                </span>
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-7 text-slate-400">
              A closer look at our vision, technology, and
              commitment to sustainable mobility.
            </p>
          </div>

          {/* CATEGORY FILTERS */}
          <div className="mb-10 flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full border px-5 py-3 text-sm font-medium transition-all duration-300 ${
                  activeCategory === category
                    ? "border-[#32D400] bg-[#32D400] text-[#061A38] shadow-[0_0_25px_rgba(50,212,0,0.2)]"
                    : "border-white/10 bg-[#061A38]/60 text-slate-400 hover:border-[#32D400]/40 hover:text-white"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* IMAGE GRID */}
          <motion.div
            layout
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{
                    opacity: 0,
                    scale: 0.92,
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                  }}
                  exit={{
                    opacity: 0,
                    scale: 0.92,
                  }}
                  transition={{ duration: 0.35 }}
                  className={`group relative cursor-pointer overflow-hidden rounded-3xl border border-white/[0.07] bg-[#061A38] ${
                    item.size === "large"
                      ? "sm:row-span-2"
                      : ""
                  }`}
                  onClick={() => setSelectedImage(item.id)}
                >
                  <div
                    className={`relative w-full overflow-hidden ${
                      item.size === "large"
                        ? "h-[420px] sm:h-[600px]"
                        : "h-[280px] sm:h-[290px]"
                    }`}
                  >
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />

                    {/* IMAGE OVERLAY */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#030B1B] via-[#061A38]/20 to-transparent opacity-85 transition-opacity duration-500 group-hover:opacity-95" />

                    {/* TOP CATEGORY BADGE */}
                    <div className="absolute left-5 top-5">
                      <span className="rounded-full border border-[#32D400]/30 bg-[#061A38]/80 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#65F52B] backdrop-blur-xl">
                        {item.category}
                      </span>
                    </div>

                    {/* BOTTOM CONTENT */}
                    <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                      <div className="mb-4 flex items-center justify-between">
                        <span className="text-xs tracking-[0.2em] text-slate-400">
                          PROJECT 0{index + 1}
                        </span>

                        <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#32D400]/30 bg-[#32D400]/10 transition-all duration-300 group-hover:bg-[#32D400]">
                          <ArrowUpRight className="h-5 w-5 text-[#32D400] transition-colors group-hover:text-[#061A38]" />
                        </div>
                      </div>

                      <h3 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
                        {item.title}
                      </h3>

                      <div className="mt-4 h-[2px] w-12 bg-[#32D400] transition-all duration-500 group-hover:w-24" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* EMPTY STATE */}
          {filteredItems.length === 0 && (
            <div className="py-20 text-center text-slate-400">
              No projects found in this category.
            </div>
          )}
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="relative px-5 pb-24 sm:px-10 lg:px-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-[#32D400]/20 bg-gradient-to-br from-[#0B2A25] via-[#061A38] to-[#030B1B] p-8 sm:p-14 lg:p-20"
        >
          {/* CTA GLOW */}
          <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-[#32D400]/10 blur-[100px]" />

          <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#32D400]/50 to-transparent" />

          <div className="relative z-10 max-w-2xl">
            <div className="mb-6 flex items-center gap-3">
              <Zap className="h-5 w-5 text-[#32D400]" />

              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#32D400]">
                Let's Build The Future
              </span>
            </div>

            <h2 className="text-4xl font-bold leading-tight sm:text-6xl">
              Ready to power
              <br />

              <span className="text-[#32D400]">
                your next project?
              </span>
            </h2>

            <p className="mt-6 max-w-lg leading-7 text-slate-400">
              Partner with CharzBox for smart, reliable, and
              future-ready EV charging infrastructure.
            </p>

            <a
              href="/contact"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#32D400] px-7 py-4 font-semibold text-[#061A38] transition-all duration-300 hover:scale-105 hover:bg-[#65F52B] hover:shadow-[0_0_30px_rgba(50,212,0,0.2)]"
            >
              Get In Touch

              <ArrowUpRight className="h-5 w-5" />
            </a>
          </div>
        </motion.div>
      </section>

      {/* FULLSCREEN IMAGE PREVIEW */}
      <AnimatePresence>
        {selectedImage !== null && selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#030B1B]/95 p-5 backdrop-blur-xl"
          >
            {/* CLOSE BUTTON */}
            <button
              onClick={() => setSelectedImage(null)}
              aria-label="Close image preview"
              className="absolute right-6 top-6 z-20 rounded-full border border-white/10 bg-[#061A38] p-3 text-white transition hover:bg-[#32D400] hover:text-[#061A38]"
            >
              <X className="h-6 w-6" />
            </button>

            {/* PREVIOUS BUTTON */}
            <button
              onClick={prevImage}
              aria-label="Previous image"
              className="absolute left-4 z-20 rounded-full border border-white/10 bg-[#061A38]/80 p-3 text-white transition hover:bg-[#32D400] hover:text-[#061A38] sm:left-10"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            {/* NEXT BUTTON */}
            <button
              onClick={nextImage}
              aria-label="Next image"
              className="absolute right-4 z-20 rounded-full border border-white/10 bg-[#061A38]/80 p-3 text-white transition hover:bg-[#32D400] hover:text-[#061A38] sm:right-10"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            {/* PREVIEW IMAGE */}
            <motion.div
              key={selectedImage}
              initial={{
                scale: 0.95,
                opacity: 0,
              }}
              animate={{
                scale: 1,
                opacity: 1,
              }}
              className="relative h-[75vh] w-full max-w-5xl"
            >
              <Image
                src={selectedItem.image}
                alt={selectedItem.title}
                fill
                className="rounded-2xl object-contain"
                sizes="90vw"
              />

              {/* IMAGE TITLE */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full border border-[#32D400]/20 bg-[#061A38]/90 px-5 py-3 text-center backdrop-blur-xl">
                <p className="text-sm font-semibold text-white">
                  {selectedItem.title}
                </p>

                <p className="mt-1 text-xs uppercase tracking-widest text-[#32D400]">
                  {selectedItem.category}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
