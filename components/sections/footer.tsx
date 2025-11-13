"use client"

import Link from "next/link"
import { Github, Linkedin, Mail, Facebook } from "lucide-react"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-muted/30 border-t border-blue-500/30 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-4">
              DarkCoder
            </h3>
            <p className="text-muted-foreground">Full-Stack Developer | Java | React | Angular</p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {["About", "Projects", "Skills", "Contact"].map((item) => (
                <li key={item}>
                  <Link
                    href={`#${item.toLowerCase()}`}
                    className="text-muted-foreground hover:text-blue-400 transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Follow Me</h4>
            <div className="flex gap-4">
              {[
                { icon: Github, href: "https://github.com/armanuralbyice", label: "GitHub" },
                { icon: Linkedin, href: "https://www.linkedin.com/in/armanurhossainalby/", label: "LinkedIn" },
                { icon: Facebook, href: "https://www.facebook.com/armanurhossainalby160424/", label: "Facebook" },
                { icon: Mail, href: "mailto:armanurhossainalbyice0@gmail.com", label: "Email" },
              ].map(({ icon: Icon, href, label }) => (
                <Link
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-muted rounded-full hover:bg-blue-500/20 hover:text-blue-400 transition-all duration-300 transform hover:scale-110"
                  aria-label={label}
                >
                  <Icon size={18} />
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-blue-500/30 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-muted-foreground text-sm">
            &copy; {currentYear} MD. Armanur Hossain Alby. All rights reserved.
          </p>
          {/*<p className="text-muted-foreground text-sm">*/}
          {/*  Crafted with <span className="text-blue-400">❤️</span> using Next.js*/}
          {/*</p>*/}
        </div>
      </div>
    </footer>
  )
}
