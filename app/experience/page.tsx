import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface Experience {
  company: string
  team: string
  position: string
  location: string
  date: string
  overview: string
  description: string[]
  learnings: { title: string; detail: string }[]
}

const experiences: Experience[] = [
  {
    company: "Stripe (Bridge)",
    team: "Developer Experience & Product Operations",
    position: "Product Manager - Support and Customer Experience",
    location: "New York City, USA",
    date: "August 2025 – Present",
    overview:
      "Stripe builds financial infrastructure for the internet, and Bridge, its stablecoin infrastructure platform, enables businesses to move, store, and exchange money globally through APIs. My team focuses on improving the developer experience by building AI-powered solutions, scaling customer support operations, and translating customer pain points into product improvements.",
    description: [
      "Built a 0→1 LLM-powered analytics product classifying 1,500 weekly issues to identify customer friction themes for 5+ product teams; designed human-in-the-loop evaluations and iterated on failure cases to achieve ~90% accuracy.",
      "Identified and prioritized customer pain points through calls, support volume, and CSAT; wrote PRDs and partnered with Engineering and Design to ship payment traceability and rejection visibility features, reducing contact rate by 20%.",
      "Led 100+ high-priority developer escalations as the customer-facing owner, diagnosing API, webhook, and onboarding issues and coordinating Engineering, Product, and Operations through resolution.",
      "Defined product-health metrics across ticket resolution, escalations, and on-call volume; analyzed routing failures and implemented changes that reduced unnecessary on-call requests by 50%.",
    ],
    learnings: [
      {
        title: "Navigating complexity",
        detail: "Learned to influence without authority, align stakeholders with competing priorities, and drive outcomes in ambiguous, fast-paced environments.",
      },
      {
        title: "Building from zero to one",
        detail: "As an early team hire, learned to build products, establish processes, and create scalable operating structures from the ground up.",
      },
    ],
  },
  {
    company: "American Express",
    team: "Strategy & Analytics",
    position: "MBA Summer Intern – Finance & Analytics",
    location: "New York City, USA",
    date: "June 2024 – August 2024",
    overview:
      "American Express is a global financial services company offering payment solutions, credit cards, and premium lifestyle benefits to consumers and businesses. My team focused on marketing investment strategy for the U.S. Platinum Card portfolio, leveraging predictive analytics and financial modeling to optimize multibillion-dollar marketing investments.",
    description: [
      "Partnered with Marketing and Finance to diagnose budget forecasting inefficiencies; built a Random Forest model to identify spend-variance drivers, improving forecast accuracy by 20% and projecting a 10% cost reduction.",
      "Translated model outputs into insights on Platinum Card acquisition and qualification drivers; presented recommendations to senior leadership that informed allocation of a $3B+ annual marketing budget.",
    ],
    learnings: [
      {
        title: "Executive presence and storytelling",
        detail: "Learned to distill complex analyses into compelling narratives, communicate recommendations confidently, and influence senior leadership.",
      },
      {
        title: "Commercial thinking",
        detail: "Developed a deeper understanding of connecting analytical insights with broader business strategy and investment decisions.",
      },
    ],
  },
  {
    company: "Goldman Sachs",
    team: "Consumer Banking – Risk Platform",
    position: "Product Manager – Risk Platform",
    location: "Bangalore, India",
    date: "November 2020 – March 2023",
    overview:
      "Goldman Sachs is a leading global financial institution offering investment banking, asset management, and financial services. As part of its consumer banking division, my team built real-time transaction decisioning platforms and machine learning solutions for fraud prevention, balancing financial risk with customer experience across the Apple Card and GM Card portfolios.",
    description: [
      "Led 0→1 development of an internal product to evaluate credit card transactions; secured leadership approval and a $1M pilot budget after projecting $100M+ in savings within three years.",
      "Led migration of risk rules to an internal platform, testing 30+ edge scenarios and partnering with Engineering and DevOps to launch an MVP in six months with 99.9% uptime.",
      "Owned Apple Card transaction fraud strategy, identifying 50+ variables and deploying targeted controls that delivered $70M in annual savings while holding decline rates flat at 35 bps.",
      "Redesigned the dispute investigation workflow around customer and agent pain points; automated case closure for false declines, reducing dispute volume by 50% and saving 15+ agent hours per week.",
    ],
    learnings: [
      {
        title: "Platform thinking",
        detail: "Learned to build scalable, reusable products that address immediate business needs while anticipating future use cases.",
      },
      {
        title: "Strategic prioritization",
        detail: "Developed the ability to balance customer experience, business impact, technical complexity, and risk when making product decisions.",
      },
    ],
  },
  {
    company: "Flipkart",
    team: "Data Science & Demand Forecasting",
    position: "Data Scientist – Inventory and Demand Forecasting",
    location: "Bangalore, India",
    date: "June 2019 – October 2020",
    overview:
      "Flipkart is one of India's largest e-commerce platforms, connecting millions of consumers and sellers across diverse product categories. My team developed machine learning and demand forecasting solutions for the Lifestyle and Travel businesses, enabling data-driven decisions around business planning, inventory management, and revenue forecasting.",
    description: [
      "Developed a sales forecasting model for the Travel category ($30M annual revenue) using regression algorithms; paired forecasts with an inventory planning dashboard, improving budget-versus-actual sales accuracy by 50%.",
      "Built a portable Python codebase twice as fast as the existing system to restore reporting under a 12-hour deadline during the annual flagship sale, improving management visibility into $1B+ in revenue.",
    ],
    learnings: [
      {
        title: "Data-driven problem-solving",
        detail: "Learned to break down ambiguous business problems into testable hypotheses and use data to challenge assumptions.",
      },
      {
        title: "Technical depth",
        detail: "Built a strong foundation in machine learning, statistical modeling, and Python programming, with an emphasis on translating models into tangible business outcomes.",
      },
    ],
  },
]

export default function ExperiencePage() {
  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="mb-2 text-3xl font-bold">Work Experience</h1>
      <p className="mb-8 text-muted-foreground">Product, data science, and business operations across fintech and e-commerce.</p>
      <div className="flex flex-col gap-6">
        {experiences.map((exp) => (
          <Card key={`${exp.company}-${exp.date}`} className="overflow-hidden">
            <CardHeader className="bg-gray-100">
              <CardTitle>{exp.position}</CardTitle>
              <CardDescription>
                {exp.company} | {exp.team}
                <span className="block">{exp.location} | {exp.date}</span>
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-4">
              <p className="mb-4 leading-relaxed">{exp.overview}</p>
              <h3 className="mb-2 font-semibold">Accomplishments</h3>
              <ul className="mb-4 flex list-disc flex-col gap-2 pl-5 leading-relaxed">
                {exp.description.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <h3 className="mb-2 font-semibold">Learnings</h3>
              <ul className="flex list-disc flex-col gap-2 pl-5 leading-relaxed">
                {exp.learnings.map((learning) => (
                  <li key={learning.title}>
                    <strong>{learning.title}:</strong> {learning.detail}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
