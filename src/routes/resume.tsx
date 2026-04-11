import { marked } from 'marked'
import { createFileRoute, Link } from '@tanstack/react-router'
import { allJobs, allEducations } from 'content-collections'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from '@/components/ui/hover-card'
import { Download, MapPin } from 'lucide-react'

export const Route = createFileRoute('/resume')({
  component: Resume,
})

function Resume() {
  return (
    <div className="min-h-screen">
      {/* Page header */}
      <section className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 py-16 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Resume</h1>
            <p className="text-gray-600 flex items-center gap-1.5">
              <MapPin size={14} className="text-gray-400" />
              San Francisco, CA — open to remote
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-700 transition-colors"
          >
            <Download size={14} />
            Request CV
          </Link>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 py-12 space-y-12">
        {/* Career Summary */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">About</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row items-start gap-8">
              <img
                src="/headshot-on-white.jpg"
                alt="Alex Morgan"
                className="w-36 h-44 rounded-2xl object-cover shrink-0"
              />
              <div className="space-y-4">
                <p className="leading-relaxed text-gray-700">
                  Full-stack developer with 6+ years of experience turning
                  product ideas into production-grade web applications. Equally
                  comfortable in a React component tree and a PostgreSQL query
                  planner.
                </p>
                <p className="leading-relaxed text-gray-700">
                  Previously at Brightwave Technologies (enterprise SaaS) and
                  Nexus Digital Agency (20+ client projects). Available for
                  freelance contracts and long-term consulting engagements.
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'AWS', 'Next.js', 'GraphQL', 'Tailwind CSS'].map(
                    (skill) => (
                      <Badge key={skill} variant="outline">
                        {skill}
                      </Badge>
                    ),
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Separator />

        {/* Work Experience */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-900">Work Experience</h2>
          <div className="space-y-6">
            {allJobs.map((job) => (
              <Card key={job.jobTitle}>
                <CardHeader>
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2">
                    <div className="space-y-1">
                      <CardTitle className="text-xl">{job.jobTitle}</CardTitle>
                      <p className="text-gray-600 font-medium">
                        {job.company} — {job.location}
                      </p>
                    </div>
                    <Badge variant="secondary" className="text-sm self-start whitespace-nowrap">
                      {job.startDate} – {job.endDate || 'Present'}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-5">
                  <p className="leading-relaxed text-gray-700">{job.summary}</p>
                  <div className="flex flex-wrap gap-2">
                    {job.tags.map((tag) => (
                      <HoverCard key={tag}>
                        <HoverCardTrigger>
                          <Badge variant="outline" className="cursor-pointer">
                            {tag}
                          </Badge>
                        </HoverCardTrigger>
                        <HoverCardContent className="w-64">
                          <p className="text-sm">
                            Professional experience with {tag}
                          </p>
                        </HoverCardContent>
                      </HoverCard>
                    ))}
                  </div>
                  {job.content && (
                    <div
                      className="prose prose-sm max-w-none text-gray-700"
                      dangerouslySetInnerHTML={{ __html: marked(job.content) }}
                    />
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <Separator />

        {/* Education */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-900">Education</h2>
          <div className="space-y-6">
            {allEducations.map((education) => (
              <Card key={education.school}>
                <CardHeader>
                  <CardTitle className="text-xl">{education.school}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="font-medium text-gray-700">{education.summary}</p>
                  {education.content && (
                    <div
                      className="prose prose-sm max-w-none text-gray-600"
                      dangerouslySetInnerHTML={{
                        __html: marked(education.content),
                      }}
                    />
                  )}
                  {education.tags && (
                    <div className="flex flex-wrap gap-2">
                      {education.tags.map((tag) => (
                        <Badge key={tag} variant="outline">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
