"use client"

import { useInView } from "@/hooks/use-in-view"
import ProjectCard from "@/components/project-card"

const projects = [
  {
    title: "ITA Enterprise Resource Planning",
    description:
      "A comprehensive ERP system for travel agency management with advanced business intelligence, role-based workflows, and multi-tier approval processes. Built with expert-level Spring Boot backend and modern Angular frontend for enterprise-grade reliability and scalability.",
    technologies: ["Spring Boot", "Angular 10", "MySQL", "Spring Security", "Git", "Linux"],
    modules: [
      "Accounting",
      "Employee Management",
      "Salary Management",
      "Leave Applications",
      "Attendance",
      "Sales",
      "Agent Module",
      "Commission Module",
      "Role Management",
      "Discount Module",
    ],
    highlights: [
      "Multi-level approval workflows with role-based access control",
      "Comprehensive accounting and salary management system",
      "Advanced agent and commission tracking",
      "Employee attendance and leave management",
      "Dynamic discount and sales modules",
      "Expert Spring Boot & Angular architecture",
    ],
    featured: true,
    expertise: "Spring Boot & Angular",
  },
  {
    title: "Heart's Book",
    description:
      "E-commerce platform for book sales featuring AJAX integration, Angular frontend, Thymeleaf templating, and Spring Boot backend with secure SSLCommerz payment processing.",
    url: "https://app-heartsbooks.com/",
    technologies: ["Spring Boot", "Angular", "Thymeleaf", "AJAX", "MySQL", "SSLCommerz", "Linux"],
    highlights: [
      "AJAX-powered dynamic frontend",
      "Angular integrated user interface",
      "Secure SSLCommerz payment integration",
      "Spring Security role-based access",
      "Thymeleaf server-side rendering",
    ],
    featured: true,
    expertise: "Spring Boot & Angular",
  },
  {
    title: "1Mission - Charity Project",
    description:
      "A powerful Angular and Spring Boot powered management system for charity operations. Full-stack platform with role-based access, advanced workflows, and comprehensive business modules.",
    url: "https://1mission.info/",
    technologies: ["Spring Boot", "Angular", "MySQL", "Spring Security", "Linux"],
    highlights: [
      "Scalable Spring Boot backend architecture",
      "Modern Angular frontend with responsive design",
      "Spring Security role-based access control",
      "Charity management modules and workflows",
    ],
    featured: true,
    expertise: "Spring Boot & Angular",
  },
  {
    title: "Voice Of Boycott",
    description:
      "News portal platform with dynamic content management powered by Spring Boot backend and jQuery AJAX frontend. Community-driven activism and news aggregation system.",
    url: "https://voiceofboycott.org/",
    technologies: ["Spring Boot", "jQuery", "AJAX", "MySQL", "Linux"],
    highlights: [
      "RESTful API with Spring Boot",
      "AJAX dynamic content loading",
      "News portal with article management",
      "Spring Security implementation",
      "Cloud deployment",
    ],
    featured: true,
    expertise: "Spring Boot",
  },
  {
    title: "Advising Portal",
    description:
      "University management system for handling student and faculty information with course selection and grade submission capabilities.",
    url: "https://github.com/armanuralbyice/cp",
    technologies: ["Node.js", "Express.js", "React.js", "MongoDB"],
    highlights: ["Student-faculty management", "Course selection system", "Grade management"],
    featured: true,
  },
]

export default function Projects() {
  const { ref, inView } = useInView()

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
          Featured{" "}
          <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Projects</span>
        </h2>

        <div
          className={`grid md:grid-cols-2 gap-8 transition-all duration-1000 ${inView ? "opacity-100" : "opacity-0"}`}
        >
          {projects.map((project, index) => (
            <ProjectCard key={project.title} {...project} delay={index * 100} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  )
}
