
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
      <motion.header
        initial={{ y: -35, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 z-50 w-full border-b border-[#202820]/[0.08] bg-[#F7F7F2]/95 backdrop-blur-xl"
      >
        <div className="mx-auto flex h-[82px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-14">

          {/* BRAND */}
          <Link
            href="/"
            className="group flex h-12 items-center"
            aria-label="CharzBox Home"
          >
            <Image
              src="/logo/logo.jpeg"
              alt="CharzBox - EV Charging and Infrastructure Solutions"
              width={184}
              height={92}
              priority
              className="h-12 w-auto max-w-[184px] object-contain mix-blend-multiply transition-opacity duration-300 group-hover:opacity-90"
            />
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`group relative px-[17px] py-3 text-[13px] font-medium transition-colors duration-300 ${
                  isActive(link.href)
                    ? "text-[#496B51]"
                    : "text-[#62675F] hover:text-[#263D30]"
                }`}
              >
                {link.name}

                <span
                  className={`absolute bottom-[3px] left-[17px] h-[2px] rounded-full bg-[#66816B] transition-all duration-300 ${
                    isActive(link.href)
                      ? "w-[calc(100%-34px)]"
                      : "w-0 group-hover:w-[calc(100%-34px)]"
                  }`}
                />
              </Link>
            ))}
          </nav>

          {/* DESKTOP CTA */}
          <div className="hidden lg:block">
            <Link
              href="/contact"
              className="group flex items-center gap-3 rounded-full bg-[#263D30] py-[13px] pl-6 pr-[14px] text-[12px] font-semibold tracking-wide text-white transition-all duration-300 hover:bg-[#3D5B45] hover:shadow-[0_8px_25px_rgba(38,61,48,0.16)]"
            >
              Let's Talk
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight size={15} />
              </span>
            </Link>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#263D30]/15 text-[#263D30] transition-all hover:bg-[#263D30] hover:text-white lg:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={menuOpen ? "close" : "menu"}
                initial={{ opacity: 0, rotate: -45, scale: 0.7 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 45, scale: 0.7 }}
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
            className="fixed inset-x-0 top-[82px] z-40 border-b border-[#263D30]/10 bg-[#F7F7F2] px-6 pb-8 pt-5 shadow-[0_25px_45px_rgba(32,40,32,0.09)] lg:hidden"
          >
            <div className="mx-auto max-w-[600px]">
              <div className="mb-5 flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-[2.5px] text-[#92958B]">
                  Navigation
                </span>
                <span className="text-[10px] font-medium text-[#92958B]">
                  EXPLORE CHARZBOX
                </span>
              </div>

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
                      className={`flex items-center justify-between border-b border-[#263D30]/10 py-[17px] text-[17px] font-medium transition-colors ${
                        isActive(link.href)
                          ? "text-[#66816B]"
                          : "text-[#263D30] hover:text-[#66816B]"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span className="text-[10px] text-[#A2A69A]">
                          0{index + 1}
                        </span>
                        {link.name}
                      </span>

                      <MoveUpRight
                        size={17}
                        className={isActive(link.href) ? "text-[#66816B]" : "text-[#A2A69A]"}
                      />
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className="mt-7 flex w-full items-center justify-between rounded-full bg-[#263D30] px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#3D5B45]"
              >
                Let's Discuss Your Project
                <ArrowUpRight size={18} />
              </Link>

              <p className="mt-6 text-center text-[10px] tracking-[1.5px] text-[#92958B]">
                RELIABLE EV INFRASTRUCTURE PARTNER
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
