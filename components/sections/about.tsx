"use client"

import { useInView } from "@/hooks/use-in-view"

export default function About() {
  const { ref, inView } = useInView()

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
          About <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Me</span>
        </h2>

        <div
          className={`grid md:grid-cols-2 gap-12 transition-all duration-1000 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="space-y-6">
            <p className="text-lg leading-relaxed text-muted-foreground">
              I'm a dedicated Full-Stack Developer with a Bachelor's degree in Computer Science and Engineering from
              East West University. With hands-on experience in building web applications and enterprise ERP solutions,
              I have a strong foundation in full-stack development.
            </p>
            <p className="text-lg leading-relaxed text-muted-foreground">
              My core expertise spans <strong className="text-blue-400">Spring Boot backend development</strong>, modern{" "}
              <strong className="text-blue-400">Angular frontends</strong>, and MySQL databases. I specialize in
              building scalable enterprise applications with secure authentication, complex workflows, and integrated
              payment systems.
            </p>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Currently working as a Junior Programmer at ITA Holidays LTD, I develop full-stack features for travel
              management systems. I'm passionate about writing clean, maintainable code, following best practices, and
              delivering high-quality solutions that solve real business problems.
            </p>
          </div>

          <div className="space-y-4">
            <div className="p-6 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-xl border border-blue-500/30 backdrop-blur hover:border-blue-500/50 transition-all duration-300">
              <h3 className="text-xl font-semibold mb-3 text-blue-400">Backend Expertise</h3>
              <p className="text-muted-foreground">
                Proficient in Spring Boot, Spring Security, JPA, and RESTful APIs. Expert in building scalable backends
                with complex business logic and data management.
              </p>
            </div>
            <div className="p-6 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-xl border border-blue-500/30 backdrop-blur hover:border-blue-500/50 transition-all duration-300">
              <h3 className="text-xl font-semibold mb-3 text-blue-400">Frontend Development</h3>
              <p className="text-muted-foreground">
                Modern Angular development with responsive UI/UX, AJAX integration, and Thymeleaf templating. Experience
                with both SPA and traditional MVC architectures.
              </p>
            </div>
            <div className="p-6 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-xl border border-blue-500/30 backdrop-blur hover:border-blue-500/50 transition-all duration-300">
              <h3 className="text-xl font-semibold mb-3 text-blue-400">Enterprise Solutions</h3>
              <p className="text-muted-foreground">
                Experience with ERP systems, payment integration (SSLCommerz), role-based access control, and cloud
                deployment on Linux servers.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
