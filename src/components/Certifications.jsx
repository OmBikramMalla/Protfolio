import { motion } from 'framer-motion'
import { FiAward, FiExternalLink } from 'react-icons/fi'

const certifications = [
  {
    title: 'AWS Academy Cloud Foundations',
    href: 'https://www.credly.com/badges/5856f036-5706-4036-856b-f2e3ff63988c/print',
  },
  {
    title: 'AWS Academy Data Engineering',
    href: 'https://www.credly.com/badges/d85a71fa-bfcf-4e9c-856e-a2f8e7ebd3be/print',
  },
  {
    title: 'AWS Academy Machine Learning Foundations',
    href: 'https://www.credly.com/badges/f913ffb5-9946-4568-a160-3a1821312dff/print',
  },
  {
    title: 'AWS Academy Machine Learning for Natural Language Processing',
    href: 'https://www.credly.com/badges/580c4199-6766-487e-8393-bd9c7f3c37cd/print',
  },
  {
    title:
      'UI/UX Designer, Frontend Web Developer and Flutter Developer Training',
  },
]

function Certifications() {
  return (
    <section id="certifications" className="section-padding bg-white">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-2xl">
          <p className="section-kicker">Certifications</p>
          <h2 className="section-title">
            Verified training across cloud, data, machine learning, and design.
          </h2>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {certifications.map((certification, index) => {
            const content = (
              <>
                <span className="inline-flex h-11 w-11 flex-none items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                  <FiAward size={20} />
                </span>
                <span className="flex flex-1 items-center justify-between gap-4">
                  <span className="font-semibold leading-7 text-slate-800">
                    {certification.title}
                  </span>
                  {certification.href && (
                    <FiExternalLink className="flex-none text-slate-400" />
                  )}
                </span>
              </>
            )

            return (
              <motion.div
                key={certification.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: index * 0.03 }}
              >
                {certification.href ? (
                  <a
                    href={certification.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex h-full gap-4 rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
                  >
                    {content}
                  </a>
                ) : (
                  <div className="flex h-full gap-4 rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
                    {content}
                  </div>
                )}
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Certifications
