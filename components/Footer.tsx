'use client'

import Image from 'next/image'
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react'
import { siteConfig } from '@/lib/site'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    {
      icon: <Github className="w-4 h-4" />,
      url: siteConfig.github,
      name: 'GitHub',
      id: 'footer-github',
    },
    {
      icon: <Linkedin className="w-4 h-4" />,
      url: siteConfig.linkedin,
      name: 'LinkedIn',
      id: 'footer-linkedin',
    },
    {
      icon: <Mail className="w-4 h-4" />,
      url: `mailto:${siteConfig.email}`,
      name: 'Email',
      id: 'footer-email',
    },
  ]

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <footer className="bg-dark-950 border-t border-white/5">
      <div className="container-max section-padding py-10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 pb-8 border-b border-white/5">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl overflow-hidden ring-1 ring-white/10">
              <Image
                src="/logo.jpg"
                alt="Pratik Jadhav Logo"
                width={32}
                height={32}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <span className="font-heading font-bold text-white text-base block leading-tight">
                {siteConfig.name}
              </span>
              <span className="text-dark-400 text-xs">{siteConfig.roleTitle}</span>
            </div>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-dark-400 hover:text-primary-400 transition-colors duration-200 text-sm"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {socialLinks.map((social) => (
              <a
                key={social.id}
                id={social.id}
                href={social.url}
                target={social.url.startsWith('http') ? '_blank' : undefined}
                rel={social.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                aria-label={social.name}
                className="w-9 h-9 rounded-lg bg-dark-900 border border-white/10 flex items-center justify-center text-dark-300 hover:text-white hover:border-primary-500/40 transition-colors duration-200"
              >
                {social.icon}
              </a>
            ))}
            <a
              href="#home"
              id="back-to-top"
              aria-label="Back to top"
              className="w-9 h-9 rounded-lg bg-dark-900 border border-white/10 flex items-center justify-center text-dark-300 hover:text-white hover:border-primary-500/40 transition-colors duration-200"
            >
              <ArrowUp className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row justify-between items-center gap-2 text-dark-500 text-xs">
          <p>
            &copy; {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          <p>{siteConfig.location}</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
