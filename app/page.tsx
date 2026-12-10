import Image from "next/image"

export default function Home() {
  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-4xl font-bold mb-4">Welcome to Prutha Kale's Personal Website</h1>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">About Me</h2>
        <div className="float-left mr-6 mb-4">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/prutha_headshot-Nxl6eq2vhDH1ixkNRaLj4UfZZ7blLT.jpeg"
            alt="Prutha Kale"
            width={300}
            height={300}
            className="rounded-lg shadow-lg"
            priority
          />
        </div>
        <div className="space-y-4">
          <p>
            Hello! I'm Prutha Kale, a curious problem-solver and builder passionate about using technology to solve
            complex, real-world problems.
          </p>
          <p>
            My career has taken me across aerospace engineering, data science, product management, and business
            operations. What ties these experiences together is my love for navigating ambiguity, learning quickly, and
            turning complex problems into meaningful solutions.
          </p>
          <p>
            I'm currently at Bridge, a Stripe company, where I work at the intersection of AI, product, and customer
            experience. Previously, at Goldman Sachs, I built financial technology products and leveraged machine
            learning to solve large-scale fraud and risk challenges.
          </p>
          <p>
            I hold an MBA from The Wharton School, University of Pennsylvania, with majors in Entrepreneurship and
            Finance, and a dual degree in Aerospace Engineering from IIT Kharagpur, where I graduated second in my
            department.
          </p>
          <p>
            Beyond work, I'm an aspiring writer, a runner, an avid reader, and someone who enjoys exploring new places
            and picking up new skills.
          </p>
          <p>
            I'm particularly excited about the possibilities of applied AI, building products from the ground up, and
            working with curious, ambitious people who enjoy solving hard problems.
          </p>

          <h3 className="text-xl font-semibold pt-2">Technical Skills</h3>
          <p>Python, PySpark, Git, SQL, NoSQL, JIRA, Figma, Excel, Snowflake, Airflow, Tableau, Docker, Splunk, AWS</p>

          <h3 className="text-xl font-semibold pt-2">Relevant Courses</h3>
          <ul className="list-disc pl-5">
            <li>Graph Theory</li>
            <li>Econometric Analysis</li>
            <li>Probability and Statistics</li>
            <li>Programming and Data Structures</li>
            <li>Object Oriented Programming</li>
            <li>Machine Learning by Andrew Ng</li>
          </ul>
        </div>
      </section>
      <div className="clear-both"></div>

      <p>
        Feel free to explore my work experiences, check out my projects, dive into my research, or read my blog posts
        about product management and AI/ML.
      </p>
    </div>
  )
}

