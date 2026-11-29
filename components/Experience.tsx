'use client'

import { motion } from 'framer-motion'
import { Calendar, MapPin, Building2, Briefcase } from 'lucide-react'

const Experience = () => {
  const experiences = [
    {
      title: 'AI/ML Engineer',
      company: 'Joshnik AI Labs',
      location: 'Remote, India',
      period: 'Mar 2025 – Present',
      type: 'Full-time',
      color: 'from-primary-500 to-primary-600',
      description: [
        'Optimized a brand-intelligence agent serving 16K+ brands, reducing latency by 77% (18s to 4.2s) through parallel retrieval, deterministic ranking, context reduction and MLflow evaluation.',
        'Built an AI professional-discovery workflow combining LLM reasoning, Sentence Transformer embeddings and retrieval across 50K+ profiles, 48 categories and 27 locations.',
        'Engineered asynchronous data-ingestion workflows for real-estate listings, connecting crawling, extraction, persistence and dashboard delivery through FastAPI, Celery, RabbitMQ and MongoDB.',
        'Contributed to a multimodal event platform for 6,000+ participants, combining a DSPy/ReAct campaign workflow with MTCNN and InceptionResnetV1 face search and WebSocket streaming across approximately 10K faces per campaign.',
        'Built and maintained restaurant-product backend workflows spanning multi-tenant sessions, menus, bookings, loyalty, authentication, payment processing and real-time table availability.',
        'Integrated Razorpay through an isolated payment service and implemented HMAC-SHA256 webhook verification for payment-event handling.',
        'Worked on LLMOps workflows using DSPy, MLflow, Prometheus and Redis Streams for evaluation, tracing, telemetry and tool-calling workflows.',
        'Contributed to Linux VM deployment and service operations involving Docker Compose, Nginx and SSL configuration for the DreamStorey application.',
      ],
      technologies: [
        'DSPy',
        'FastAPI',
        'Celery',
        'RabbitMQ',
        'MongoDB',
        'Redis Streams',
        'MLflow',
        'Prometheus',
        'Razorpay',
        'WebSockets',
        'Docker Compose',
        'Nginx',
      ],
    },
    {
      title: 'Machine Learning Intern',
      company: 'Alemeno Private Limited',
      location: 'Mumbai, India',
      period: 'Apr 2024 – Oct 2024',
      type: 'Internship',
      color: 'from-accent-500 to-accent-600',
      description: [
        'Engineered a hybrid vision-LLM LCD defect-detection system across 17 defect classes, combining LLM prompting, CNNs, object detection and preprocessing to improve accuracy from 34% to 92%.',
        'Curated 10K+ annotations and built preprocessing and hard-negative-mining pipelines; trained models using Vertex AI.',
        'Built a satellite ship-detection pipeline across 42K+ SAR/EO images using RF-DETR, image tiling, automated annotation, COCO conversion and resumable batch processing.',
      ],
      technologies: ['Python', 'TensorFlow', 'Vertex AI', 'Docker', 'RF-DETR', 'CNNs', 'LLMs', 'Computer Vision'],
    },
    {
      title: 'Applied AI Intern',
      company: 'Atria University',
      location: 'Bengaluru, India',
      period: 'Aug 2023 – Mar 2024',
      type: 'Internship',
      color: 'from-secondary-500 to-secondary-600',
      description: [
        'Built a RAG-based agricultural assistant using large-scale document retrieval, RAG/RAFT experimentation and a custom LLM-as-a-Judge evaluation framework, improving retrieval precision by 25–35% while reducing hallucinations.',
      ],
      technologies: ['LLaMA', 'RAG', 'RAFT', 'LLM-as-a-Judge', 'Prompt Engineering', 'NLP'],
    },
    {
      title: 'Machine Learning Intern',
      company: 'Cheslab Private Limited',
      location: 'Bengaluru, India',
      period: 'Apr 2023 – Jun 2023',
      type: 'Internship',
      color: 'from-green-500 to-emerald-600',
      description: [
        'Developed CNN-based skin-disease classification pipelines using 100K+ medical images, contributing to dataset engineering, preprocessing, class balancing, model training and healthcare AI application integration.',
      ],
      technologies: ['Python', 'TensorFlow', 'CNN', 'Data Engineering', 'Computer Vision'],
    },
  ]

  return (
    <section id="experience" className="py-24 bg-dark-950 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-30" />

      <div className="relative z-10 container-max section-padding">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="section-tag">
            <Briefcase className="w-4 h-4" />
            Work Experience
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
            Professional
            <span className="gradient-text"> Experience</span>
          </h2>
          <p className="text-dark-400 text-lg max-w-2xl mx-auto">
            Production AI/ML engineering, backend services, data pipelines and full-stack product delivery
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto relative">
          <div className="absolute left-6 top-6 bottom-6 w-px bg-gradient-to-b from-primary-500/50 via-accent-500/30 to-transparent hidden md:block" />

          {experiences.map((exp, index) => (
            <motion.div
              key={`${exp.company}-${exp.period}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              viewport={{ once: true }}
              className="relative mb-8 last:mb-0"
            >
              <div
                className={`absolute left-4 top-6 w-4 h-4 rounded-full bg-gradient-to-br ${exp.color} border-2 border-dark-950 hidden md:block z-10`}
              />

              <div className="md:ml-14">
                <div className="card border border-white/10 hover:border-primary-500/30 transition-colors duration-200">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1.5">
                        <span
                          className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold bg-gradient-to-r ${exp.color} text-white`}
                        >
                          {exp.type}
                        </span>
                      </div>
                      <h3 className="font-heading text-xl font-bold text-white mb-1">{exp.title}</h3>
                      <div className="flex items-center gap-1.5 text-primary-400 font-medium text-sm">
                        <Building2 className="w-4 h-4" />
                        {exp.company}
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5 text-sm text-dark-400 sm:items-end flex-shrink-0">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4" />
                        <span>{exp.period}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-4 h-4" />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>

                  <ul className="space-y-2.5 mb-5 text-dark-300 text-sm leading-relaxed">
                    {exp.description.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary-400 mt-2 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/5">
                    {exp.technologies.map((tech) => (
                      <span key={tech} className="tech-pill">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
