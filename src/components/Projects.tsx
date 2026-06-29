const projects = [
  {
    title: 'Grand Théâtre de Québec',
    description:
      'A scalable platform built with Django and PostgreSQL, facilitating event ticket sales, and serving thousands of daily users.',
    tags: ['Django', 'Wagtail', 'PostgreSQL', 'Redis', 'Docker'],
    link: 'https://grandtheatre.qc.ca',
  },
  {
    title: 'Université de l\'Ontario Français',
    description:
      'A website promoting the UOF for potential new students and providing general information to the public.',
    tags: ['PHP', 'Laravel', 'MariaDB', 'JavaScript', 'Docker'],
    link: 'https://uof.ca',
  },
  {
    title: 'Producteurs de Grain du Québec',
    description:
      'Quebec\'s grain producers\' official website, displaying real-time market information.',
    tags: ['PHP', 'Laravel', 'MariaDB', 'JavaScript', 'Docker'],
    link: 'https://pgq.ca',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-24 sm:py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="fade-up mb-12">
          <span className="font-mono text-accent text-sm tracking-wider uppercase">
            // Projects
          </span>
          <h2 className="font-mono text-3xl sm:text-4xl font-bold mt-2 text-zinc-100 light:text-zinc-900 text-wrap-balance">
            Selected work
          </h2>
          <p className="text-zinc-400 light:text-zinc-600 mt-3 max-w-xl">
            A few examples of projects I worked on, in collaboration with my former colleagues at Libéo.
          </p>
        </div>

        <div className="stagger grid gap-6">
          {projects.map((project, i) => (
            <a
              key={project.title}
              href={project.link}
              target="_blank"
              className="fade-up group card-glow rounded-xl p-6 sm:p-8 block light:bg-white light:border-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="font-mono text-xs text-zinc-600 tabular-nums">
                      0{i + 1}
                    </span>
                    <h3 className="font-mono text-xl font-bold text-zinc-100 light:text-zinc-900 group-hover:text-accent transition-colors truncate">
                      {project.title}
                    </h3>
                  </div>
                  <p className="text-zinc-400 light:text-zinc-600 leading-relaxed mb-4 max-w-2xl">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 text-xs font-mono rounded-md bg-zinc-800/80 light:bg-zinc-100 text-zinc-400 light:text-zinc-600 border border-zinc-700/50 light:border-zinc-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <svg
                  className="w-5 h-5 text-zinc-600 group-hover:text-accent motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1 transition-all shrink-0 mt-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M7 17L17 7M17 7H7M17 7v10"
                  />
                </svg>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
