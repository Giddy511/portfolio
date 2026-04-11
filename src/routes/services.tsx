import { createFileRoute, Link } from '@tanstack/react-router'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowRight, Globe, LayoutDashboard, Rocket, ShoppingCart, Wrench, Zap } from 'lucide-react'

export const Route = createFileRoute('/services')({
  component: Services,
})

const services = [
  {
    icon: Globe,
    title: 'Custom Web Applications',
    description:
      'End-to-end development of web apps tailored to your business. From interactive dashboards to customer-facing portals, built to scale and easy to maintain.',
    deliverables: ['React / Next.js frontend', 'Node.js / serverless backend', 'Database design & integration', 'Authentication & authorization'],
    badge: 'Most popular',
  },
  {
    icon: ShoppingCart,
    title: 'E-Commerce Development',
    description:
      'High-converting storefronts with fast load times, seamless checkout, and real-time inventory. Headless Shopify or fully custom builds.',
    deliverables: ['Headless Shopify or custom store', 'Stripe / PayPal integration', 'Inventory & order management', 'Performance optimization'],
    badge: null,
  },
  {
    icon: LayoutDashboard,
    title: 'Dashboards & Analytics',
    description:
      'Turn raw data into actionable insights with interactive charts, filterable tables, and exportable reports — all in a clean, intuitive UI.',
    deliverables: ['Multi-source data integration', 'Real-time updates', 'Custom chart components', 'Role-based access'],
    badge: null,
  },
  {
    icon: Zap,
    title: 'Performance Audits & Optimization',
    description:
      'Slow site costing you conversions? Get a detailed audit covering Core Web Vitals, bundle size, database queries, and more — then have it fixed.',
    deliverables: ['Core Web Vitals audit', 'Bundle & code splitting', 'Image & asset optimization', 'Caching strategies'],
    badge: null,
  },
  {
    icon: Wrench,
    title: 'Maintenance & Support Retainers',
    description:
      'Keep your existing app healthy with a monthly retainer covering bug fixes, dependency updates, minor features, and priority support.',
    deliverables: ['Monthly bug fixes & updates', 'Security patches', 'Minor feature additions', 'Priority Slack/email support'],
    badge: null,
  },
  {
    icon: Rocket,
    title: 'MVP Development',
    description:
      'Need to validate an idea fast? Get a production-ready MVP in 4–8 weeks — enough to show investors and onboard early customers.',
    deliverables: ['Scoped feature set', '4–8 week delivery', 'Deployed & production-ready', 'Handoff documentation'],
    badge: 'Fast turnaround',
  },
]

const process = [
  { step: '01', title: 'Discovery', description: 'We align on goals, scope, and success criteria before a single line of code is written.' },
  { step: '02', title: 'Design & Planning', description: 'Wireframes, architecture decisions, and a clear project plan so you always know what\'s coming.' },
  { step: '03', title: 'Build & Iterate', description: 'Regular check-ins and demos keep you in the loop. You see real progress every week.' },
  { step: '04', title: 'Launch & Handoff', description: 'Smooth deployment, documentation, and a knowledge transfer so your team can own it going forward.' },
]

function Services() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 py-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">Services</h1>
          <p className="text-lg text-gray-600 max-w-2xl">
            Practical, focused web development — no bloat, no unnecessary overhead. Here's what I can build for you.
          </p>
        </div>
      </section>

      {/* Services grid */}
      <section className="max-w-5xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map(({ icon: Icon, title, description, deliverables, badge }) => (
            <Card key={title} className="flex flex-col relative">
              {badge && (
                <span className="absolute top-4 right-4">
                  <Badge variant="secondary" className="text-xs">{badge}</Badge>
                </span>
              )}
              <CardHeader className="pb-3">
                <div className="w-10 h-10 rounded-xl bg-gray-900 text-white flex items-center justify-center mb-3">
                  <Icon size={18} />
                </div>
                <CardTitle className="text-xl">{title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col gap-4">
                <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
                <ul className="space-y-1.5 mt-auto">
                  {deliverables.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-gray-700">
                      <span className="w-1.5 h-1.5 rounded-full bg-gray-400 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="bg-gray-50 border-y border-gray-200">
        <div className="max-w-5xl mx-auto px-4 py-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-10">How it works</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map(({ step, title, description }) => (
              <div key={step} className="flex flex-col gap-3">
                <span className="text-3xl font-bold text-gray-200">{step}</span>
                <h3 className="font-semibold text-gray-900">{title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-5xl mx-auto px-4 py-16 text-center space-y-5">
        <h2 className="text-3xl font-bold text-gray-900">Not sure which service fits?</h2>
        <p className="text-gray-600 max-w-xl mx-auto">
          Send a brief description of your project and the agent will point you in the right direction — no commitment required.
        </p>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 px-8 py-3 bg-gray-900 text-white font-semibold rounded-xl hover:bg-gray-700 transition-colors"
        >
          Start a conversation <ArrowRight size={16} />
        </Link>
      </section>
    </div>
  )
}
