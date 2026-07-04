import { motion } from 'framer-motion'
import { FiExternalLink, FiGithub, FiStar } from 'react-icons/fi'

const projects = [
  {
    title: 'EstateHub',
    featured: true,
    description:
      'A full-stack real estate platform developed using the MERN stack, enabling property listing, search, broker verification, real-time messaging, payment-based listing upgrades, and interactive map integration.',
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB'],
    github: 'https://github.com/OmBikramMalla/EstateHub-FYP',
  },
  {
    title: 'TrailApp',
    featured: true,
    description:
      'A web and mobile application for Nepal trails featuring route tracking, feedback management, admin controls, and trekking recommendations.',
    tech: ['MERN Stack', 'Flutter'],
    github: 'https://github.com/Aashutosh-Dhakal/TrailApp-Frontend',
  },
  {
    title: 'Quiz App',
    description:
      'An interactive React quiz application that tracks scores, validates answers, and provides a responsive user experience.',
    tech: ['React.js'],
    github: 'https://github.com/OmBikramMalla',
    live: 'http://ombikrammalla.github.io/Quiz-app/',
  },
  {
    title: 'Robot App',
    description:
      'A Vite-powered React application that displays robot profiles with search and filtering functionality.',
    tech: ['React.js', 'Vite'],
    github: 'https://github.com/OmBikramMalla',
    live: 'http://ombikrammalla.github.io/Robot-app/',
  },
]

function Projects() {
  return (
    <section id="projects" className="section-padding border-y border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="section-kicker">Featured Projects</p>
            <h2 className="section-title">Strongest work, placed where recruiters can see it first.</h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-slate-600">
            EstateHub and TrailApp highlight full-stack thinking, real product
            scope, and practical frontend implementation.
          </p>
        </div>

        <div className="mt-9 grid gap-5 md:grid-cols-2">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              className={`group flex min-h-[280px] flex-col rounded-lg border bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg ${
                project.featured
                  ? 'border-blue-200 ring-1 ring-blue-100'
                  : 'border-slate-200'
              }`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: index * 0.04 }}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-xl font-bold text-slate-950">
                      {project.title}
                    </h3>
                    {project.featured && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-700">
                        <FiStar size={13} />
                        Highlight
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <p className="mt-5 flex-1 text-sm leading-7 text-slate-600">
                {project.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.tech.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:text-blue-700"
                >
                  <FiGithub />
                  GitHub
                </a>
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                  >
                    <FiExternalLink />
                    Live Demo
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
