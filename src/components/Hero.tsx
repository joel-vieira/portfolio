import profileImg from '../assets/hero.png'

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden"
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.04] light:opacity-[0.06]"
        aria-hidden="true"
        style={{
          backgroundImage:
            'linear-gradient(rgba(16,185,129,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(16,185,129,0.3) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Radial glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-20 light:opacity-10"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(circle, rgba(16,185,129,0.15) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Profile image */}
        <div className="fade-up mb-8 inline-block">
          <div className="relative w-36 h-36 mx-auto rounded-full overflow-hidden ring-2 ring-accent/30 ring-offset-4 ring-offset-zinc-950 light:ring-offset-zinc-50">
            <img
              src={profileImg}
              alt="Joel Vieira"
              width={144}
              height={144}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Status badge */}
        <div className="fade-up mb-6">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-mono">
            <span className="w-2 h-2 rounded-full bg-accent motion-safe:animate-pulse" aria-hidden="true" />
            Available for opportunities
          </span>
        </div>

        {/* Name */}
        <h1 className="fade-up font-mono text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-4 text-wrap-balance">
          <span className="text-zinc-100 light:text-zinc-900">Joel</span>{' '}
          <span className="text-accent">Vieira</span>
        </h1>

        {/* Title */}
        <p className="fade-up font-sans text-xl sm:text-2xl text-zinc-400 light:text-zinc-600 font-light mb-8">
          Web Developer
        </p>

        {/* CTA */}
        <div className="fade-up flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 px-6 py-3 bg-accent text-zinc-950 font-semibold rounded-lg hover:bg-accent-light transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
          >
            View My Work
            <svg
              className="w-4 h-4 motion-safe:group-hover:translate-x-1 transition-transform"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 border border-zinc-700 light:border-zinc-300 text-zinc-300 light:text-zinc-700 rounded-lg hover:border-accent/50 hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
          >
            Get in Touch
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 motion-safe:animate-bounce" aria-hidden="true">
        <svg
          className="w-5 h-5 text-zinc-500"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  )
}
