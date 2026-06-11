import { motion } from 'framer-motion'
import { Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react'
import { useState } from 'react'
import { personalInfo } from '../data/portfolioData'
import SectionHeading from './SectionHeading'

const contactMethods = [
  {
    icon: Mail,
    label: 'Email',
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
  },
  {
    icon: Phone,
    label: 'Phone',
    value: personalInfo.phone,
    href: `tel:${personalInfo.phone.replace(/-/g, '')}`,
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: personalInfo.linkedinDisplay,
    href: personalInfo.linkedin,
  },
]

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const validate = () => {
    const newErrors = {}
    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Enter a valid email'
    }
    if (!formData.message.trim()) newErrors.message = 'Message is required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validate()) {
      const mailtoLink = `mailto:${personalInfo.email}?subject=Portfolio Contact from ${encodeURIComponent(formData.name)}&body=${encodeURIComponent(formData.message + '\n\nFrom: ' + formData.email)}`
      window.location.href = mailtoLink
      setSubmitted(true)
      setTimeout(() => setSubmitted(false), 3000)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  return (
    <section id="contact" className="py-20" aria-label="Contact">
      <div className="section-container">
        <SectionHeading
          subtitle="Contact"
          title="Let's Connect"
          description="Open to exciting opportunities at forward-thinking MNCs"
        />

        <div className="grid gap-8 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {contactMethods.map((method, index) => (
              <motion.a
                key={method.label}
                href={method.href}
                target={method.label === 'LinkedIn' ? '_blank' : undefined}
                rel={method.label === 'LinkedIn' ? 'noopener noreferrer' : undefined}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ x: 6 }}
                className="glass-card flex items-center gap-4 p-5 transition-shadow hover:shadow-accent-cyan/10"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-accent-cyan to-accent-blue">
                  <method.icon size={22} className="text-white" />
                </div>
                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{method.label}</p>
                  <p className="font-medium text-slate-900 dark:text-white">{method.value}</p>
                </div>
              </motion.a>
            ))}

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400"
            >
              <MapPin size={16} className="text-accent-cyan" />
              Available for remote & on-site opportunities
            </motion.div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            onSubmit={handleSubmit}
            className="glass-card space-y-5 p-8"
            noValidate
          >
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={`w-full rounded-xl border bg-white/50 px-4 py-3 text-slate-900 transition-all focus:border-accent-cyan focus:outline-none focus:ring-2 focus:ring-accent-cyan/20 dark:bg-white/5 dark:text-white ${
                  errors.name ? 'border-red-400' : 'border-slate-200 dark:border-white/10'
                }`}
                placeholder="Your name"
              />
              {errors.name && <p className="mt-1 text-sm text-red-400">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={`w-full rounded-xl border bg-white/50 px-4 py-3 text-slate-900 transition-all focus:border-accent-cyan focus:outline-none focus:ring-2 focus:ring-accent-cyan/20 dark:bg-white/5 dark:text-white ${
                  errors.email ? 'border-red-400' : 'border-slate-200 dark:border-white/10'
                }`}
                placeholder="your@email.com"
              />
              {errors.email && <p className="mt-1 text-sm text-red-400">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="message" className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={5}
                className={`w-full resize-none rounded-xl border bg-white/50 px-4 py-3 text-slate-900 transition-all focus:border-accent-cyan focus:outline-none focus:ring-2 focus:ring-accent-cyan/20 dark:bg-white/5 dark:text-white ${
                  errors.message ? 'border-red-400' : 'border-slate-200 dark:border-white/10'
                }`}
                placeholder="Your message..."
              />
              {errors.message && <p className="mt-1 text-sm text-red-400">{errors.message}</p>}
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent-cyan to-accent-blue px-6 py-3 font-semibold text-white shadow-lg shadow-accent-cyan/25"
            >
              <Send size={18} />
              {submitted ? 'Opening email client...' : 'Send Message'}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
