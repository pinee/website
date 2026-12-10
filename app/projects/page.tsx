import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cms } from "@/lib/cms"

interface Challenge {
  problem: string
  solution: string
}

interface ProjectData {
  title: string
  projectType: "professional" | "personal"
  status: "draft" | "published"
  order: number
  description: string
  technologies: string[]
  context?: string
  problems: string[]
  actions: string[]
  challenges: Challenge[]
  highlights: string[]
  linkUrl?: string
  linkLabel?: string
}

interface ProjectEntry {
  data: ProjectData
  slug: string
}

function DetailList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="mt-4">
      <h4 className="mb-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground">{title}</h4>
      <ul className="flex list-disc flex-col gap-1.5 pl-5 leading-relaxed">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  )
}

function ProjectCard({ project }: { project: ProjectEntry }) {
  const { data } = project
  const hasDetails = Boolean(
    data.context ||
      data.problems.length ||
      data.actions.length ||
      data.challenges.length ||
      data.highlights.length ||
      data.linkUrl,
  )

  return (
    <Card className={hasDetails ? "md:col-span-2" : undefined}>
      <CardHeader>
        <CardTitle>{data.title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="mb-2 leading-relaxed">{data.description}</p>

        {data.context && (
          <div className="mt-4">
            <h4 className="mb-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground">Context</h4>
            <p className="leading-relaxed">{data.context}</p>
          </div>
        )}

        {data.highlights.length > 0 && <DetailList title="Project highlights" items={data.highlights} />}
        {data.problems.length > 0 && <DetailList title="Problems" items={data.problems} />}
        {data.actions.length > 0 && <DetailList title="Actions" items={data.actions} />}

        {data.challenges.length > 0 && (
          <div className="mt-4">
            <h4 className="mb-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground">Challenges</h4>
            <ul className="flex flex-col gap-3">
              {data.challenges.map((challenge, index) => (
                <li key={`${project.slug}-challenge-${index}`} className="leading-relaxed">
                  <span className="font-medium">Challenge:</span> {challenge.problem}
                  <br />
                  <span className="font-medium">Solution:</span> {challenge.solution}
                </li>
              ))}
            </ul>
          </div>
        )}

        <p className="mt-4">
          <strong>Technologies:</strong> {data.technologies.join(", ")}
        </p>

        {data.linkUrl && (
          <a
            href={data.linkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex font-medium underline underline-offset-4"
          >
            {data.linkLabel || "Read more"}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        )}
      </CardContent>
    </Card>
  )
}

function ProjectGrid({ projects }: { projects: ProjectEntry[] }) {
  if (projects.length === 0) {
    return <p className="text-muted-foreground">No projects to show yet.</p>
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {projects.map((project) => (
        <ProjectCard key={project.slug} project={project} />
      ))}
    </div>
  )
}

export default async function ProjectsPage() {
  const entries = await cms.getEntries("projects")
  const projects = entries
    .filter((project) => project.data.status === "published")
    .sort((a, b) => a.data.order - b.data.order)
  const professionalProjects = projects.filter((project) => project.data.projectType === "professional")
  const personalProjects = projects.filter((project) => project.data.projectType === "personal")

  return (
    <div className="flex flex-col gap-12">
      <section>
        <h1 className="mb-6 text-3xl font-bold">Professional Projects</h1>
        <ProjectGrid projects={professionalProjects} />
      </section>

      <section>
        <h2 className="mb-6 text-3xl font-bold">Personal Projects</h2>
        <ProjectGrid projects={personalProjects} />
        <p className="mt-4 leading-relaxed text-muted-foreground">
          Interested in seeing a demo? Reach out — these apps currently support a limited number of users.
        </p>
      </section>
    </div>
  )
}
