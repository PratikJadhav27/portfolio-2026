import type { Metadata } from 'next'
import { siteConfig } from '@/lib/site'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: `${siteConfig.name} — ${siteConfig.roleTitle}`,
  description:
    'Portfolio of Pratik Jadhav — AI/ML Engineer, Backend Engineer, and Software Developer building intelligent systems, scalable backends, and production software across LLMs, RAG, computer vision, APIs, databases, and MLOps.',
  keywords: [
    'Pratik Jadhav',
    'AI/ML Engineer',
    'Backend Engineer',
    'Software Developer',
    'LLMs',
    'RAG',
    'Computer Vision',
    'FastAPI',
    'MLOps',
    'Full Stack',
    'Pune',
  ],
  authors: [{ name: siteConfig.name }],
  alternates: {
    canonical: siteConfig.url,
  },
  icons: {
    icon: '/logo.jpg',
    apple: '/logo.jpg',
  },
  openGraph: {
    title: `${siteConfig.name} — ${siteConfig.roleTitle}`,
    description:
      'Building intelligent systems, scalable backends, and production software across LLMs, RAG, computer vision, APIs, databases, data pipelines, and ML infrastructure.',
    type: 'website',
    url: siteConfig.url,
    images: [{ url: '/logo.jpg', width: 1024, height: 1024, alt: siteConfig.name }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name} — ${siteConfig.roleTitle}`,
    description:
      'AI/ML Engineer, Backend Engineer, and Software Developer building production AI systems, APIs, and full-stack applications.',
    images: ['/logo.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
