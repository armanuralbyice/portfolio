"use client"

import { useInView } from "@/hooks/use-in-view"

const educationData = [
  {
    degree: "Bachelor of Science in Computer Science and Engineering",
    institution: "East West University",
    period: "01/2020 - 09/2024",
    location: "Dhaka, Bangladesh",
    gpa: "2.99/4.00",
  },
  {
    degree: "Higher Secondary School Certificate (H.S.C)",
    institution: "Adamjee Cantonment College",
    period: "07/2016 - 04/2018",
    location: "Dhaka, Bangladesh",
    gpa: "5.00/5.00",
  },
  {
    degree: "Secondary School Certificate (S.S.C)",
    institution: "Bogra Cantonment Board High School",
    period: "",
    location: "Dhaka, Bangladesh",
    gpa: "5.00/5.00",
  },
]

export default function Education() {
  const { ref, inView } = useInView()

  return (
    <section id="education" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
          Education &{" "}
          <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Qualifications
          </span>
        </h2>

        <div className="space-y-6">
          {educationData.map((edu, idx) => (
            <div
              key={edu.institution}
              className={`p-8 rounded-xl border border-cyan-500/30 backdrop-blur bg-gradient-to-br from-cyan-500/10 to-blue-500/10 hover:border-cyan-500/50 transition-all duration-1000 transform ${
                inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
              }`}
              style={{ transitionDelay: `${idx * 150}ms` }}
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="flex-1">
                  <h3 className="text-2xl font-semibold text-cyan-300 mb-2">{edu.degree}</h3>
                  <p className="text-lg text-blue-400 font-medium">{edu.institution}</p>
                  <p className="text-muted-foreground mt-1">{edu.location}</p>
                </div>
                <div className="text-right">
                  {edu.period && <p className="text-muted-foreground">{edu.period}</p>}
                  <div className="mt-2 px-4 py-2 bg-cyan-500/20 rounded-lg inline-block">
                    <p className="font-semibold text-cyan-300">GPA: {edu.gpa}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
