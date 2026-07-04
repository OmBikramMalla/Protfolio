import { motion } from 'framer-motion'
import { FiBookOpen } from 'react-icons/fi'

function Education() {
  return (
    <section id="education" className="section-padding bg-slate-50">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-2xl">
          <p className="section-kicker">Education</p>
          <h2 className="section-title">Academic foundation in computing and software development.</h2>
        </div>

        <motion.div
          className="mt-10 rounded-lg border border-slate-200 bg-white p-6 shadow-sm"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
        >
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
            <span className="inline-flex h-12 w-12 flex-none items-center justify-center rounded-lg bg-blue-50 text-blue-700">
              <FiBookOpen size={22} />
            </span>
            <div>
              <p className="text-sm font-semibold text-blue-700">2023 - Present</p>
              <h3 className="mt-2 text-xl font-bold text-slate-950">BSc (Hons) Computing</h3>
              <p className="mt-2 text-slate-600">Islington College</p>
              <p className="text-slate-600">Affiliated with London Metropolitan University</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Education
