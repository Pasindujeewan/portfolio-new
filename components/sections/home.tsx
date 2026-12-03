import {
  ArrowRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Sparkles,
} from "lucide-react";
import Image from "next/image";
import profileImage from "@/asseats/Pasindu_Image.png";
import { MatrixRain } from "@/components/matrix-rain";
import { MotionDiv, MotionSection } from "@/components/motion";
import { RotatingQuote } from "@/components/rotating-quote";
import type { AvailabilityStatus } from "@/types/content";

const words = [
  "Full-Stack Engineering",
  "Cloud Applications",
  "Mobile Development",
  "System Design",
  "DevOps",
  "API Integration",
];

export function HomeSection({ status }: { status: AvailabilityStatus }) {
  return (
    <MotionSection
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden px-4 pb-32 pt-20 sm:px-5 md:px-8 md:pb-20 md:pt-36"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.7 }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute inset-0 bg-soft-grid bg-[length:38px_38px] opacity-70 dark:opacity-40" />
        <MatrixRain />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-slate-50/60 to-transparent dark:from-[#09090b]/50" />
      </div>
      <div className="mx-auto grid w-full max-w-6xl items-center justify-items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:justify-items-stretch">
        <MotionDiv
          initial={{ opacity: 0, scale: 0.94, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ delay: 0.2, duration: 0.65 }}
          className="group relative order-2 mx-auto hidden w-full max-w-[19rem] sm:max-w-sm lg:order-2 lg:block lg:max-w-none"
        >
          <div
            aria-hidden="true"
            className="absolute -inset-5 rounded-[3rem] bg-aqua/[0.08] blur-3xl"
          />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#1c1d22] via-[#111216] to-[#09090b] shadow-glow transition duration-500 group-hover:-translate-y-1">
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(255,255,255,0.08),transparent_48%)]"
            />
            <Image
              src={profileImage}
              alt="Pasindu Jeewan"
              fill
              priority
              sizes="(max-width: 640px) 304px, (max-width: 1024px) 384px, 400px"
              className="object-contain object-bottom"
            />
          </div>
        </MotionDiv>
        <div className="order-1 w-full text-center lg:order-1 lg:text-left">
          <MotionDiv
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="mx-auto mb-6 inline-flex max-w-full items-center justify-center gap-3 text-center text-[11px] font-bold uppercase tracking-[0.14em] text-aqua sm:text-xs lg:mx-0"
          >
            <span aria-hidden="true" className="h-px w-6 shrink-0 bg-aqua/60" />
            <Sparkles size={15} className="shrink-0" />
            <span>Engineering Thoughtful Digital Experiences</span>
          </MotionDiv>
          <MotionDiv
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h1 className="mx-auto max-w-4xl text-4xl font-bold leading-tight tracking-[-0.055em] text-slate-950 dark:text-white sm:text-5xl md:text-7xl lg:mx-0">
              Pasindu Jeewana
            </h1>
            <RotatingQuote />
          </MotionDiv>
          {status.enabled ? (
            <MotionDiv
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.18, duration: 0.45 }}
              className="mt-5 flex justify-center lg:justify-start"
            >
              <div className="inline-flex max-w-full items-center gap-3 rounded-2xl rounded-bl-md border border-emerald-500/20 bg-gradient-to-r from-emerald-500/[0.08] to-white/60 px-4 py-3 text-left shadow-sm shadow-emerald-950/[0.04] dark:to-white/[0.035]">
                <span className="relative flex h-2.5 w-2.5 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500 dark:bg-emerald-400" />
                </span>
                <span className="min-w-0 break-words text-xs font-medium leading-5 text-slate-700 dark:text-slate-300 sm:text-sm">
                  {status.message}
                </span>
              </div>
            </MotionDiv>
          ) : null}
          <MotionDiv
            className="mt-6 flex flex-wrap justify-center gap-2.5 lg:justify-start"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {words.map((word, index) => (
              <span
                key={word}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white/65 px-3.5 py-2 text-sm font-medium text-slate-700 shadow-sm shadow-slate-950/[0.025] transition duration-200 hover:-translate-y-0.5 hover:border-aqua/40 hover:bg-aqua/[0.06] hover:text-slate-950 dark:border-white/10 dark:bg-white/[0.035] dark:text-slate-300 dark:hover:text-white"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <span
                  aria-hidden="true"
                  className="h-1 w-1 shrink-0 rounded-full bg-aqua/80"
                />
                {word}
              </span>
            ))}
          </MotionDiv>
          <MotionDiv
            className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center lg:justify-start"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <a
              href="#projects"
              className="group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-br from-slate-950 to-slate-800 px-6 py-3 font-semibold text-white shadow-lg shadow-slate-950/15 transition duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-slate-950/20 dark:from-white dark:to-slate-200 dark:text-slate-950 dark:shadow-black/10 dark:hover:to-white"
            >
              View Projects
              <ArrowRight
                size={18}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </a>
            <a
              href="#contact"
              className="group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-2xl border border-slate-300/80 bg-white/55 px-6 py-3 font-semibold text-slate-800 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-aqua/50 hover:bg-white hover:text-aqua dark:border-white/15 dark:bg-white/[0.035] dark:text-white dark:hover:bg-white/[0.08]"
            >
              Contact Me
              <ArrowUpRight
                size={17}
                className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </MotionDiv>
          <MotionDiv
            className="mt-7 flex justify-center gap-3 lg:justify-start"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45 }}
          >
            {[
              {
                icon: Github,
                href: "https://github.com/Pasindujeewan",
                label: "GitHub",
              },
              {
                icon: Linkedin,
                href: "https://www.linkedin.com/in/pasindu-jeewan-b4934524b",
                label: "LinkedIn",
              },
              {
                icon: Mail,
                href: "mailto:pasindujeewan7@gmail.com",
                label: "Email",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  aria-label={item.label}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white/75 text-slate-700 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-aqua/40 hover:bg-aqua/10 hover:text-aqua dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
                >
                  <Icon size={19} />
                </a>
              );
            })}
          </MotionDiv>
        </div>
      </div>
    </MotionSection>
  );
}
