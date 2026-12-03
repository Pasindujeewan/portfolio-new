import { MotionDiv } from "@/components/motion";

export default function Loading() {
  return (
    <main
      aria-busy="true"
      aria-label="Loading portfolio"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#09090b] px-6 text-white"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(34,211,238,0.12),transparent_34%),linear-gradient(135deg,#09090b_0%,#111827_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(148,163,184,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.12)_1px,transparent_1px)] [background-size:34px_34px]"
      />
      <MotionDiv
        initial={{ opacity: 0, y: 18, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="relative w-full max-w-sm"
      >
        <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-6 shadow-2xl shadow-cyan-950/30 backdrop-blur-xl">
          <div className="mb-8 flex items-center justify-between">
            <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
              <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-300 shadow-[0_0_12px_#67e8f9]" />
              SYSTEM BOOT
            </div>
            <span className="font-mono text-xs text-cyan-300">PJ.dev</span>
          </div>
          <div className="mb-6 flex items-end gap-1">
            {[0, 1, 2, 3, 4, 5, 6, 7].map((bar) => (
              <MotionDiv
                key={bar}
                className="w-full rounded-full bg-cyan-300/80"
                initial={{ height: 8 }}
                animate={{ height: [8, 24 + (bar % 4) * 8, 12, 8] }}
                transition={{
                  duration: 1.15,
                  delay: bar * 0.08,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            ))}
          </div>
          <div className="mb-3 flex items-center justify-between font-mono text-xs">
            <span className="text-slate-300">Loading experience</span>
            <span className="text-cyan-300">01 / 04</span>
          </div>
          <div className="h-1 overflow-hidden rounded-full bg-white/10">
            <MotionDiv
              className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 2.2, ease: "easeInOut" }}
            />
          </div>
          <p className="mt-5 font-mono text-[11px] text-slate-500">
            Initializing thoughtful digital experiences...
          </p>
        </div>
      </MotionDiv>
    </main>
  );
}
