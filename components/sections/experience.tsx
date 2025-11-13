"use client"

import { useInView } from "@/hooks/use-in-view"

const experienceData = [
  {
    role: "Junior Programmer",
    company: "ITA Holidays LTD.",
    period: "08/2024 - Present",
    location: "Dhaka, Bangladesh",
    description: "Full-stack development with Java, Spring Boot, Angular, and MySQL",
    highlights: [
      "Involved in building travel agency solutions",
      "Developing scalable web applications",
      "Working with modern tech stack",
    ],
  },
]

export default function Experience() {
  const { ref, inView } = useInView()

  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
          Professional{" "}
          <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Experience</span>
        </h2>

        <div className="space-y-8">
          {experienceData.map((exp, idx) => (
            <div
              key={exp.company}
              className={`p-8 rounded-xl border border-blue-500/30 backdrop-blur bg-gradient-to-br from-blue-500/10 to-cyan-500/10 hover:border-blue-500/50 transition-all duration-1000 transform ${
                inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
              }`}
              style={{ transitionDelay: `${idx * 150}ms` }}
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-semibold text-blue-300">{exp.role}</h3>
                  <p className="text-lg text-cyan-400 font-medium">{exp.company}</p>
                </div>
                <div className="mt-2 md:mt-0 text-right">
                  <p className="text-muted-foreground">{exp.period}</p>
                  <p className="text-sm text-muted-foreground">{exp.location}</p>
                </div>
              </div>

              <p className="text-muted-foreground mb-4">{exp.description}</p>

              <ul className="space-y-2">
                {exp.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-3 text-muted-foreground">
                    <span className="text-cyan-400 font-bold mt-1">→</span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
