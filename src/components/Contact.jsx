import { useState } from 'react'
import { FiGithub, FiLinkedin, FiMail, FiMapPin, FiPhone } from 'react-icons/fi'

const contactItems = [
  {
    icon: FiMail,
    label: 'Email',
    value: 'ombikrammalla68@gmail.com',
    href: 'mailto:ombikrammalla68@gmail.com',
  },
  {
    icon: FiPhone,
    label: 'Phone',
    value: '9869272416',
    href: 'tel:9869272416',
  },
  {
    icon: FiMapPin,
    label: 'Location',
    value: 'Kathmandu, Nepal',
    href: 'https://www.google.com/maps/place/Kathmandu',
  },
]

const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY

function Contact() {
  const [status, setStatus] = useState({
    type: 'idle',
    message: '',
  })

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (!accessKey) {
      setStatus({
        type: 'error',
        message:
          'Contact form is not connected yet. Please add your Web3Forms access key in .env.local.',
      })
      return
    }

    const form = event.currentTarget
    const formData = new FormData(form)
    formData.append('access_key', accessKey)
    formData.append('from_name', 'Portfolio Contact Form')

    setStatus({
      type: 'loading',
      message: 'Sending your message...',
    })

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      })
      const result = await response.json()

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Unable to send message.')
      }

      form.reset()
      setStatus({
        type: 'success',
        message: 'Message sent successfully. I will get back to you soon.',
      })
    } catch (error) {
      setStatus({
        type: 'error',
        message:
          error.message ||
          'Something went wrong. Please email me directly instead.',
      })
    }
  }

  const isSubmitting = status.type === 'loading'

  return (
    <section id="contact" className="section-padding bg-white">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="section-kicker">Contact</p>
            <h2 className="section-title">Let us build something useful together.</h2>
            <p className="mt-5 leading-8 text-slate-600">
              I am open to internships, junior developer roles, freelance work,
              and collaboration opportunities.
            </p>

            <div className="mt-8 space-y-4">
              {contactItems.map((item) => {
                const Icon = item.icon
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                    className="flex items-center gap-4 rounded-lg border border-slate-200 bg-white p-4 shadow-sm transition hover:border-blue-200"
                  >
                    <span className="inline-flex h-11 w-11 flex-none items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                      <Icon size={20} />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-slate-950">{item.label}</span>
                      <span className="block text-sm text-slate-600">{item.value}</span>
                    </span>
                  </a>
                )
              })}
            </div>

            <div className="mt-6 flex gap-3">
              <a
                href="https://github.com/OmBikramMalla"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition hover:border-blue-200 hover:text-blue-700"
              >
                <FiGithub size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/om-bikram-malla-21aa56326/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition hover:border-blue-200 hover:text-blue-700"
              >
                <FiLinkedin size={20} />
              </a>
            </div>
          </div>

          <form
            className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm"
            onSubmit={handleSubmit}
          >
            <input type="hidden" name="subject" value="New portfolio message" />
            <input
              type="checkbox"
              name="botcheck"
              className="hidden"
              tabIndex="-1"
              autoComplete="off"
            />

            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="text-sm font-semibold text-slate-700">Name</span>
                <input
                  type="text"
                  name="name"
                  required
                  className="mt-2 w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                  placeholder="Your name"
                />
              </label>
              <label className="block">
                <span className="text-sm font-semibold text-slate-700">Email</span>
                <input
                  type="email"
                  name="email"
                  required
                  className="mt-2 w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                  placeholder="Your email"
                />
              </label>
            </div>
            <label className="mt-5 block">
              <span className="text-sm font-semibold text-slate-700">Topic</span>
              <input
                type="text"
                name="topic"
                required
                className="mt-2 w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                placeholder="Project or opportunity"
              />
            </label>
            <label className="mt-5 block">
              <span className="text-sm font-semibold text-slate-700">Message</span>
              <textarea
                name="message"
                rows="6"
                required
                className="mt-2 w-full resize-none rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                placeholder="Write your message"
              />
            </label>

            {status.message && (
              <p
                className={`mt-5 rounded-lg px-4 py-3 text-sm font-medium ${
                  status.type === 'success'
                    ? 'bg-green-50 text-green-700'
                    : status.type === 'error'
                      ? 'bg-red-50 text-red-700'
                      : 'bg-blue-50 text-blue-700'
                }`}
              >
                {status.message}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-6 inline-flex w-full items-center justify-center rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-400 sm:w-auto"
            >
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
