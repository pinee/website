import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface Experience {
  company: string
  position: string
  location: string
  date: string
  description: string[]
}

const experiences: Experience[] = [
  {
    company: "Stripe (Bridge)",
    position: "Product Support",
    location: "New York City, USA",
    date: "August 2025 – Present",
    description: [
      "Built a 0→1 LLM-powered analytics product classifying 1,500 weekly issues to identify customer friction themes for 5+ product teams; designed human-in-the-loop evaluations and iterated on failure cases to achieve ~90% accuracy.",
      "Identified and prioritized customer pain points through calls, support volume, and CSAT; wrote PRDs and partnered with Engineering and Design to ship payment traceability and rejection visibility features, reducing contact rate by 20%.",
      "Led 100+ high-priority developer escalations as the customer-facing owner, diagnosing API, webhook, and onboarding issues and coordinating Engineering, Product, and Operations through resolution.",
      "Defined product-health metrics across ticket resolution, escalations, and on-call volume; analyzed routing failures and implemented changes that reduced unnecessary on-call requests by 50%.",
    ],
  },
  {
    company: "American Express",
    position: "MBA Summer Intern – Finance & Analytics",
    location: "New York City, USA",
    date: "June 2024 – August 2024",
    description: [
      "Partnered with Marketing and Finance to diagnose budget forecasting inefficiencies; built a Random Forest model to identify spend-variance drivers, improving forecast accuracy by 20% and projecting a 10% cost reduction.",
      "Translated model outputs into insights on Platinum Card acquisition and qualification drivers; presented recommendations to senior leadership that informed allocation of a $3B+ annual marketing budget.",
    ],
  },
  {
    company: "Goldman Sachs (Apple Card)",
    position: "Product Manager – Risk Platform",
    location: "Bangalore, India",
    date: "November 2020 – March 2023",
    description: [
      "Led 0→1 development of an internal product to evaluate credit card transactions; secured leadership approval and a $1M pilot budget after projecting $100M+ in savings within three years.",
      "Led migration of risk rules to an internal platform, testing 30+ edge scenarios and partnering with Engineering and DevOps to launch an MVP in six months with 99.9% uptime.",
      "Owned Apple Card transaction fraud strategy, identifying 50+ variables and deploying targeted controls that delivered $70M in annual savings while holding decline rates flat at 35 bps.",
      "Redesigned the dispute investigation workflow around customer and agent pain points; automated case closure for false declines, reducing dispute volume by 50% and saving 15+ agent hours per week.",
    ],
  },
  {
    company: "Flipkart",
    position: "Data Scientist – Inventory and Demand Forecasting",
    location: "Bangalore, India",
    date: "June 2019 – October 2020",
    description: [
      "Developed a sales forecasting model for the Travel category ($30M annual revenue) using regression algorithms; paired forecasts with an inventory planning dashboard, improving budget-versus-actual sales accuracy by 50%.",
      "Built a portable Python codebase twice as fast as the existing system to restore reporting under a 12-hour deadline during the annual flagship sale, improving management visibility into $1B+ in revenue.",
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
                {exp.company} | {exp.location} | {exp.date}
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-4">
              <h3 className="mb-2 font-semibold">Selected impact</h3>
              <ul className="mb-2 flex list-disc flex-col gap-2 pl-5 leading-relaxed">
                {exp.description.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
