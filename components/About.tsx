'use client'

import { motion } from 'framer-motion'
import { Brain, Layers, Server, Database, Code2 } from 'lucide-react'

const About = () => {
  const capabilities = [
    {
      icon: <Brain className="w-5 h-5" />,
      title: 'AI / Machine Learning',
      description:
        'LLMs, RAG, agent workflows, NLP, computer vision, deep learning, fine-tuning and model evaluation.',
      color: 'from-primary-500 to-primary-600',
    },
    {
      icon: <Server className="w-5 h-5" />,
      title: 'Backend & Systems',
      description:
        'REST APIs, asynchronous processing, background workers, WebSockets, databases, authentication, payments and event-driven workflows.',
      color: 'from-accent-500 to-accent-600',
    },
    {
      icon: <Code2 className="w-5 h-5" />,
      title: 'Full Stack & Product Engineering',
      description:
        'Applications connecting frontends, APIs, business logic, databases, dashboards and deployment.',
      color: 'from-secondary-500 to-secondary-600',
    },
    {
      icon: <Database className="w-5 h-5" />,
      title: 'Data & Analytics',
      description:
        'Data collection, scraping, enrichment, normalization, retrieval datasets, annotation pipelines and forecasting workflows.',
      color: 'from-blue-500 to-indigo-600',
    },
    {
      icon: <Layers className="w-5 h-5" />,
      title: 'MLOps & Infrastructure',
      description:
        'Model evaluation, tracing, observability, containerization, cloud ML services, deployment and production monitoring.',
      color: 'from-green-500 to-emerald-600',
    },
  ]

  return (
    <section id="about" className="py-24 bg-dark-900 relative overflow-hidden">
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
            <Brain className="w-4 h-4" />
            About &amp; What I Build
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
            From Models to
            <span className="gradient-text"> Production Software</span>
          </h2>
        </motion.div>

        <div className="max-w-4xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="card border border-white/10 space-y-4 text-dark-200 text-base md:text-lg leading-relaxed"
          >
            <p>
              I build AI systems that move beyond notebooks into deployable software. My work spans LLM agents,
              retrieval systems, computer vision, data pipelines, backend services, full-stack applications and the
              infrastructure required to evaluate and operate them reliably.
            </p>
            <p className="text-dark-300">
              At <span className="text-primary-400 font-medium">Joshnik AI Labs</span>, I work across AI-powered
              product workflows involving retrieval and ranking, multimodal processing, asynchronous services, real-time
              streaming, LLM evaluation and observability. My broader engineering work includes real-estate data
              ingestion, professional discovery, restaurant ordering and payment workflows, and Linux-based application
              deployment.
            </p>
            <p className="text-dark-300">
              Previously, I worked on computer-vision systems at <span className="text-white font-medium">Alemeno</span>,
              a RAG-based agricultural assistant at <span className="text-white font-medium">Atria University</span>, and
              medical-image classification pipelines at <span className="text-white font-medium">Cheslab</span>. I am
              interested in AI/ML engineering, GenAI, backend engineering, software systems and MLOps.
            </p>
          </motion.div>
        </div>

        <div className="mb-6 text-center">
          <h3 className="font-heading text-2xl font-bold text-white mb-2">What I Build</h3>
          <p className="text-dark-400 text-sm md:text-base">
            Core engineering capabilities across AI systems, backend services, data pipelines and infrastructure
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto">
          {capabilities.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              viewport={{ once: true }}
              className="card border border-white/10 hover:border-primary-500/30 transition-colors duration-200"
            >
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white mb-4`}>
                {item.icon}
              </div>
              <h4 className="font-heading font-semibold text-white text-base mb-2">{item.title}</h4>
              <p className="text-dark-400 text-sm leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
