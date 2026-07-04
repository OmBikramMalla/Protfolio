import { motion } from 'framer-motion'
import {
  FiBriefcase,
  FiCheckCircle,
  FiCode,
  FiDownload,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMapPin,
} from 'react-icons/fi'

const socialLinks = [
  {
    label: 'GitHub',
    href: 'https://github.com/OmBikramMalla',
    icon: FiGithub,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/om-bikram-malla-21aa56326/',
    icon: FiLinkedin,
  },
  {
    label: 'Email',
    href: 'mailto:ombikrammalla68@gmail.com',
    icon: FiMail,
  },
]

const profileHighlights = [
  {
    icon: FiCode,
    label: 'Primary stack',
    value: 'React, Node.js, Express.js, MongoDB',
  },
  {
    icon: FiBriefcase,
    label: 'Experience',
    value: 'Frontend, UI/UX, Flutter, and WordPress internships',
  },
  {
    icon: FiCheckCircle,
    label: 'Strongest work',
    value: 'EstateHub and TrailApp',
  },
]

function Hero() {
  return (
    <section id="home" className="bg-white pt-28 sm:pt-32">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-14 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:pb-18">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
          <div className="mb-5 flex flex-wrap items-center gap-3 text-sm font-semibold text-slate-600">
            <span className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-blue-700">
              Available for junior developer roles
            </span>
            <span className="inline-flex items-center gap-1.5">
              <FiMapPin className="text-blue-700" />
              Kathmandu, Nepal
            </span>
          </div>

          <h1 className="max-w-4xl text-4xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
            Om Bikram Malla
          </h1>
          <p className="mt-4 text-xl font-semibold text-blue-700">
            MERN Stack Developer | Frontend Developer
          </p>
          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
            Computing student and developer building practical web applications
            with React, Node.js, Express.js, and MongoDB, backed by internship
            experience in frontend, UI/UX, Flutter, and WordPress.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700"
            >
              View Projects
            </a>
            <a
              href="/OmBikramMalla.CV.pdf"
              download="OmBikramMalla.CV.pdf"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-800 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-200 hover:text-blue-700"
            >
              <FiDownload />
              Download CV
            </a>
          </div>

          <div className="mt-7 flex items-center gap-3">
            {socialLinks.map((link) => {
              const Icon = link.icon
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith('http') ? '_blank' : undefined}
                  rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
                  aria-label={link.label}
                  className="group inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-200 hover:text-blue-700 hover:shadow-md"
                >
                  <Icon size={20} />
                </a>
              )
            })}
          </div>
        </motion.div>

        <motion.div
          className="justify-self-center lg:justify-self-end"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: 'easeOut' }}
        >
          <div className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-6 shadow-xl shadow-slate-950/8">
            <div className="border-b border-slate-200 pb-5">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-700">
                Portfolio Snapshot
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-950">
                Full-stack learner with practical product experience.
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Focused on building clean React interfaces and MERN applications
                that are easy to use, maintain, and present.
              </p>
            </div>

            <div className="mt-5 space-y-4">
              {profileHighlights.map((item) => {
                const Icon = item.icon
                return (
                  <div key={item.label} className="flex gap-4">
                    <span className="mt-1 inline-flex h-10 w-10 flex-none items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                      <Icon size={19} />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-slate-950">
                        {item.label}
                      </p>
                      <p className="mt-1 text-sm leading-6 text-slate-600">
                        {item.value}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="mt-6 rounded-lg border border-blue-100 bg-blue-50 p-4">
              <p className="text-sm font-semibold text-blue-900">
                Currently looking for
              </p>
              <p className="mt-1 text-sm leading-6 text-blue-800">
                Junior frontend, MERN stack, internship, and project-based
                opportunities.
              </p>
            </div>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <a
                href="#contact"
                className="inline-flex flex-1 items-center justify-center rounded-lg bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Contact Me
              </a>
              <a
                href="https://github.com/OmBikramMalla"
                target="_blank"
                rel="noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:text-blue-700"
              >
                <FiGithub />
                GitHub
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
