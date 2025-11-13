"use client"

import Link from "next/link"
import { ExternalLink } from "lucide-react"

interface ProjectCardProps {
  title: string
  description: string
  technologies: string[]
  highlights: string[]
  url?: string
  featured?: boolean
  delay?: number
  inView?: boolean
  expertise?: string
  modules?: string[] // Add modules property for ERP systems
}

export default function ProjectCard({
  title,
  description,
  technologies,
  highlights,
  url,
  featured,
  delay = 0,
  inView = false,
  expertise,
  modules, // Include modules in destructuring
}: ProjectCardProps) {
  return (
    <div
      className={`group p-6 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-xl border border-blue-500/30 backdrop-blur hover:border-blue-500/60 transition-all duration-500 transform hover:scale-105 hover:shadow-xl hover:shadow-blue-500/20 ${
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-xl font-bold text-white group-hover:text-blue-300 transition-colors">{title}</h3>
          {expertise && <p className="text-xs text-blue-400 font-semibold mt-1">{expertise}</p>}
        </div>
        {featured && (
          <span className="ml-2 px-3 py-1 bg-blue-500/40 text-blue-300 text-xs font-semibold rounded-full whitespace-nowrap">
            Featured
          </span>
        )}
      </div>

      <p className="text-muted-foreground mb-4 leading-relaxed">{description}</p>

      {modules && modules.length > 0 && (
        <div className="mb-4 pb-4 border-b border-blue-500/20">
          <h4 className="text-sm font-semibold text-cyan-400 mb-2">ERP Modules:</h4>
          <div className="flex flex-wrap gap-2">
            {modules.map((module) => (
              <span
                key={module}
                className="px-2.5 py-1 bg-cyan-500/15 text-cyan-300 text-xs rounded-md font-medium border border-cyan-500/30"
              >
                {module}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="mb-4">
        <h4 className="text-sm font-semibold text-blue-400 mb-2">Key Highlights:</h4>
        <ul className="text-sm text-muted-foreground space-y-1">
          {highlights.map((highlight) => (
            <li key={highlight} className="flex gap-2">
              <span className="text-blue-400 mt-1">•</span>
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mb-6">
        <div className="flex flex-wrap gap-2">
          {technologies.map((tech) => (
            <span key={tech} className="px-3 py-1 bg-blue-500/20 text-blue-300 text-xs rounded-full font-medium">
              {tech}
            </span>
          ))}
        </div>
      </div>

      {url && (
        <Link
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/20 text-blue-400 rounded-lg hover:bg-blue-500/30 transition-colors text-sm font-semibold"
        >
          View Project <ExternalLink size={16} />
        </Link>
      )}
    </div>
  )
}
