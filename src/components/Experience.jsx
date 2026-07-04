import { motion } from 'framer-motion'

const experiences = [
  {
    role: 'WordPress Intern',
    company: 'Pandas LLC',
    period: 'Jan 2025 - Mar 2025',
    responsibilities: [
      'Designed and customized responsive WordPress websites',
      'Worked with themes and plugins',
      'Improved website layouts and user experience',
    ],
  },
  {
    role: 'UI/UX, Frontend and Flutter Intern',
    company: 'Armis Tech',
    period: 'Nov 2025 - May 2026',
    responsibilities: [
      'Designed UI mockups',
      'Developed frontend features',
      'Participated in Flutter application development',
      'Presented feature progress and implementation updates',
    ],
  },
]

function Experience() {
  return (
    <section id="experience" className="section-padding bg-white">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-2xl">
          <p className="section-kicker">Experience</p>
          <h2 className="section-title">Internship experience across WordPress, frontend, UI/UX, and Flutter.</h2>
        </div>

        <div className="mt-10 space-y-5 border-l border-slate-200 pl-5 sm:pl-8">
          {experiences.map((experience, index) => (
            <motion.article
              key={`${experience.company}-${experience.role}`}
              className="relative rounded-lg border border-slate-200 bg-white p-6 shadow-sm transition hover:border-blue-200 hover:shadow-md"
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
            >
              <span className="absolute -left-[29px] top-7 h-3 w-3 rounded-full border-2 border-white bg-blue-600 shadow-sm sm:-left-[39px]" />
              <p className="text-sm font-semibold text-blue-700">{experience.period}</p>
              <h3 className="mt-2 text-xl font-bold text-slate-950">{experience.role}</h3>
              <p className="mt-1 font-medium text-slate-600">{experience.company}</p>
              <ul className="mt-5 space-y-2 text-sm leading-6 text-slate-600">
                {experience.responsibilities.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-blue-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
