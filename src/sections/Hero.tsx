import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { SplitText, ScrambleText, Magnet } from "@/components/animations";
import { ChevronDown, Github, Linkedin, Mail } from "lucide-react";
import profileImage from "../../profil.jpeg";

export function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated background blobs */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl"
          animate={{
            x: mousePosition.x * 2,
            y: mousePosition.y * 2,
            scale: [1, 1.2, 1],
          }}
          transition={{
            x: { type: "spring", stiffness: 50, damping: 30 },
            y: { type: "spring", stiffness: 50, damping: 30 },
            scale: { duration: 8, repeat: Infinity, ease: "easeInOut" },
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl"
          animate={{
            x: -mousePosition.x * 2,
            y: -mousePosition.y * 2,
            scale: [1.2, 1, 1.2],
          }}
          transition={{
            x: { type: "spring", stiffness: 50, damping: 30 },
            y: { type: "spring", stiffness: 50, damping: 30 },
            scale: { duration: 10, repeat: Infinity, ease: "easeInOut" },
          }}
        />
        <motion.div
          className="absolute top-1/2 right-1/3 w-64 h-64 bg-yellow-500/5 rounded-full blur-3xl"
          animate={{
            x: mousePosition.x * 1.5,
            y: -mousePosition.y * 1.5,
          }}
          transition={{
            x: { type: "spring", stiffness: 40, damping: 25 },
            y: { type: "spring", stiffness: 40, damping: 25 },
          }}
        />
      </div>

      {/* Grid background */}
      <div className="absolute inset-0 grid-bg opacity-50" />

      {/* Dynamic hero profile image - desktop */}
      <motion.div
        className="pointer-events-none absolute right-[6%] top-1/2 z-10 hidden -translate-y-1/2 lg:block"
        animate={{
          x: mousePosition.x * 2.8,
          y: mousePosition.y * 2.4,
          rotate: [0, 4, -3, 0],
        }}
        transition={{
          x: { type: "spring", stiffness: 45, damping: 18 },
          y: { type: "spring", stiffness: 45, damping: 18 },
          rotate: { duration: 11, repeat: Infinity, ease: "easeInOut" },
        }}
      >
        <div className="relative h-[22rem] w-[22rem] xl:h-[26rem] xl:w-[26rem]">
          <motion.div
            className="absolute inset-0 rounded-[34%_66%_58%_42%/41%_43%_57%_59%] bg-gradient-to-br from-amber-400/30 via-orange-500/10 to-transparent blur-2xl"
            animate={{
              borderRadius: [
                "34% 66% 58% 42% / 41% 43% 57% 59%",
                "63% 37% 44% 56% / 54% 60% 40% 46%",
                "34% 66% 58% 42% / 41% 43% 57% 59%",
              ],
              scale: [1, 1.08, 1],
            }}
            transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute -inset-5 rounded-full border border-amber-400/25"
            animate={{ rotate: 360, scale: [1, 1.04, 1] }}
            transition={{
              rotate: { duration: 18, repeat: Infinity, ease: "linear" },
              scale: { duration: 4, repeat: Infinity, ease: "easeInOut" },
            }}
          />
          <motion.div
            className="absolute inset-0 overflow-hidden rounded-[38%_62%_50%_50%/53%_45%_55%_47%] border border-amber-300/40 shadow-[0_0_45px_rgba(245,158,11,0.25)]"
            animate={{
              borderRadius: [
                "38% 62% 50% 50% / 53% 45% 55% 47%",
                "52% 48% 65% 35% / 38% 62% 38% 62%",
                "38% 62% 50% 50% / 53% 45% 55% 47%",
              ],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          >
            <motion.img
              src={profileImage}
              alt="Foto profil Renaldi"
              className="h-full w-full object-cover object-center"
              animate={{
                scale: [1.05, 1.12, 1.05],
                rotate: [-1.5, 1.5, -1.5],
              }}
              transition={{
                scale: { duration: 10, repeat: Infinity, ease: "easeInOut" },
                rotate: { duration: 12, repeat: Infinity, ease: "easeInOut" },
              }}
            />
          </motion.div>
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="absolute left-1/2 top-1/2 h-3 w-3 rounded-full bg-amber-300/75 blur-[1px]"
              style={{ transformOrigin: `${i === 1 ? 145 : i === 2 ? 175 : 125}px` }}
              animate={{ rotate: 360 }}
              transition={{
                duration: 5 + i * 2.2,
                repeat: Infinity,
                ease: "linear",
                delay: i * 0.35,
              }}
            />
          ))}
        </div>
      </motion.div>

      {/* Content */}
      <div className="relative z-10 container-custom mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-8"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-amber-400 text-sm font-medium">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            <ScrambleText delay={1} duration={1.5}>
              Machinery Engineer & Software Developer
            </ScrambleText>
          </span>
        </motion.div>

        {/* Dynamic hero profile image - mobile/tablet */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mx-auto mb-8 block w-fit lg:hidden"
        >
          <div className="relative h-44 w-44 sm:h-56 sm:w-56">
            <motion.div
              className="absolute inset-0 rounded-full bg-gradient-to-br from-amber-400/30 via-orange-500/10 to-transparent blur-xl"
              animate={{ scale: [1, 1.08, 1], rotate: [0, 8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute inset-0 overflow-hidden rounded-[42%_58%_62%_38%/40%_45%_55%_60%] border border-amber-300/35 shadow-[0_0_35px_rgba(245,158,11,0.25)]"
              animate={{
                borderRadius: [
                  "42% 58% 62% 38% / 40% 45% 55% 60%",
                  "60% 40% 45% 55% / 62% 38% 60% 40%",
                  "42% 58% 62% 38% / 40% 45% 55% 60%",
                ],
              }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            >
              <img
                src={profileImage}
                alt="Foto profil Renaldi"
                className="h-full w-full object-cover object-center"
              />
            </motion.div>
          </div>
        </motion.div>

        {/* Main heading */}
        <div className="mb-6">
          <SplitText
            as="h2"
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight"
            delay={0.4}
            staggerDelay={0.05}
          >
            RENALDI
          </SplitText>
        </div>

        {/* Primary H1 title */}
        <motion.h1
          initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.8, delay: 0.85, ease: "easeOut" }}
          className="mb-6 text-base sm:text-lg md:text-xl lg:text-2xl font-semibold tracking-[0.14em] text-amber-300/95"
        >
          RENALDI | MAINTENANCE &amp; SOFTWARE ENGINEER
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="text-xl sm:text-2xl md:text-3xl text-gray-400 mb-8 max-w-3xl mx-auto"
        >
          Building{" "}
          <span className="gradient-text font-semibold">
            innovative solutions
          </span>{" "}
          at the intersection of{" "}
          <span className="text-amber-400">industrial engineering</span> and{" "}
          <span className="text-orange-400">modern technology</span>
        </motion.p>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="text-gray-500 mb-12 max-w-2xl mx-auto text-base sm:text-lg"
        >
          Experienced Maintenance Technician with expertise in PLC programming,
          industrial automation, and software development. Transforming
          manufacturing processes through technology.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <Magnet strength={0.2} range={80}>
            <motion.a
              href="#projects"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 320, damping: 20 }}
              className="group relative px-8 py-4 bg-amber-500 text-gray-900 font-semibold rounded-lg transition-all duration-300 hover:bg-amber-400 hover:shadow-lg hover:shadow-amber-500/20"
            >
              <span className="relative z-10 inline-block">
                View My Projects
                <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-gray-900/70 transition-all duration-300 group-hover:w-full" />
              </span>
            </motion.a>
          </Magnet>
          <Magnet strength={0.2} range={80}>
            <a
              href="#contact"
              className="px-8 py-4 border border-gray-700 text-gray-300 font-semibold rounded-lg hover:border-amber-500/50 hover:text-amber-400 transition-all duration-300"
            >
              Get In Touch
            </a>
          </Magnet>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.6 }}
          className="flex items-center justify-center gap-6"
        >
          {[
            {
              icon: Github,
              href: "https://github.com/renal73",
              label: "GitHub",
            },
            {
              icon: Linkedin,
              href: "https://linkedin.com/in/renaldi-6a1978233/",
              label: "LinkedIn",
            },
            {
              icon: Mail,
              href: "mailto:renaldi22773@gmail.com",
              label: "Email",
            },
          ].map((social) => (
            <Magnet key={social.label} strength={0.3} range={50}>
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-3 rounded-full glass hover:bg-amber-500/10 hover:border-amber-500/30 transition-all duration-300"
                aria-label={social.label}
              >
                <social.icon className="w-5 h-5 text-gray-400 group-hover:text-amber-400 transition-colors" />
              </a>
            </Magnet>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollToAbout}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-500 hover:text-amber-400 transition-colors"
        aria-label="Scroll down"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-8 h-8" />
        </motion.div>
      </motion.button>

      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-px h-32 bg-gradient-to-b from-transparent via-amber-500/30 to-transparent" />
      <div className="absolute top-40 right-20 w-px h-24 bg-gradient-to-b from-transparent via-orange-500/30 to-transparent" />
      <div className="absolute bottom-40 left-20 w-24 h-px bg-gradient-to-r from-transparent via-amber-500/30 to-transparent" />
    </section>
  );
}
