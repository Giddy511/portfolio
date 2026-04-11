import { createFileRoute, Link } from '@tanstack/react-router'
import { allProjects } from 'content-collections'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowRight, Code2, ExternalLink, Layers, Zap } from 'lucide-react'

export const Route = createFileRoute('/')({
  component: Home,
})

const highlights = [
  {
    icon: Code2,
    title: 'Clean Code',
    body: 'Readable, maintainable, well-tested code that your future team will thank you for.',
  },
  {
    icon: Zap,
    title: 'Fast Delivery',
    body: 'Structured process that ships working software quickly without cutting corners.',
  },
  {
    icon: Layers,
    title: 'Full Stack',
    body: 'End-to-end ownership — from pixel-perfect UI to scalable APIs and cloud infrastructure.',
  },
]

function Home() {
  const featuredProjects = allProjects.slice(0, 3)

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="max-w-5xl mx-auto px-4 py-24 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 space-y-6">
            <Badge
              variant="secondary"
              className="bg-white/10 text-white border-white/20 hover:bg-white/20"
            >
              Available for new projects
            </Badge>
            <h1 className="text-5xl font-bold leading-tight">
              Hi, I'm Gideon Shaibu
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Full-stack developer with 3+ years building fast, accessible, and
              revenue-generating web applications for startups and growing
              businesses.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-gray-900 font-semibold rounded-xl hover:bg-gray-100 transition-colors"
              >
                Work with me <ArrowRight size={16} />
              </Link>
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 px-6 py-3 border border-white/30 text-white font-medium rounded-xl hover:bg-white/10 transition-colors"
              >
                View projects
              </Link>
            </div>
          </div>
          <div className="shrink-0">
            <img
              src="/headshot-on-white.jpg"
              alt="Alex Morgan"
              className="w-52 h-60 rounded-3xl object-cover shadow-2xl border-4 border-white/10"
            />
          </div>
        </div>
      </section>

      {/* Why work with me */}
      <section className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 py-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-10 text-center">
            Why clients choose me
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {highlights.map(({ icon: Icon, title, body }) => (
              <div key={title} className="flex flex-col items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-gray-900 text-white flex items-center justify-center">
                  <Icon size={18} />
                </div>
                <h3 className="font-semibold text-gray-900">{title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured projects */}
      <section className="max-w-5xl mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Featured Work</h2>
            <p className="text-gray-500 mt-1">A sample of recent client projects</p>
          </div>
          <Link
            to="/projects"
            className="hidden sm:inline-flex items-center gap-1 text-sm text-gray-600 hover:text-gray-900 font-medium"
          >
            All projects <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredProjects.map((project) => (
            <Card
              key={project._meta.path}
              className="flex flex-col hover:shadow-md transition-shadow"
            >
              <CardHeader>
                <CardTitle className="text-lg">{project.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col gap-4">
                <p className="text-gray-600 text-sm flex-1">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.slice(0, 3).map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-blue-600 hover:text-blue-800"
                  >
                    <ExternalLink size={12} /> View live
                  </a>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-6 sm:hidden">
          <Link
            to="/projects"
            className="inline-flex items-center gap-1 text-sm text-gray-600 hover:text-gray-900 font-medium"
          >
            See all projects <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gray-900 text-white">
        <div className="max-w-5xl mx-auto px-4 py-16 text-center space-y-6">
          <h2 className="text-3xl font-bold">Ready to build something great?</h2>
          <p className="text-gray-300 max-w-xl mx-auto">
            Whether you need a new product from scratch, a performance overhaul,
            or an extra pair of hands on an existing codebase — let's talk.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-3 bg-white text-gray-900 font-semibold rounded-xl hover:bg-gray-100 transition-colors"
          >
            Get in touch <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  )
}
