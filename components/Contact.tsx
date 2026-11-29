'use client'

import { motion } from 'framer-motion'
import { Mail, MapPin, Github, Linkedin, MessageSquare, ExternalLink } from 'lucide-react'
import { useState } from 'react'
import { siteConfig } from '@/lib/site'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [opened, setOpened] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const mailtoUrl = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
      formData.subject || 'Portfolio Contact'
    )}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`)}`
    window.open(mailtoUrl)
    setOpened(true)
    setTimeout(() => setOpened(false), 3000)
    setFormData({ name: '', email: '', subject: '', message: '' })
  }

  const socialLinks = [
    {
      icon: <Mail className="w-5 h-5" />,
      name: 'Email Me',
      detail: siteConfig.email,
      url: `mailto:${siteConfig.email}`,
      id: 'contact-email-direct',
    },
    {
      icon: <Linkedin className="w-5 h-5" />,
      name: 'LinkedIn',
      detail: 'linkedin.com/in/pratik-jadhav07',
      url: siteConfig.linkedin,
      id: 'contact-linkedin',
    },
    {
      icon: <Github className="w-5 h-5" />,
      name: 'GitHub',
      detail: 'github.com/PratikJadhav27',
      url: siteConfig.github,
      id: 'contact-github',
    },
  ]

  const inputClass =
    'w-full px-4 py-3 bg-dark-800/60 border border-white/10 rounded-xl text-white placeholder-dark-500 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500/50 transition-colors duration-200 text-sm'

  return (
    <section id="contact" className="py-24 bg-dark-950 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-30" />

      <div className="relative z-10 container-max section-padding">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="section-tag">
            <MessageSquare className="w-4 h-4" />
            Contact
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
            Get in
            <span className="gradient-text"> Touch</span>
          </h2>
          <p className="text-dark-400 text-lg max-w-2xl mx-auto">
            Reach out for AI/ML engineering, backend systems, or full-stack software roles and collaborations.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {/* Direct Channels */}
          <div className="space-y-4">
            {socialLinks.map((item) => (
              <a
                key={item.id}
                id={item.id}
                href={item.url}
                target={item.url.startsWith('http') ? '_blank' : undefined}
                rel={item.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="flex items-center justify-between gap-4 p-4 rounded-xl bg-dark-900/70 border border-white/10 hover:border-primary-500/40 transition-colors duration-200 group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-primary-500/15 border border-primary-500/20 flex items-center justify-center text-primary-300 flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-dark-400 text-xs font-medium mb-0.5">{item.name}</p>
                    <p className="text-white text-sm font-medium group-hover:text-primary-300 transition-colors">
                      {item.detail}
                    </p>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-dark-500 group-hover:text-primary-400 transition-colors" />
              </a>
            ))}

            <div className="flex items-center gap-4 p-4 rounded-xl bg-dark-900/50 border border-white/10">
              <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-dark-300 flex-shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-dark-400 text-xs font-medium mb-0.5">Location</p>
                <p className="text-white text-sm font-medium">{siteConfig.location}</p>
              </div>
            </div>
          </div>

          {/* Email Draft Composer */}
          <div className="card border border-white/10">
            <h3 className="font-heading text-lg font-bold text-white mb-1">Draft an Email</h3>
            <p className="text-dark-400 text-xs mb-5">
              Submitting opens your default email client addressed to {siteConfig.email}.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-dark-300 text-xs font-medium mb-1.5">
                    Name
                  </label>
                  <input
                    type="text"
                    id="contact-name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className={inputClass}
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-dark-300 text-xs font-medium mb-1.5">
                    Email
                  </label>
                  <input
                    type="email"
                    id="contact-email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className={inputClass}
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-dark-300 text-xs font-medium mb-1.5">
                  Subject
                </label>
                <input
                  type="text"
                  id="contact-subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className={inputClass}
                  placeholder="What's this about?"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-dark-300 text-xs font-medium mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className={`${inputClass} resize-none`}
                  placeholder="Tell me about your project or opportunity..."
                />
              </div>

              <button
                type="submit"
                id="contact-submit"
                className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-400 ${
                  opened
                    ? 'bg-green-500/20 border border-green-500/30 text-green-300'
                    : 'bg-gradient-to-r from-primary-600 to-accent-600 text-white hover:from-primary-500 hover:to-accent-500'
                }`}
              >
                {opened ? (
                  <>Opening your email client...</>
                ) : (
                  <>
                    <Mail className="w-4 h-4" />
                    Open Email
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
