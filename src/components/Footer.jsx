import { motion } from 'framer-motion'
import { Github, Heart, Linkedin, Mail } from 'lucide-react'
import { personalInfo } from '../data/portfolioData'

const socialLinks = [
  { icon: Mail, href: `mailto:${personalInfo.email}`, label: 'Email' },
  { icon: Linkedin, href: personalInfo.linkedin, label: 'LinkedIn' },
  { icon: Github, href: '#', label: 'GitHub' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-slate-200/50 py-8 dark:border-white/10" role="contentinfo">
      <div className="section-container">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center gap-1 text-sm text-slate-500 dark:text-slate-400"
          >
            © {year} {personalInfo.name}. Built with
            <Heart size={14} className="text-red-400" aria-hidden="true" />
            React & Tailwind
          </motion.p>

          <div className="flex gap-4">
            {socialLinks.map((link) => (
              <motion.a
                key={link.label}
                href={link.href}
                target={link.label === 'LinkedIn' ? '_blank' : undefined}
                rel={link.label === 'LinkedIn' ? 'noopener noreferrer' : undefined}
                whileHover={{ scale: 1.1, y: -2 }}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/50 text-slate-600 transition-colors hover:border-accent-cyan/50 hover:text-accent-cyan dark:border-white/10 dark:text-slate-400"
                aria-label={link.label}
              >
                <link.icon size={18} />
              </motion.a>
            ))}
          </div>
        </div>

        <p className="mt-4 text-center text-xs text-slate-400 dark:text-slate-500">
          Python Backend & AI Engineer — Seeking opportunities at forward-thinking MNCs
        </p>
      </div>
    </footer>
  )
}
