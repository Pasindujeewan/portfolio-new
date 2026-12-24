export default function Loading() {
  return (
    <main
      aria-busy="true"
      aria-label="Loading portfolio"
      className="flex min-h-dvh items-center justify-center bg-[#09090b]"
    >
      <p className="flex items-center text-lg font-medium tracking-[0.22em] text-white">
        <span>Loading</span>
        <span className="ml-1 inline-flex w-5" aria-hidden="true">
          {[0, 1, 2].map((dot) => (
            <span
              key={dot}
              className="-ml-0.5 animate-pulse"
              style={{ animationDelay: `${dot * 140}ms` }}
            >
              .
            </span>
          ))}
        </span>
      </p>
    </main>
  );
}
