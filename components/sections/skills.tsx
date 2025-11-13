"use client"

import { useInView } from "@/hooks/use-in-view"

const skillCategories = [
  {
    title: "Backend Expertise",
    skills: ["Spring Boot", "Spring Security", "Spring Data JPA", "RESTful APIs", "Microservices", "Java"],
    highlight: true,
  },
  {
    title: "Frontend Expertise",
    skills: ["Angular 10+", "React.js", "TypeScript", "JavaScript", "HTML & CSS", "Responsive Design"],
    highlight: true,
  },
  {
    title: "Databases & ORM",
    skills: ["MySQL", "MongoDB", "JPA", "Hibernate", "Database Design"],
  },
  {
    title: "Tools & DevOps",
    skills: ["Git & GitHub", "Maven", "Postman", "Linux", "Docker", "CI/CD", "AWS", "SSL/TLS"],
  },
  {
    title: "Specializations",
    skills: ["ERP Development", "Payment Integration", "Security Implementation", "Deployment", "Version Control"],
  },
]

export default function Skills() {
  const { ref, inView } = useInView()

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
          Skills &{" "}
          <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Expertise</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, idx) => (
            <div
              key={category.title}
              className={`p-8 rounded-xl border backdrop-blur transition-all duration-1000 transform ${
                category.highlight
                  ? "bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border-blue-500/50 hover:border-blue-400"
                  : "bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border-blue-500/30"
              } ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              <h3 className={`text-2xl font-semibold mb-6 ${category.highlight ? "text-blue-300" : "text-blue-400"}`}>
                {category.highlight && <span className="text-cyan-400">★ </span>}
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-300 ${
                      category.highlight
                        ? "bg-blue-500/30 text-blue-200 hover:bg-blue-500/50"
                        : "bg-blue-500/20 text-blue-300 hover:bg-blue-500/30"
                    }`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
