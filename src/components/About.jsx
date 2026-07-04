import { motion } from 'framer-motion'

function About() {
  return (
    <section id="about" className="section-padding bg-white">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
          <div>
            <p className="section-kicker">About Me</p>
            <h2 className="section-title">Computing student building practical MERN and frontend projects.</h2>
          </div>
          <motion.div
            className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
          >
            <p className="text-base leading-8 text-slate-600">
              I am pursuing BSc (Hons) Computing at Islington College,
              affiliated with London Metropolitan University. My work focuses on
              MERN stack development and frontend development, with real-world
              project experience through EstateHub, TrailApp, Quiz App, and
              Robot App.
            </p>
            <p className="mt-4 text-base leading-8 text-slate-600">
              Alongside academic work, I have internship experience in
              WordPress, UI/UX, frontend development, and Flutter. I enjoy
              translating product requirements into clean interfaces, usable
              flows, and maintainable React components.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {['BSc Computing', 'MERN Stack', 'Internship Experience'].map(
                (item) => (
                  <div
                    key={item}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-800"
                  >
                    {item}
                  </div>
                ),
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
