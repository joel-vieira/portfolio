export default function About() {
  return (
    <section id="about" className="py-24 sm:py-32 px-6 scroll-mt-20">
      <div className="max-w-4xl mx-auto">
        <div className="fade-up mb-12">
          <span className="font-mono text-accent text-sm tracking-wider uppercase">
            // About Me
          </span>
          <h2 className="font-mono text-3xl sm:text-4xl font-bold mt-2 text-zinc-100 light:text-zinc-900 text-wrap-balance">
            Building what matters
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Bio text */}
          <div className="md:col-span-2 space-y-5">
            <p className="fade-up text-zinc-300 light:text-zinc-700 text-lg leading-relaxed">
              Impact-driven, adaptable, and detail-oriented web developer with{' '}
              <span className="text-accent font-medium">4 years of experience</span>{' '}
              structuring, building, and maintaining scalable applications within a
              fast-paced web agency environment, across a diverse range of client
              projects and industries.
            </p>
            <p className="fade-up text-zinc-400 light:text-zinc-600 leading-relaxed">
              Passionate about writing clean, maintainable code and continuously
              adopting best practices to tackle complex challenges and deliver real
              value. I thrive in environments where quality engineering and pragmatic
              problem-solving go hand in hand.
            </p>
          </div>

          {/* Quick stats */}
          <div className="fade-up space-y-4">
            <div className="card-glow rounded-xl p-5 light:bg-white light:border-zinc-200">
              <div className="font-mono text-3xl font-bold text-accent tabular-nums">4+</div>
              <div className="text-zinc-400 light:text-zinc-600 text-sm mt-1">Years of experience</div>
            </div>
            <div className="card-glow rounded-xl p-5 light:bg-white light:border-zinc-200">
              <div className="font-mono text-3xl font-bold text-accent">20+</div>
              <div className="text-zinc-400 light:text-zinc-600 text-sm mt-1">Projects contributed to</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
