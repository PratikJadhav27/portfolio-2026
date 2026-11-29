'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ExternalLink,
  Github,
  FolderOpen,
  ChevronDown,
  ChevronUp,
  Lock,
  Layers,
  ArrowRight,
  Archive,
} from 'lucide-react'
import { siteConfig } from '@/lib/site'

interface ArchitectureStep {
  label: string
  detail: string
}

interface FeaturedProject {
  id: string
  title: string
  roleTag: string
  badge: string
  badgeColor: string
  outcome: string
  summary: string
  technologies: string[]
  githubUrl: string | null
  liveUrl: string | null
  caseStudy: {
    problem: string
    role: string
    architecture: string
    implementation: string
    outcome: string
    diagram?: ArchitectureStep[]
  }
}

interface ArchiveProject {
  id: string
  title: string
  roleTag: string
  context: string
  summary: string
  technologies: string[]
  categories: string[]
  githubUrl: string | null
  liveUrl: string | null
}

const Projects = () => {
  const [expandedId, setExpandedId] = useState<string | null>('curalink')
  const [activeFilter, setActiveFilter] = useState<string>('all')

  const featuredProjects: FeaturedProject[] = [
    {
      id: 'curalink',
      title: 'Curalink — AI Medical Research Assistant',
      roleTag: 'AI/ML & GenAI',
      badge: '3rd Place · AI Hackathon',
      badgeColor: 'text-yellow-300 bg-yellow-500/10 border-yellow-500/30',
      outcome: '3rd Place, AI Hackathon (800+ participants)',
      summary:
        'Fine-tuned Flan-T5-base with LoRA/PEFT on 8K medical training examples for structured PubMed search. Built a multi-source research RAG pipeline retrieving evidence from PubMed, OpenAlex and ClinicalTrials.gov, ranking sources using semantic similarity, recency and credibility before grounded Llama-3.3-70B synthesis.',
      technologies: ['FastAPI', 'Flan-T5', 'LoRA/PEFT', 'MiniLM', 'Groq Llama-3.3-70B', 'MongoDB'],
      githubUrl: 'https://github.com/PratikJadhav27/Curalink-Assistant',
      liveUrl: 'https://curalink-assistant.vercel.app',
      caseStudy: {
        problem:
          'Clinical and biomedical queries require structured MeSH/Boolean search across fragmented literature and trial registries without hallucinated citations.',
        role: 'Architected the query-translation fine-tuning pipeline, multi-source retrieval, evidence ranking and FastAPI synthesis service.',
        architecture:
          'User Query -> Flan-T5 (LoRA) Boolean/MeSH Translator -> Concurrent Retrieval (PubMed, OpenAlex, ClinicalTrials.gov) -> MiniLM + Recency + Credibility Ranker -> Grounded Llama-3.3-70B Synthesis.',
        implementation:
          'Fine-tuned Flan-T5-base with LoRA/PEFT on 8K medical examples; implemented async FastAPI endpoints and MongoDB persistence for search and citation tracking.',
        outcome: '3rd Place out of 800+ participants in AI Hackathon with live deployed web app.',
        diagram: [
          { label: 'Query Input', detail: 'Natural language medical question' },
          { label: 'Flan-T5 + LoRA', detail: 'Structured PubMed query generation' },
          { label: 'Multi-Source RAG', detail: 'PubMed · OpenAlex · ClinicalTrials' },
          { label: 'Evidence Ranker', detail: 'MiniLM + recency + credibility' },
          { label: 'Llama-3.3-70B', detail: 'Grounded cited synthesis' },
        ],
      },
    },
    {
      id: 'pdf-corpus-chat',
      title: 'PDF Corpus Chat — Multi-Document RAG System',
      roleTag: 'GenAI / RAG & MLOps',
      badge: 'RAG & Evaluation',
      badgeColor: 'text-primary-300 bg-primary-500/10 border-primary-500/30',
      outcome: 'Isolated Qdrant hybrid retrieval with automated LLM-as-a-Judge & Langfuse CI checks',
      summary:
        'Built a multi-document RAG system with isolated Qdrant stores, hybrid dense and BM25 retrieval, Reciprocal Rank Fusion and cross-encoder reranking. Added evaluation and CI with verified Q&A cases, LLM-as-a-Judge metrics, citation validation, Langfuse tracing and automated tests.',
      technologies: [
        'Python',
        'Streamlit',
        'LangChain',
        'Qdrant',
        'Gemini',
        'BM25',
        'Cross-Encoder',
        'Langfuse',
        'Docker',
        'GitHub Actions',
      ],
      githubUrl: null,
      liveUrl: null,
      caseStudy: {
        problem:
          'Multi-document Q&A often suffers from cross-corpus leakage, weak keyword recall on technical terms, and silent regressions when prompts or chunking change.',
        role: 'Designed the retrieval pipeline, isolated vector store architecture, evaluation suite and CI quality gates.',
        architecture:
          'PDF Ingestion -> Isolated Qdrant Collection -> Hybrid Search (Dense + BM25) -> Reciprocal Rank Fusion -> Cross-Encoder Rerank -> Grounded Generation + Langfuse Trace.',
        implementation:
          'Combined dense embeddings and BM25 via RRF, added cross-encoder reranking, citation validation, and GitHub Actions CI running verified Q&A and LLM-as-a-Judge checks.',
        outcome: 'Repeatable, traced multi-document RAG workflow with automated CI quality verification.',
        diagram: [
          { label: 'Document Store', detail: 'Isolated Qdrant collections' },
          { label: 'Hybrid Retrieval', detail: 'Dense vectors + BM25' },
          { label: 'RRF & Rerank', detail: 'Cross-encoder scoring' },
          { label: 'Cited Answer', detail: 'Citation validation' },
          { label: 'CI & Tracing', detail: 'Langfuse + LLM-as-a-Judge' },
        ],
      },
    },
    {
      id: 'dreamstorey',
      title: 'DreamStorey — Full-Stack Real-Estate Platform',
      roleTag: 'Full Stack & Infrastructure',
      badge: 'Professional Engineering',
      badgeColor: 'text-accent-300 bg-accent-500/10 border-accent-500/30',
      outcome: 'Async property-ingestion pipeline and full-stack platform deployed on Linux VM',
      summary:
        'Full-stack real-estate platform involving a Next.js frontend, FastAPI services, MongoDB, Redis, Docker Compose, Linux VM deployment, Nginx and SSL configuration. The related ingestion workflow processes property URLs through crawling, extraction, persistence and dashboard delivery.',
      technologies: ['Next.js', 'React', 'FastAPI', 'MongoDB', 'Redis', 'Docker', 'Linux', 'Nginx'],
      githubUrl: null,
      liveUrl: null,
      caseStudy: {
        problem:
          'Real-estate listings arrive as unstructured external URLs that must be reliably crawled, normalized, stored and served to a responsive web dashboard.',
        role: 'Engineered backend services, asynchronous ingestion workflows, and Linux VM deployment operations.',
        architecture:
          'Next.js Frontend -> Nginx (SSL) -> FastAPI Services -> Celery / RabbitMQ Workers -> MongoDB & Redis.',
        implementation:
          'Built async crawling and extraction workers feeding MongoDB and dashboard APIs; configured Docker Compose services, Nginx reverse proxy and SSL on a Linux VM.',
        outcome: 'End-to-end production-ready property ingestion and web application delivery.',
        diagram: [
          { label: 'Next.js UI', detail: 'Client dashboard & views' },
          { label: 'Nginx + SSL', detail: 'Reverse proxy on Linux VM' },
          { label: 'FastAPI', detail: 'Core API & orchestration' },
          { label: 'Async Workers', detail: 'Crawl, extract & normalize' },
          { label: 'MongoDB + Redis', detail: 'Persistence & caching' },
        ],
      },
    },
    {
      id: 'restaurant-platform',
      title: 'Multi-Tenant Restaurant Ordering Platform',
      roleTag: 'Backend & Systems',
      badge: 'Professional Engineering',
      badgeColor: 'text-green-300 bg-green-500/10 border-green-500/30',
      outcome: 'Multi-tenant ordering, isolated Razorpay HMAC-SHA256 payments & WebSocket table availability',
      summary:
        'Built backend services for a multi-tenant restaurant ordering platform using FastAPI, PostgreSQL, MongoDB and Redis, covering sessions, menus, loyalty, bookings, authentication and real-time table availability. Includes Razorpay integration through an isolated payment microservice and HMAC-SHA256 webhook verification.',
      technologies: ['FastAPI', 'PostgreSQL', 'MongoDB', 'Redis', 'Razorpay', 'WebSockets', 'JWT', 'Supabase'],
      githubUrl: null,
      liveUrl: null,
      caseStudy: {
        problem:
          'Multi-tenant dining venues require strict tenant isolation, real-time table state, secure payment verification and automated booking lifecycle handling.',
        role: 'Built and maintained core backend workflows, RBAC/auth integration, real-time WebSocket updates and the isolated payment service.',
        architecture:
          'Client Sessions -> FastAPI Core (RBAC, JWT/Supabase) -> PostgreSQL / MongoDB / Redis -> WebSocket Table Updates + Isolated Razorpay Payment Service.',
        implementation:
          'Implemented multi-tenant sessions, menus, loyalty, scheduled booking cancellation, WebSocket table availability, and HMAC-SHA256 webhook verification for Razorpay events.',
        outcome: 'Reliable multi-tenant backend covering ordering, bookings, loyalty and verified payments.',
        diagram: [
          { label: 'Auth & RBAC', detail: 'JWT / Supabase multi-tenant' },
          { label: 'Core FastAPI', detail: 'Menus, orders, bookings, loyalty' },
          { label: 'WebSockets', detail: 'Real-time table availability' },
          { label: 'Data Layer', detail: 'PostgreSQL · MongoDB · Redis' },
          { label: 'Payment Service', detail: 'Razorpay + HMAC-SHA256' },
        ],
      },
    },
    {
      id: 'emotion-music',
      title: 'Facial Emotion-Based Music Recommendation',
      roleTag: 'Computer Vision',
      badge: 'Live Demo · Open Source',
      badgeColor: 'text-blue-300 bg-blue-500/10 border-blue-500/30',
      outcome: '69.2% test accuracy across 7 emotions on 35K+ images (+20pp minority-class recall)',
      summary:
        'Developed an emotion-recognition system using 35K+ images, achieving 69.2% test accuracy across seven emotion classes and improving minority-class recall by 20 percentage points. Built a real-time recommendation workflow using probabilistic emotion fusion, confidence filtering and feedback-driven personalization.',
      technologies: ['TensorFlow', 'Keras', 'OpenCV', 'Streamlit', 'WebRTC', 'Grad-CAM', 'iTunes API'],
      githubUrl: 'https://github.com/PratikJadhav27/Music-Recommendation-System-Using-Facial-Emotion-Recognition',
      liveUrl: 'https://pratikjadhav27-music-recommendation-system-using-fac-app-bfderb.streamlit.app',
      caseStudy: {
        problem:
          'Facial emotion datasets are heavily imbalanced and noisy in live webcam feeds, causing unstable recommendations.',
        role: 'Trained the CNN emotion classifier, addressed class imbalance, added Grad-CAM interpretability and built the Streamlit + WebRTC app.',
        architecture:
          'WebRTC Webcam Frame -> OpenCV Face Detection -> TensorFlow CNN Classifier -> Probabilistic Emotion Fusion & Confidence Filter -> iTunes API Recommendations.',
        implementation:
          'Trained on 35K+ images across 7 emotion classes, improved minority-class recall by 20 percentage points, and integrated user feedback personalization.',
        outcome: '69.2% test accuracy with a live interactive Streamlit deployment.',
      },
    },
  ]

  const archiveProjects: ArchiveProject[] = [
    {
      id: 'audio-caption',
      title: 'Audio Caption Generation for Visually Impaired',
      roleTag: 'Computer Vision · Accessibility',
      context: 'Open Source',
      summary:
        'Image-captioning and text-to-speech accessibility application using VGG-16 feature extraction, Transformer sequence modeling and a Flask web API.',
      technologies: ['Python', 'VGG-16', 'Transformers', 'Flask', 'Pyttsx3'],
      categories: ['ai-ml', 'cv', 'backend'],
      githubUrl: 'https://github.com/PratikJadhav27/audio-caption-generation',
      liveUrl: null,
    },
    {
      id: 'agri-llm',
      title: 'Agricultural LLM Assistant',
      roleTag: 'GenAI / RAG · Research',
      context: 'Atria University',
      summary:
        'RAG-based agricultural assistant built with large-scale document retrieval, RAG/RAFT experimentation and a custom LLM-as-a-Judge evaluation framework, improving retrieval precision by 25–35%.',
      technologies: ['LLaMA', 'RAG', 'RAFT', 'LLM-as-a-Judge', 'NLP'],
      categories: ['ai-ml', 'genai-rag'],
      githubUrl: null,
      liveUrl: null,
    },
    {
      id: 'alemeno-vision',
      title: 'LCD Defect Detection & Satellite Ship Detection',
      roleTag: 'Computer Vision · MLOps',
      context: 'Alemeno Private Limited',
      summary:
        'Hybrid vision-LLM LCD defect-detection system across 17 classes (34% to 92% accuracy) and satellite ship-detection pipeline across 42K+ SAR/EO images using RF-DETR and Vertex AI.',
      technologies: ['Python', 'TensorFlow', 'RF-DETR', 'Vertex AI', 'Docker'],
      categories: ['ai-ml', 'cv', 'data', 'mlops'],
      githubUrl: null,
      liveUrl: null,
    },
    {
      id: 'cheslab-skin',
      title: 'Skin Disease Classification Pipeline',
      roleTag: 'Computer Vision · Data',
      context: 'Cheslab Private Limited',
      summary:
        'CNN-based skin-disease classification pipelines using 100K+ medical images, covering dataset engineering, preprocessing, class balancing and application integration.',
      technologies: ['Python', 'TensorFlow', 'CNNs', 'Data Engineering'],
      categories: ['ai-ml', 'cv', 'data'],
      githubUrl: null,
      liveUrl: null,
    },
    {
      id: 'ai-task-system',
      title: 'AI Task Management System',
      roleTag: 'Full Stack',
      context: 'Open Source',
      summary:
        'JavaScript-based task management application exploring AI-assisted task categorization and prioritization.',
      technologies: ['JavaScript', 'Web UI'],
      categories: ['full-stack'],
      githubUrl: 'https://github.com/PratikJadhav27/aI-task-system',
      liveUrl: null,
    },
  ]

  const archiveFilters = [
    { id: 'all', label: 'All' },
    { id: 'ai-ml', label: 'AI/ML' },
    { id: 'genai-rag', label: 'GenAI / RAG' },
    { id: 'cv', label: 'Computer Vision' },
    { id: 'backend', label: 'Backend' },
    { id: 'full-stack', label: 'Full Stack' },
    { id: 'data', label: 'Data' },
    { id: 'mlops', label: 'MLOps' },
  ]

  const filteredArchive =
    activeFilter === 'all'
      ? archiveProjects
      : archiveProjects.filter((project) => project.categories.includes(activeFilter))

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id))
  }

  return (
    <section id="projects" className="py-24 bg-dark-900 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-30" />

      <div className="relative z-10 container-max section-padding">
        {/* Featured Work Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="section-tag">
            <FolderOpen className="w-4 h-4" />
            Featured Work
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
            Selected
            <span className="gradient-text"> Systems &amp; Projects</span>
          </h2>
          <p className="text-dark-400 text-lg max-w-2xl mx-auto">
            Production backends, RAG systems, full-stack platforms and applied ML — with architecture and outcomes
          </p>
        </motion.div>

        {/* Featured Work Cards */}
        <div className="space-y-6 max-w-5xl mx-auto mb-24">
          {featuredProjects.map((project, index) => {
            const isExpanded = expandedId === project.id
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="card border border-white/10 hover:border-primary-500/30 transition-colors duration-200"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${project.badgeColor}`}>
                        {project.badge}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-white/5 border border-white/10 text-dark-300">
                        {project.roleTag}
                      </span>
                    </div>
                    <h3 className="font-heading text-xl md:text-2xl font-bold text-white">{project.title}</h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 flex-shrink-0">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-dark-800 border border-white/10 text-dark-200 hover:text-white hover:border-primary-500/40 text-xs font-medium transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                        Repository
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-dark-800/50 border border-white/5 text-dark-400 text-xs">
                        <Lock className="w-3.5 h-3.5" />
                        Private / Work
                      </span>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary-500/20 border border-primary-500/30 text-primary-300 hover:text-white hover:bg-primary-500/30 text-xs font-medium transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>

                <p className="text-primary-300 text-sm font-medium mb-3">{project.outcome}</p>
                <p className="text-dark-300 text-sm md:text-base leading-relaxed mb-5">{project.summary}</p>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/5">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="tech-pill">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleExpand(project.id)}
                    aria-expanded={isExpanded}
                    aria-controls={`case-study-${project.id}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-400 hover:text-primary-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-400 rounded-md px-2 py-1"
                  >
                    <Layers className="w-3.5 h-3.5" />
                    {isExpanded ? 'Hide Architecture & Details' : 'View Architecture & Details'}
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                </div>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      id={`case-study-${project.id}`}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-5 pt-5 border-t border-white/10 space-y-5">
                        {project.caseStudy.diagram && (
                          <div>
                            <h4 className="text-xs font-semibold uppercase tracking-wider text-dark-400 mb-3">
                              High-Level Architecture
                            </h4>
                            <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 items-stretch">
                              {project.caseStudy.diagram.map((step, i) => (
                                <div key={step.label} className="flex items-center gap-2">
                                  <div className="flex-1 p-3 rounded-xl bg-dark-950/70 border border-white/10 h-full">
                                    <div className="text-xs font-semibold text-primary-300">{step.label}</div>
                                    <div className="text-[11px] text-dark-400 mt-0.5 leading-snug">{step.detail}</div>
                                  </div>
                                  {i < project.caseStudy.diagram!.length - 1 && (
                                    <ArrowRight className="w-3.5 h-3.5 text-dark-500 hidden sm:block flex-shrink-0" />
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        <div className="grid md:grid-cols-2 gap-4 text-sm">
                          <div className="p-3.5 rounded-xl bg-dark-950/50 border border-white/5">
                            <span className="text-xs font-semibold uppercase tracking-wider text-dark-400 block mb-1">
                              Problem
                            </span>
                            <p className="text-dark-300 leading-relaxed">{project.caseStudy.problem}</p>
                          </div>
                          <div className="p-3.5 rounded-xl bg-dark-950/50 border border-white/5">
                            <span className="text-xs font-semibold uppercase tracking-wider text-dark-400 block mb-1">
                              My Role
                            </span>
                            <p className="text-dark-300 leading-relaxed">{project.caseStudy.role}</p>
                          </div>
                          <div className="p-3.5 rounded-xl bg-dark-950/50 border border-white/5">
                            <span className="text-xs font-semibold uppercase tracking-wider text-dark-400 block mb-1">
                              Implementation
                            </span>
                            <p className="text-dark-300 leading-relaxed">{project.caseStudy.implementation}</p>
                          </div>
                          <div className="p-3.5 rounded-xl bg-dark-950/50 border border-white/5">
                            <span className="text-xs font-semibold uppercase tracking-wider text-dark-400 block mb-1">
                              Outcome
                            </span>
                            <p className="text-dark-200 leading-relaxed">{project.caseStudy.outcome}</p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            )
          })}
        </div>

        {/* Project Archive */}
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-8">
            <span className="section-tag">
              <Archive className="w-4 h-4" />
              Project Archive
            </span>
            <h3 className="font-heading text-2xl md:text-3xl font-bold text-white mb-2">
              Supporting &amp; Earlier Work
            </h3>
            <p className="text-dark-400 text-sm md:text-base">
              Filter by engineering domain
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter archive projects by domain"
            className="flex flex-wrap justify-center gap-2 mb-8"
          >
            {archiveFilters.map((filter) => {
              const active = activeFilter === filter.id
              return (
                <button
                  key={filter.id}
                  type="button"
                  id={`filter-${filter.id}`}
                  aria-pressed={active}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors duration-200 border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-400 ${
                    active
                      ? 'bg-primary-500/20 border-primary-500/50 text-primary-200'
                      : 'bg-dark-800/60 border-white/10 text-dark-300 hover:text-white hover:border-white/20'
                  }`}
                >
                  {filter.label}
                </button>
              )
            })}
          </div>

          {filteredArchive.length === 0 ? (
            <div className="card text-center text-dark-400 text-sm py-8 border border-white/10">
              No archived projects match this filter — check Featured Work above for{' '}
              {archiveFilters.find((f) => f.id === activeFilter)?.label} systems.
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-5">
              {filteredArchive.map((project) => (
                <div
                  key={project.id}
                  className="card border border-white/10 hover:border-primary-500/30 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div>
                        <span className="text-xs font-medium text-primary-400">{project.context}</span>
                        <h4 className="font-heading font-bold text-white text-base mt-0.5">{project.title}</h4>
                      </div>
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${project.title} on GitHub`}
                          className="w-8 h-8 rounded-lg bg-dark-800 border border-white/10 flex items-center justify-center text-dark-300 hover:text-white hover:border-primary-500/40 transition-colors flex-shrink-0"
                        >
                          <Github className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                    <p className="text-xs text-dark-400 mb-3">{project.roleTag}</p>
                    <p className="text-dark-300 text-sm leading-relaxed mb-4">{project.summary}</p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/5">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="tech-pill">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="text-center mt-10">
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noopener noreferrer"
              id="view-all-github"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/10 text-dark-300 hover:text-white hover:border-white/20 hover:bg-white/5 transition-colors duration-200 text-sm font-medium"
            >
              <Github className="w-4 h-4" />
              GitHub Profile
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Projects
