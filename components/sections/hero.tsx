"use client"

import { useEffect, useRef } from "react"
import Link from "next/link"
import Image from "next/image"
import { Github, Linkedin, Mail, Facebook } from "lucide-react"

export default function Hero() {
    const textRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const text = textRef.current
        if (!text) return

        const letters = text.querySelectorAll("span")
        letters.forEach((letter, index) => {
            letter.style.opacity = "0"
            letter.style.transform = "translateY(20px)"
            letter.animate(
                [
                    { opacity: 0, transform: "translateY(20px)" },
                    { opacity: 1, transform: "translateY(0)" },
                ],
                {
                    duration: 500,
                    delay: index * 30,
                    fill: "forwards",
                },
            )
        })
    }, [])

    const socialLinks = [
        {
            icon: Github,
            href: "https://github.com/armanuralbyice",
            label: "GitHub",
        },
        {
            icon: Linkedin,
            href: "https://www.linkedin.com/in/armanurhossainalby/",
            label: "LinkedIn",
        },
        {
            icon: Facebook,
            href: "https://www.facebook.com/armanurhossainalby160424/",
            label: "Facebook",
        },
        {
            icon: Mail,
            href: "mailto:armanurhossainalbyice0@gmail.com",
            label: "Email",
        },
    ]

    return (
        <section className="min-h-screen pt-32 pb-20 px-4 sm:px-6 lg:px-8 flex items-center">
            <div className="max-w-7xl mx-auto w-full">
                <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
                    {/* Left Content */}
                    <div>
                        <div ref={textRef} className="mb-8">
                            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                                {"MD. ARMANUR".split("").map((letter, i) => (
                                    <span key={`1-${i}`}>{letter}</span>
                                ))}
                                <br />
                                <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-600 bg-clip-text text-transparent">
                  {"HOSSAIN ALBY".split("").map((letter, i) => (
                      <span key={`2-${i}`}>{letter}</span>
                  ))}
                </span>
                            </h1>
                        </div>

                        <p className="text-xl text-muted-foreground mb-2 font-semibold text-blue-400">
                            Full-Stack Developer | Spring Boot & Angular Expert
                        </p>

                        <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                            I build scalable enterprise applications and ERP systems. Specialized in Spring Boot backend development,
                            modern Angular frontends, and MySQL databases. Available for full-time positions and freelance projects.
                        </p>

                        <div className="flex flex-wrap gap-4 mb-12">
                            <Link
                                href="#projects"
                                className="px-8 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-full font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 transform hover:scale-105"
                            >
                                View My Work
                            </Link>
                            <Link
                                href="mailto:armanurhossainalbyice0@gmail.com?subject=Job%20Opportunity%20-%20Full%20Stack%20Developer"
                                className="px-8 py-3 border border-blue-400 text-blue-400 rounded-full font-semibold hover:bg-blue-400/10 transition-all duration-300"
                            >
                                Hire Me
                            </Link>
                        </div>

                        {/* Social Links */}
                        <div className="flex gap-6">
                            {socialLinks.map((link) => {
                                const Icon = link.icon
                                return (
                                    <Link
                                        key={link.label}
                                        href={link.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="p-3 bg-muted rounded-full hover:bg-blue-500/20 hover:text-blue-400 transition-all duration-300 transform hover:scale-110"
                                        aria-label={link.label}
                                    >
                                        <Icon size={20} />
                                    </Link>
                                )
                            })}
                        </div>
                    </div>

                    {/* Right Image */}
                    <div className="relative w-full max-w-md mx-auto md:mx-0">
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl opacity-20 blur-3xl"></div>
                        <div className="relative bg-gradient-to-br from-blue-500/10 to-cyan-500/10 backdrop-blur-xl rounded-2xl p-1 border border-blue-500/30">
                            <div className="relative w-full bg-gradient-to-br from-blue-900/20 to-cyan-900/20 rounded-xl overflow-hidden">
                                <Image
                                    src="/images/graduation.png"
                                    alt="MD. Armanur Hossain Alby - Graduation Photo"
                                    width={500}
                                    height={700}
                                    className="w-full h-auto object-cover"
                                    priority
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
