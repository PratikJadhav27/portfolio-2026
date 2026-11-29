'use client'

import { motion } from 'framer-motion'
import { Wrench } from 'lucide-react'

const Skills = () => {
  const skillCategories = [
    {
      title: 'AI / GenAI',
      color: 'border-primary-500/30 bg-primary-500/5',
      titleColor: 'text-primary-300',
      skills: [
        'LLMs',
        'RAG',
        'DSPy',
        'LangChain',
        'LangGraph',
        'Hugging Face',
        'Prompt Engineering',
        'LoRA/PEFT',
        'LLM Evaluation',
        'Agent & Tool-Calling Workflows',
      ],
    },
    {
      title: 'Machine Learning / Computer Vision',
      color: 'border-accent-500/30 bg-accent-500/5',
      titleColor: 'text-accent-300',
      skills: [
        'PyTorch',
        'TensorFlow',
        'Scikit-learn',
        'CNNs',
        'NLP',
        'MTCNN',
        'InceptionResnetV1',
        'RF-DETR',
        'OpenCV',
        'Image Preprocessing',
      ],
    },
    {
      title: 'Backend & APIs',
      color: 'border-secondary-500/30 bg-secondary-500/5',
      titleColor: 'text-secondary-300',
      skills: [
        'Python',
        'FastAPI',
        'Flask',
        'REST APIs',
        'Async Python',
        'WebSockets',
        'Celery',
        'RabbitMQ',
        'Redis Streams',
      ],
    },
    {
      title: 'Databases & Retrieval',
      color: 'border-blue-500/30 bg-blue-500/5',
      titleColor: 'text-blue-300',
      skills: [
        'PostgreSQL',
        'MongoDB',
        'MySQL',
        'FAISS',
        'BM25',
        'Qdrant',
        'Vector Retrieval',
        'Hybrid Search',
      ],
    },
    {
      title: 'MLOps / Observability / Cloud',
      color: 'border-green-500/30 bg-green-500/5',
      titleColor: 'text-green-300',
      skills: [
        'MLflow',
        'Langfuse',
        'Prometheus',
        'Grafana',
        'Vertex AI',
        'Docker',
        'TensorFlow Serving',
        'GitHub Actions',
      ],
    },
    {
      title: 'Full Stack / Software',
      color: 'border-orange-500/30 bg-orange-500/5',
      titleColor: 'text-orange-300',
      skills: [
        'JavaScript',
        'TypeScript',
        'React',
        'Next.js',
        'Git',
        'GitHub',
        'Linux',
        'Docker Compose',
        'Nginx',
      ],
    },
  ]

  return (
    <section id="skills" className="py-24 bg-dark-950 relative overflow-hidden">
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
            <Wrench className="w-4 h-4" />
            Engineering Stack
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
            Technologies
            <span className="gradient-text"> Used in Production</span>
          </h2>
          <p className="text-dark-400 text-lg max-w-2xl mx-auto">
            Grouped by engineering domain — backed by shipped systems, pipelines and applications
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: catIndex * 0.05 }}
              viewport={{ once: true }}
              className={`p-5 rounded-2xl border ${category.color}`}
            >
              <h3 className={`font-heading font-semibold text-sm mb-3.5 ${category.titleColor}`}>
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {category.skills.map((skill) => (
                  <span key={skill} className="skill-badge text-xs">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
