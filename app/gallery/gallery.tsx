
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
  const [activeCategory, setActiveCategory] = useState("All Projects");
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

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
    const next = (currentIndex + 1) % filteredItems.length;
    setSelectedImage(filteredItems[next].id);
  };

  const prevImage = () => {
    const prev =
      (currentIndex - 1 + filteredItems.length) %
      filteredItems.length;

    setSelectedImage(filteredItems[prev].id);
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#050805] text-white">

      {/* Background Glow */}
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute -top-40 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-[#7CFC00]/10 blur-[150px]" />
        <div className="absolute right-0 top-[40%] h-[400px] w-[400px] rounded-full bg-green-900/10 blur-[120px]" />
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
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#9BE83F]/30 bg-[#9BE83F]/10">
              <Images className="h-5 w-5 text-[#9BE83F]" />
            </div>

            <span className="text-xs font-semibold uppercase tracking-[0.35em] text-[#9BE83F]">
              Our Visual Journey
            </span>
          </div>

          <div className="grid items-end gap-10 lg:grid-cols-2">
            <div>
              <h1 className="text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl lg:text-8xl">
                Powering
                <br />
                <span className="bg-gradient-to-r from-[#B7FF5A] via-[#7CFC00] to-[#168A2B] bg-clip-text text-transparent">
                  Tomorrow.
                </span>
              </h1>
            </div>

            <div className="max-w-xl lg:justify-self-end">
              <p className="text-base leading-8 text-gray-400 sm:text-lg">
                Explore our world of intelligent EV charging
                solutions, cutting-edge infrastructure, and
                innovative installations. Every project reflects
                our commitment to a greener future.
              </p>

              <div className="mt-8 flex items-center gap-4">
                <div className="h-px w-12 bg-[#9BE83F]" />
                <span className="text-sm tracking-widest text-[#9BE83F]">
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
              className="group flex items-center gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5 transition-all duration-300 hover:border-[#9BE83F]/30 hover:bg-[#9BE83F]/[0.04]"
            >
              <item.icon className="h-6 w-6 text-[#9BE83F] transition-transform group-hover:scale-110" />

              <div>
                <h3 className="font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-gray-500">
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
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#9BE83F]">
                Discover Our Work
              </p>

              <h2 className="text-3xl font-bold sm:text-5xl">
                Project <span className="text-gray-500">Gallery</span>
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-7 text-gray-500">
              A closer look at our vision, technology, and
              commitment to sustainable mobility.
            </p>
          </div>

          {/* FILTERS */}
          <div className="mb-10 flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full border px-5 py-3 text-sm font-medium transition-all duration-300 ${
                  activeCategory === category
                    ? "border-[#9BE83F] bg-[#9BE83F] text-black shadow-[0_0_25px_rgba(155,232,63,0.15)]"
                    : "border-white/10 bg-white/[0.03] text-gray-400 hover:border-[#9BE83F]/40 hover:text-white"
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
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.35 }}
                  className={`group relative cursor-pointer overflow-hidden rounded-3xl border border-white/[0.07] bg-[#101510] ${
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

                    {/* OVERLAY */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95" />

                    {/* TOP BADGE */}
                    <div className="absolute left-5 top-5">
                      <span className="rounded-full border border-[#9BE83F]/30 bg-black/50 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B7FF5A] backdrop-blur-xl">
                        {item.category}
                      </span>
                    </div>

                    {/* BOTTOM CONTENT */}
                    <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                      <div className="mb-4 flex items-center justify-between">
                        <span className="text-xs tracking-[0.2em] text-gray-400">
                          PROJECT 0{index + 1}
                        </span>

                        <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#9BE83F]/30 bg-[#9BE83F]/10 transition-all duration-300 group-hover:bg-[#9BE83F]">
                          <ArrowUpRight className="h-5 w-5 text-[#9BE83F] transition-colors group-hover:text-black" />
                        </div>
                      </div>

                      <h3 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
                        {item.title}
                      </h3>

                      <div className="mt-4 h-[2px] w-12 bg-[#9BE83F] transition-all duration-500 group-hover:w-24" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* EMPTY STATE */}
          {filteredItems.length === 0 && (
            <div className="py-20 text-center text-gray-500">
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
          className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-[#9BE83F]/20 bg-gradient-to-br from-[#11200D] via-[#0A1009] to-black p-8 sm:p-14 lg:p-20"
        >
          <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-[#9BE83F]/10 blur-[100px]" />

          <div className="relative z-10 max-w-2xl">
            <div className="mb-6 flex items-center gap-3">
              <Zap className="h-5 w-5 text-[#9BE83F]" />
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#9BE83F]">
                Let's Build The Future
              </span>
            </div>

            <h2 className="text-4xl font-bold leading-tight sm:text-6xl">
              Ready to power
              <br />
              <span className="text-[#9BE83F]">
                your next project?
              </span>
            </h2>

            <p className="mt-6 max-w-lg leading-7 text-gray-400">
              Partner with CharzBox for smart, reliable, and
              future-ready EV charging infrastructure.
            </p>

            <a
              href="/contact"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#9BE83F] px-7 py-4 font-semibold text-black transition-all duration-300 hover:scale-105 hover:bg-[#B7FF5A]"
            >
              Get In Touch
              <ArrowUpRight className="h-5 w-5" />
            </a>
          </div>
        </motion.div>
      </section>

      {/* FULLSCREEN IMAGE PREVIEW */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-5 backdrop-blur-xl"
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute right-6 top-6 z-20 rounded-full border border-white/10 bg-white/5 p-3 text-white transition hover:bg-[#9BE83F] hover:text-black"
            >
              <X className="h-6 w-6" />
            </button>

            <button
              onClick={prevImage}
              className="absolute left-4 z-20 rounded-full border border-white/10 bg-white/5 p-3 text-white hover:bg-[#9BE83F] hover:text-black sm:left-10"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <button
              onClick={nextImage}
              className="absolute right-4 z-20 rounded-full border border-white/10 bg-white/5 p-3 text-white hover:bg-[#9BE83F] hover:text-black sm:right-10"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            {filteredItems.find((item) => item.id === selectedImage) && (
              <motion.div
                key={selectedImage}
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="relative h-[75vh] w-full max-w-5xl"
              >
                <Image
                  src={
                    filteredItems.find(
                      (item) => item.id === selectedImage
                    )!.image
                  }
                  alt={
                    filteredItems.find(
                      (item) => item.id === selectedImage
                    )!.title
                  }
                  fill
                  className="rounded-2xl object-contain"
                  sizes="90vw"
                />
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
