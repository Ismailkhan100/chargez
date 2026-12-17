
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";

const particles = [
  { x: -240, y: -130, delay: 0.2 },
  { x: 210, y: -160, delay: 0.5 },
  { x: -280, y: 90, delay: 0.7 },
  { x: 260, y: 120, delay: 0.4 },
  { x: -100, y: 190, delay: 0.9 },
  { x: 120, y: -210, delay: 0.3 },
  { x: 300, y: -40, delay: 0.8 },
  { x: -320, y: -20, delay: 0.6 },
];

const brandLetters = "CHARZBOX".split("");

export default function CharzboxIntro() {
  const [showIntro, setShowIntro] = useState(true);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowIntro(false);
    }, reduceMotion ? 2500 : 7500);

    return () => clearTimeout(timer);
  }, [reduceMotion]);

  return (
    <AnimatePresence>
      {showIntro && (
        <motion.div
          className="fixed inset-0 z-[99999] flex items-center justify-center overflow-hidden bg-white"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.04,
            filter: "blur(10px)",
          }}
          transition={{ duration: 0.9 }}
        >
          {/* Background lighting */}

          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(22,139,255,0.055),_transparent_60%)]" />

          <motion.div
            className="absolute -left-32 top-1/4 h-80 w-80 rounded-full bg-blue-500/10 blur-[110px]"
            animate={
              reduceMotion
                ? {}
                : {
                    x: [0, 100, 0],
                    scale: [1, 1.3, 1],
                  }
            }
            transition={{
              duration: 5,
              repeat: Infinity,
            }}
          />

          <motion.div
            className="absolute -right-32 bottom-1/4 h-80 w-80 rounded-full bg-lime-400/10 blur-[110px]"
            animate={
              reduceMotion
                ? {}
                : {
                    x: [0, -100, 0],
                    scale: [1, 1.4, 1],
                  }
            }
            transition={{
              duration: 5,
              repeat: Infinity,
            }}
          />

          {/* Rotating Energy Rings */}

          {!reduceMotion && (
            <>
              <motion.div
                className="absolute h-[340px] w-[340px] rounded-full border border-blue-600/10 sm:h-[540px] sm:w-[540px]"
                initial={{
                  opacity: 0,
                  scale: 0.6,
                }}
                animate={{
                  opacity: [0.2, 0.7, 0.2],
                  scale: [0.9, 1.08, 0.9],
                  rotate: 360,
                }}
                transition={{
                  rotate: {
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear",
                  },
                  default: {
                    duration: 4,
                    repeat: Infinity,
                  },
                }}
              />

              <motion.div
                className="absolute h-[290px] w-[290px] rounded-full border border-lime-500/20 border-dashed sm:h-[460px] sm:w-[460px]"
                animate={{
                  rotate: -360,
                }}
                transition={{
                  duration: 25,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />
            </>
          )}

          {/* Energy Particles */}

          {!reduceMotion &&
            particles.map((particle, i) => (
              <motion.div
                key={i}
                className={`absolute h-1.5 w-1.5 rounded-full ${
                  i % 2 === 0
                    ? "bg-blue-500"
                    : "bg-lime-500"
                }`}
                initial={{
                  opacity: 0,
                  x: particle.x,
                  y: particle.y,
                  scale: 0,
                }}
                animate={{
                  opacity: [0, 1, 0.2, 1, 0],
                  scale: [0, 1.5, 0.7, 1.2, 0],
                  x: [
                    particle.x,
                    particle.x * -0.3,
                    particle.x,
                  ],
                  y: [
                    particle.y,
                    particle.y * -0.4,
                    particle.y,
                  ],
                }}
                transition={{
                  duration: 4,
                  delay: particle.delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            ))}

          {/* Main Content */}

          <div className="relative z-10 flex w-full flex-col items-center px-4">

            {/* Top Label */}

            <motion.div
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.9,
              }}
              className="mb-2 flex items-center gap-3"
            >
              <div className="h-[2px] w-8 bg-blue-600" />

              <p className="text-[9px] font-semibold uppercase tracking-[4px] text-slate-500 sm:text-xs">
                Electric Mobility
              </p>

              <div className="h-[2px] w-8 bg-lime-500" />
            </motion.div>

            {/* Original Logo Symbol Reveal */}

            <motion.div
              className="relative h-[160px] w-full max-w-[680px] overflow-hidden sm:h-[310px]"
              initial={{
                opacity: 0,
                scale: 0.65,
                y: -80,
                filter: "blur(15px)",
              }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
                filter: "blur(0px)",
              }}
              transition={{
                duration: 1.3,
                delay: 0.3,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <Image
                src="/logo/logo.jpeg"
                alt="CHARZBOX Logo Symbol"
                width={1344}
                height={1024}
                priority
                className="absolute left-1/2 top-[-90px] w-[150%] max-w-none -translate-x-1/2 object-contain sm:top-[-175px]"
              />
            </motion.div>

            {/* Flying Brand Name */}

            <motion.div
              className="relative z-20 mt-1 flex items-center justify-center whitespace-nowrap"
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: 0.12,
                    delayChildren: 1.35,
                  },
                },
              }}
            >
              {brandLetters.map((char, index) => (
                <motion.span
                  key={index}
                  className={`text-[clamp(2.5rem,9vw,5.5rem)] font-black tracking-[-0.065em] ${
                    index < 5
                      ? "bg-gradient-to-b from-[#168BFF] via-[#0755C9] to-[#002C82] bg-clip-text text-transparent"
                      : "bg-gradient-to-b from-[#70FF00] via-[#35C900] to-[#168000] bg-clip-text text-transparent"
                  }`}
                  variants={{
                    hidden: {
                      opacity: 0,
                      x:
                        index % 2 === 0
                          ? -180
                          : 180,
                      y: index % 2 === 0 ? -100 : 100,
                      rotate:
                        index % 2 === 0
                          ? -35
                          : 35,
                      scale: 0.4,
                      filter: "blur(10px)",
                    },
                    visible: {
                      opacity: 1,
                      x: 0,
                      y: 0,
                      rotate: 0,
                      scale: 1,
                      filter: "blur(0px)",
                      transition: {
                        type: "spring",
                        stiffness: 150,
                        damping: 12,
                      },
                    },
                  }}
                >
                  {char}
                </motion.span>
              ))}
            </motion.div>

            {/* Animated Energy Underline */}

            <div className="relative mt-5 h-[3px] w-[80%] max-w-[450px] overflow-hidden rounded-full bg-slate-100">
              <motion.div
                className="absolute inset-y-0 left-0 w-[35%] rounded-full bg-gradient-to-r from-blue-700 via-cyan-400 to-lime-500"
                initial={{
                  x: "-110%",
                }}
                animate={
                  reduceMotion
                    ? { x: "0%" }
                    : {
                        x: ["-110%", "350%"],
                      }
                }
                transition={{
                  duration: 1.8,
                  delay: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </div>

            {/* Brand Tagline Reveal */}

            <motion.p
              initial={{
                opacity: 0,
                y: 30,
                filter: "blur(8px)",
              }}
              animate={{
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
              }}
              transition={{
                delay: 2.6,
                duration: 1,
              }}
              className="mt-6 text-center text-[8px] font-semibold uppercase tracking-[2px] text-[#18304A] sm:text-sm sm:tracking-[3px]"
            >
              EV Charging & Infrastructure Solutions
            </motion.p>

            {/* Brand Statement */}

            <motion.p
              initial={{
                opacity: 0,
                y: 15,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.9,
                delay: 3.2,
              }}
              className="mt-5 text-center text-[9px] font-medium uppercase tracking-[3px] text-slate-500 sm:text-xs sm:tracking-[5px]"
            >
              Powering the Electric Future
            </motion.p>

            {/* Loading Animation */}

            <motion.div
              className="mt-9 flex items-center gap-3"
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              transition={{
                delay: 3.5,
              }}
            >
              <div className="flex gap-1.5">
                {[0, 1, 2].map((item) => (
                  <motion.span
                    key={item}
                    className={`h-1.5 w-1.5 rounded-full ${
                      item === 1
                        ? "bg-lime-500"
                        : "bg-blue-600"
                    }`}
                    animate={
                      reduceMotion
                        ? {}
                        : {
                            y: [0, -5, 0],
                            opacity: [0.4, 1, 0.4],
                          }
                    }
                    transition={{
                      duration: 0.8,
                      delay: item * 0.15,
                      repeat: Infinity,
                    }}
                  />
                ))}
              </div>

              <span className="text-[8px] font-semibold tracking-[3px] text-slate-500">
                POWERING WHAT'S NEXT
              </span>
            </motion.div>
          </div>

          {/* Bottom Energy Line */}

          <motion.div
            className="absolute bottom-0 left-0 h-[3px] w-full origin-left bg-gradient-to-r from-blue-800 via-cyan-400 to-lime-500"
            initial={{
              scaleX: 0,
            }}
            animate={{
              scaleX: 1,
            }}
            transition={{
              duration: 1.5,
              delay: 0.5,
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
