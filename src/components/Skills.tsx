interface Skill {
  name: string
  level: number
  category: string
}

const skills: Skill[] = [
  { name: 'Django', level: 90, category: 'backend' },
  { name: 'Python', level: 90, category: 'backend' },
  { name: 'Laravel', level: 75, category: 'backend' },
  { name: 'PHP', level: 75, category: 'backend' },
  { name: 'SQL', level: 90, category: 'backend' },
  { name: 'HTML', level: 90, category: 'frontend' },
  { name: 'CSS', level: 80, category: 'frontend' },
  { name: 'Vue.js', level: 70, category: 'frontend' },
  { name: 'Clean Code', level: 90, category: 'practice' },
  { name: 'SOLID Principles', level: 75, category: 'practice' },
]

const categoryLabels: Record<string, string> = {
  backend: 'Backend',
  frontend: 'Frontend',
  practice: 'Practices',
}

const categories = [...new Set(skills.map((s) => s.category))]

export default function Skills() {
  return (
    <section id="skills" className="py-24 sm:py-32 px-6 bg-surface/50 light:bg-zinc-100/50">
      <div className="max-w-4xl mx-auto">
        <div className="fade-up mb-12">
          <span className="font-mono text-accent text-sm tracking-wider uppercase">
            // Tech Stack
          </span>
          <h2 className="font-mono text-3xl sm:text-4xl font-bold mt-2 text-zinc-100 light:text-zinc-900 text-wrap-balance">
            Tools &amp; technologies
          </h2>
        </div>

        <div className="space-y-10">
          {categories.map((cat) => (
            <div key={cat} className="fade-up">
              <h3 className="font-mono text-sm text-zinc-500 uppercase tracking-wider mb-4">
                {categoryLabels[cat]}
              </h3>
              <div className="stagger grid sm:grid-cols-2 gap-3">
                {skills
                  .filter((s) => s.category === cat)
                  .map((skill) => (
                    <div
                      key={skill.name}
                      className="fade-up card-glow rounded-lg p-4 flex items-center gap-4 light:bg-white light:border-zinc-200"
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium text-zinc-200 light:text-zinc-800 text-sm">
                            {skill.name}
                          </span>
                        </div>
                        <div
                          className="h-1.5 bg-zinc-800 light:bg-zinc-200 rounded-full overflow-hidden"
                          role="progressbar"
                          aria-valuenow={skill.level}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          aria-label={`${skill.name} proficiency: ${skill.level}%`}
                        >
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-accent-dim to-accent transition-[width] duration-1000 ease-out"
                            style={{ width: `${skill.level}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
