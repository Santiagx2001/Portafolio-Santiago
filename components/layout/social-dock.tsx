"use client";

import { Github, Linkedin, Twitter } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

type SocialLink = {
  label: string;
  href: string;
  icon: typeof Github;
};

const SOCIAL_LINKS: readonly SocialLink[] = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/santiago-salazar-becerra-568561360/",
    icon: Linkedin,
  },
  {
    label: "GitHub",
    href: "https://github.com/Santiagx2001",
    icon: Github,
  },
  {
    label: "X",
    href: "https://x.com/",
    icon: Twitter,
  },
];

const SCROLL_THRESHOLD = 300;

export function SocialDock() {
  const [visible, setVisible] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > SCROLL_THRESHOLD);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.div
      className="fixed bottom-6 left-1/2 z-40 -translate-x-1/2"
      initial={{ opacity: 0, y: 20 }}
      animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : { duration: 0.4, ease: [0.22, 1, 0.36, 1] }
      }
      aria-hidden={!visible}
      role="complementary"
      aria-label="Redes sociales"
    >
      <div className="flex items-center gap-1 rounded-full border border-foreground/8 bg-background/80 p-2 backdrop-blur-md">
        {SOCIAL_LINKS.map((link) => {
          const Icon = link.icon;
          return (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.label}
              className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-xl text-foreground/70 transition-all duration-200 hover:scale-110 hover:bg-foreground/5 hover:text-foreground"
            >
              <Icon size={20} strokeWidth={2} />
            </a>
          );
        })}
      </div>
    </motion.div>
  );
}