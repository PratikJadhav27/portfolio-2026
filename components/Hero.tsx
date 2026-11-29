'use client'

import { motion } from 'framer-motion'
import { ArrowDown, Github, Linkedin, Mail, Download, ArrowRight, Zap, Building2, Users } from 'lucide-react'
import { siteConfig } from '@/lib/site'

const Hero = () => {
  const impactMetrics = [
    {
      value: '77%',
      label: 'Agent latency reduction (18s to 4.2s)',
      context: 'Brand-intelligence workflow',
      icon: <Zap className="w-4 h-4" />,
    },
    {
      value: '16K+',
      label: 'Brands covered',
      context: 'Brand-intelligence system',
      icon: <Building2 className="w-4 h-4" />,
    },
    {
      value: '50K+',
      label: 'Professional profiles',
      context: 'AI-powered discovery and retrieval workflow',
      icon: <Users className="w-4 h-4" />,
    },
  ]

  const socialLinks = [
    {
      href: siteConfig.github,
      icon: <Github className="w-5 h-5" />,
      label: 'GitHub',
      id: 'hero-github',
    },
    {
      href: siteConfig.linkedin,
      icon: <Linkedin className="w-5 h-5" />,
      label: 'LinkedIn',
      id: 'hero-linkedin',
    },
    {
      href: `mailto:${siteConfig.email}`,
      icon: <Mail className="w-5 h-5" />,
      label: 'Email',
      id: 'hero-email',
    },
  ]

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-dark-950">
      <div className="absolute inset-0 grid-bg opacity-40" />

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-primary-600/15 blur-[120px]" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-accent-600/10 blur-[120px]" />
      </div>

      <div className="relative z-10 container-max section-padding text-center py-28 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 mb-6"
        >
          <span className="section-tag">
            <span className="w-2 h-2 rounded-full bg-green-400" />
            AI/ML Engineer at Joshnik AI Labs &nbsp;&#183;&nbsp; {siteConfig.location}
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-heading text-5xl md:text-7xl font-bold text-white mb-4 leading-tight tracking-tight"
        >
          Pratik <span className="gradient-text">Jadhav</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-2xl font-heading font-semibold gradient-text-blue mb-6"
        >
          {siteConfig.roleTitle}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-dark-300 text-base md:text-lg max-w-3xl mx-auto mb-10 leading-relaxed"
        >
          I build intelligent systems, scalable backends and production software across LLMs, RAG, computer vision,
          APIs, databases, data pipelines and ML infrastructure. My work spans AI systems engineering, backend
          development, full-stack applications and the infrastructure needed to operate reliable software.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-10"
        >
          <a
            href="#projects"
            id="hero-view-projects"
            className="btn-primary flex items-center justify-center gap-2 text-base"
          >
            View My Work
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href={siteConfig.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            id="hero-download-resume"
            className="btn-secondary flex items-center justify-center gap-2 text-base"
          >
            <Download className="w-4 h-4" />
            Download Resume
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex justify-center gap-3 mb-14"
        >
          {socialLinks.map((link) => (
            <a
              key={link.id}
              id={link.id}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              aria-label={link.label}
              className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-dark-300 hover:text-white hover:border-primary-500/50 hover:bg-primary-500/10 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-400"
            >
              {link.icon}
            </a>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="grid sm:grid-cols-3 gap-4 max-w-3xl mx-auto mb-10"
        >
          {impactMetrics.map((stat) => (
            <div
              key={stat.label}
              className="card-glass p-5 rounded-2xl text-left border border-white/10"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="font-heading font-bold text-2xl md:text-3xl gradient-text">{stat.value}</div>
                <span className="text-primary-400">{stat.icon}</span>
              </div>
              <div className="text-white text-sm font-medium leading-snug">{stat.label}</div>
              <div className="text-dark-400 text-xs mt-1">{stat.context}</div>
            </div>
          ))}
        </motion.div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-dark-400 hover:text-primary-400 transition-colors duration-200"
      >
        <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
        <ArrowDown className="w-4 h-4" />
      </a>
    </section>
  )
}

export default Hero
