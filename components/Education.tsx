'use client'

import { motion } from 'framer-motion'
import { GraduationCap, Calendar, MapPin, Award } from 'lucide-react'

const Education = () => {
  const degree = {
    degree: 'B.Tech in Digital Transformation',
    university: 'Atria University',
    location: 'Bengaluru, India',
    period: '11/2021 - 08/2025',
    grade: 'CGPA: 8.53 / 10.0',
    coursework: [
      'Machine Learning',
      'Deep Learning',
      'NLP',
      'Computer Vision',
      'Big Data',
      'MLOps',
      'Cloud Computing',
      'DSA',
    ],
  }

  const certificates = [
    {
      title: 'Natural Language Processing',
      provider: 'Coursera',
      date: 'February 2025',
      color: 'from-primary-500 to-primary-600',
    },
    {
      title: 'MLOps | Machine Learning Operations',
      provider: 'Coursera',
      date: 'October 2024',
      color: 'from-accent-500 to-accent-600',
    },
    {
      title: 'Cloud Security',
      provider: 'Palo Alto Networks Cybersecurity Academy',
      date: 'June 2024',
      color: 'from-secondary-500 to-secondary-600',
    },
  ]

  return (
    <section id="education" className="py-24 bg-dark-900 relative overflow-hidden">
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
            <GraduationCap className="w-4 h-4" />
            Education &amp; Certifications
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
            Academic
            <span className="gradient-text"> Foundation</span>
          </h2>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="card border border-primary-500/20 bg-dark-800/70 mb-12"
          >
            <div className="flex flex-col md:flex-row md:items-start gap-6">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center flex-shrink-0 hidden sm:flex">
                <GraduationCap className="w-7 h-7 text-white" />
              </div>

              <div className="flex-1">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-4">
                  <div>
                    <h3 className="font-heading font-bold text-white text-xl mb-1">{degree.degree}</h3>
                    <p className="text-dark-200 font-semibold text-base">{degree.university}</p>
                  </div>

                  <div className="flex flex-col gap-1.5 text-sm text-dark-400 lg:items-end flex-shrink-0">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4" />
                      <span>{degree.period}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-4 h-4" />
                      <span>{degree.location}</span>
                    </div>
                    <div className="mt-1">
                      <span className="px-3 py-1 rounded-full border text-xs font-bold bg-green-500/15 border-green-500/30 text-green-300">
                        {degree.grade}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/5">
                  <h4 className="font-semibold text-dark-300 text-xs uppercase tracking-wider mb-2.5">
                    Relevant Coursework
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {degree.coursework.map((course) => (
                      <span key={course} className="tech-pill">
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <div>
            <h3 className="font-heading text-xl font-bold text-white mb-6 text-center">
              Professional Certifications
            </h3>

            <div className="grid md:grid-cols-3 gap-4">
              {certificates.map((cert, index) => (
                <motion.div
                  key={cert.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                  viewport={{ once: true }}
                  className="card border border-white/10 text-center"
                >
                  <div
                    className={`w-10 h-10 rounded-xl bg-gradient-to-br ${cert.color} flex items-center justify-center mx-auto mb-3`}
                  >
                    <Award className="w-5 h-5 text-white" />
                  </div>
                  <h4 className="font-heading font-bold text-white mb-1 text-sm leading-snug">{cert.title}</h4>
                  <p className="text-primary-400 font-medium text-xs mb-1">{cert.provider}</p>
                  <p className="text-dark-400 text-xs">{cert.date}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Education
