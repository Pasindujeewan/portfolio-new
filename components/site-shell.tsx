"use client";

import { useEffect, useState } from "react";
import {
  BookOpen,
  BriefcaseBusiness,
  GraduationCap,
  Home,
  Mail,
  UserRound,
} from "lucide-react";
import { CustomCursor } from "@/components/custom-cursor";
import { NeoChat } from "@/components/neo-chat";
import { ThemeToggle } from "@/components/theme-toggle";

const links = [
  { href: "#home", label: "Home", shortLabel: "Home", icon: Home },
  { href: "#about", label: "About", shortLabel: "About", icon: UserRound },
  {
    href: "#projects",
    label: "Projects",
    shortLabel: "Work",
    icon: BriefcaseBusiness,
  },
  {
    href: "#education",
    label: "Education",
    shortLabel: "Edu",
    icon: GraduationCap,
  },
  { href: "#blogs", label: "Blogs", shortLabel: "Blogs", icon: BookOpen },
  { href: "#contact", label: "Contact", shortLabel: "Chat", icon: Mail },
];

export function SiteShell({ children }: { children: React.ReactNode }) {
  const [activeSection, setActiveSection] = useState("home");
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateScrollProgress = () => {
      const scrollTop = window.scrollY;
      const scrollHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0);
    };

    updateScrollProgress();
    window.addEventListener("scroll", updateScrollProgress, { passive: true });
    window.addEventListener("resize", updateScrollProgress);

    return () => {
      window.removeEventListener("scroll", updateScrollProgress);
      window.removeEventListener("resize", updateScrollProgress);
    };
  }, []);

  useEffect(() => {
    const sections = links
      .map(({ href }) => document.querySelector<HTMLElement>(href))
      .filter((section): section is HTMLElement => section !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (first, second) =>
              first.boundingClientRect.top - second.boundingClientRect.top,
          );
        const section = visibleSections[0]?.target;
        if (section) setActiveSection(section.id);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const linkClass = (href: string) => {
    const isActive = href === `#${activeSection}`;
    return `relative inline-flex items-center gap-2 rounded-full px-3 py-2 text-xs font-medium transition-colors duration-200 sm:px-3.5 ${
      isActive
        ? "text-aqua"
        : "text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
    }`;
  };

  return (
    <>
      <div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[60] h-1 bg-transparent"
      >
        <div
          className="h-full bg-aqua transition-[width] duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
      <CustomCursor />
      <NeoChat />
      <header className="fixed left-5 right-5 top-5 z-40 hidden items-center justify-between sm:left-7 sm:right-7 lg:flex">
        <a
          href="#home"
          className="inline-flex items-center gap-2 rounded-full text-sm font-semibold tracking-wide text-slate-800 transition-colors hover:text-aqua dark:text-white"
        >
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-aqua" />
          <span>PASINDU JEEWAN</span>
        </a>
        <ThemeToggle />
      </header>
      {children}
      <nav
        aria-label="Primary navigation"
        className="glass fixed bottom-6 left-1/2 z-50 hidden -translate-x-1/2 items-center gap-0.5 rounded-full px-1.5 py-1.5 shadow-2xl shadow-black/20 lg:flex"
      >
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = link.href === `#${activeSection}`;
          return (
            <a
              key={link.href}
              href={link.href}
              aria-current={isActive ? "location" : undefined}
              className={linkClass(link.href)}
            >
              <Icon size={15} strokeWidth={1.8} aria-hidden="true" />
              <span>{link.shortLabel}</span>
              <span
                aria-hidden="true"
                className={`absolute inset-x-3 -bottom-0.5 h-px origin-center rounded-full bg-aqua transition-transform duration-300 ${
                  isActive ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </a>
          );
        })}
      </nav>
      <ThemeToggle className="fixed bottom-24 right-4 z-50 !h-12 !w-12 border-white/50 bg-white/90 shadow-2xl backdrop-blur-2xl dark:border-white/10 dark:bg-slate-950/90 lg:hidden" />
      <nav
        aria-label="Primary navigation"
        className="fixed inset-x-3 bottom-3 z-50 rounded-2xl border border-white/40 bg-white/85 px-1.5 py-2 shadow-2xl backdrop-blur-2xl dark:border-white/10 dark:bg-[#111216]/90 lg:hidden"
      >
        <div className="grid grid-cols-6 gap-1">
          {links.map((link) => {
            const Icon = link.icon;
            const isActive = link.href === `#${activeSection}`;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-label={link.label}
                aria-current={isActive ? "location" : undefined}
                className={`flex min-h-12 min-w-0 flex-col items-center justify-center gap-1 rounded-xl text-[10px] font-medium transition-colors duration-200 ${
                  isActive
                    ? "text-aqua"
                    : "text-slate-600 hover:text-aqua dark:text-slate-300"
                }`}
              >
                <Icon size={18} className="shrink-0" />
                <span className="max-w-full truncate">{link.shortLabel}</span>
              </a>
            );
          })}
        </div>
      </nav>
    </>
  );
}
