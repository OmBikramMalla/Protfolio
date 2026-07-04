import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'

const footerLinks = [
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

function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-8 sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <div>
          <p className="font-semibold">Om Bikram Malla</p>
          <p className="mt-1 text-sm text-slate-400">
            MERN Stack Developer | Frontend Developer
          </p>
        </div>

        <div className="flex items-center gap-3">
          {footerLinks.map((link) => {
            const Icon = link.icon
            return (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
                aria-label={link.label}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-slate-300 transition hover:-translate-y-0.5 hover:border-blue-400 hover:text-white"
              >
                <Icon size={18} />
              </a>
            )
          })}
          <a
            href="#home"
            className="ml-1 rounded-lg border border-white/10 px-3 py-2 text-sm font-semibold text-slate-300 transition hover:border-blue-400 hover:text-white"
          >
            Back to top
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
