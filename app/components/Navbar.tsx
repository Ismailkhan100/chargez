
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Menu,
  X,
  MoveUpRight,
} from "lucide-react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Projects", href: "/projects" },
  { name: "Industries", href: "/industries" },
  { name: "Gallery", href: "/gallery" },
];

const BLUE = "#064DAA";
const GREEN = "#32D400";

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const isActive = (href: string) => pathname === href;

  return (
    <>
      {/* NAVBAR */}
      <motion.header
        initial={{ y: -35, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          duration: 0.7,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="fixed left-0 top-0 z-50 w-full border-b border-blue-900/[0.07] bg-white/95 backdrop-blur-xl"
      >
        <div className="mx-auto flex h-[86px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-14">

          {/* BRAND LOGO */}
          <Link
            href="/"
            aria-label="CharzBox Home"
            className="group flex shrink-0 items-center"
          >
            <Image
              src="/logo/logo.jpeg"
              alt="CharzBox EV Charging and Infrastructure Solutions"
              width={230}
              height={115}
              priority
              className="h-[58px] w-auto max-w-[200px] object-contain transition-transform duration-300 group-hover:scale-[1.03] sm:max-w-[220px]"
            />
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden items-center gap-0.5 xl:flex">
            {navLinks.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                className={`group relative px-3.5 py-4 text-[11px] font-bold uppercase tracking-[1.2px] transition-colors duration-300 2xl:px-4 ${
                  isActive(link.href)
                    ? "text-[#064DAA]"
                    : "text-[#343D4A] hover:text-[#064DAA]"
                }`}
              >
                {link.name}

                <span
                  className={`absolute bottom-[7px] left-3.5 h-[2px] rounded-full transition-all duration-300 2xl:left-4 ${
                    isActive(link.href)
                      ? "w-[calc(100%-28px)] bg-[#32D400]"
                      : "w-0 bg-[#32D400] group-hover:w-[calc(100%-28px)]"
                  }`}
                />

                {/* Active Indicator */}
                {isActive(link.href) && (
                  <motion.span
                    layoutId="navActive"
                    className="absolute -top-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#32D400]"
                  />
                )}
              </Link>
            ))}
          </nav>

          {/* DESKTOP CTA */}
          <div className="hidden xl:block">
            <Link
              href="/contact"
              className="group relative flex items-center gap-3 overflow-hidden rounded-full bg-[#064DAA] py-[13px] pl-6 pr-3.5 text-[11px] font-bold uppercase tracking-[1.2px] text-white transition-all duration-300 hover:shadow-[0_8px_25px_rgba(6,77,170,0.22)]"
            >
              <span className="absolute inset-0 origin-left scale-x-0 bg-[#32D400] transition-transform duration-500 group-hover:scale-x-100" />

              <span className="relative z-10 transition-colors duration-300 group-hover:text-[#064DAA]">
                Let's Talk
              </span>

              <span className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/15 transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#064DAA]/10">
                <ArrowUpRight
                  size={16}
                  className="transition-colors group-hover:text-[#064DAA]"
                />
              </span>
            </Link>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#064DAA]/15 text-[#064DAA] transition-all duration-300 hover:bg-[#064DAA] hover:text-white xl:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={menuOpen ? "close" : "menu"}
                initial={{
                  opacity: 0,
                  rotate: -45,
                  scale: 0.7,
                }}
                animate={{
                  opacity: 1,
                  rotate: 0,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  rotate: 45,
                  scale: 0.7,
                }}
                transition={{ duration: 0.18 }}
              >
                {menuOpen ? <X size={21} /> : <Menu size={21} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </motion.header>

      {/* MOBILE NAVIGATION */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed inset-x-0 top-[86px] z-40 border-b border-[#064DAA]/10 bg-white px-6 pb-8 pt-5 shadow-[0_25px_45px_rgba(6,77,170,0.08)] xl:hidden"
          >
            <div className="mx-auto max-w-[600px]">

              {/* MOBILE HEADER */}
              <div className="mb-5 flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-[2.5px] text-[#064DAA]">
                  Navigation
                </span>

                <span className="text-[10px] font-semibold uppercase tracking-[1.5px] text-[#32D400]">
                  Explore CharzBox
                </span>
              </div>

              {/* LINKS */}
              <nav className="flex flex-col">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: index * 0.06,
                      duration: 0.3,
                    }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className={`flex items-center justify-between border-b border-[#064DAA]/10 py-[17px] text-[14px] font-bold uppercase tracking-[1.1px] transition-colors ${
                        isActive(link.href)
                          ? "text-[#064DAA]"
                          : "text-[#343D4A] hover:text-[#064DAA]"
                      }`}
                    >
                      <span className="flex items-center gap-4">
                        <span className="text-[10px] font-bold text-[#32D400]">
                          0{index + 1}
                        </span>

                        {link.name}
                      </span>

                      <MoveUpRight
                        size={17}
                        className={
                          isActive(link.href)
                            ? "text-[#32D400]"
                            : "text-[#A3AAB5]"
                        }
                      />
                    </Link>
                  </motion.div>
                ))}
              </nav>

              {/* MOBILE CTA */}
              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className="group mt-7 flex w-full items-center justify-between rounded-full bg-[#064DAA] px-6 py-4 text-[12px] font-bold uppercase tracking-[1px] text-white transition-all duration-300 hover:bg-[#32D400] hover:text-[#064DAA]"
              >
                Let's Discuss Your Project

                <ArrowUpRight
                  size={18}
                  className="transition-transform duration-300 group-hover:rotate-45"
                />
              </Link>

              {/* BRAND TAGLINE */}
              <div className="mt-7 flex items-center justify-center gap-2">
                <span className="h-[2px] w-6 bg-[#32D400]" />

                <p className="text-center text-[9px] font-semibold uppercase tracking-[1.5px] text-[#064DAA]">
                  EV Charging & Infrastructure Solutions
                </p>

                <span className="h-[2px] w-6 bg-[#32D400]" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
