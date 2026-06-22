/** Fixed, decorative backdrop: faint grid + slow-floating accent blobs. */
export default function Background() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Faint grid */}
      <div className="absolute inset-0 bg-grid-faint bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

      {/* Glowing blobs */}
      <div className="absolute -left-32 top-[-10%] h-[36rem] w-[36rem] rounded-full bg-accent-deep/20 blur-3xl animate-blob" />
      <div className="absolute right-[-12%] top-1/3 h-[30rem] w-[30rem] rounded-full bg-accent-sky/10 blur-3xl animate-blob [animation-delay:6s]" />
      <div className="absolute bottom-[-15%] left-1/4 h-[28rem] w-[28rem] rounded-full bg-accent/10 blur-3xl animate-blob [animation-delay:11s]" />

      {/* Top vignette to seat the navbar */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-navy to-transparent" />
    </div>
  );
}
