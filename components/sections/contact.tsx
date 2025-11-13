"use client"

import type React from "react"

import { useState } from "react"
import { Mail, Phone, MapPin, Send } from "lucide-react"

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState("")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        throw new Error("Failed to send message")
      }

      setFormData({ name: "", email: "", message: "" })
      setSubmitted(true)
      setTimeout(() => setSubmitted(false), 3000)
    } catch (err) {
      setError("Failed to send message. Please try again.")
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
          Ready to{" "}
          <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Work Together?
          </span>
        </h2>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="flex gap-4">
              <div className="p-3 bg-blue-500/20 rounded-lg h-fit">
                <Mail className="text-blue-400" size={24} />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Email</h3>
                <a
                  href="mailto:armanurhossainalbyice0@gmail.com"
                  className="text-muted-foreground hover:text-blue-400 transition-colors"
                >
                  armanurhossainalbyice0@gmail.com
                </a>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="p-3 bg-blue-500/20 rounded-lg h-fit">
                <Phone className="text-blue-400" size={24} />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Phone</h3>
                <a href="tel:+880-1580675073" className="text-muted-foreground hover:text-blue-400 transition-colors">
                  +880-1580675073
                </a>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="p-3 bg-blue-500/20 rounded-lg h-fit">
                <MapPin className="text-blue-400" size={24} />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Location</h3>
                <p className="text-muted-foreground">Dhaka, Bangladesh</p>
              </div>
            </div>

            <div className="mt-8 p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
              <p className="text-green-400 font-semibold">✓ Available for hire</p>
              <p className="text-sm text-muted-foreground mt-1">Open to full-time roles and freelance projects</p>
            </div>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
                disabled={loading}
                className="w-full px-4 py-3 bg-muted/50 border border-blue-500/30 rounded-lg focus:outline-none focus:border-blue-500 transition-colors disabled:opacity-50"
              />
            </div>
            <div>
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
                disabled={loading}
                className="w-full px-4 py-3 bg-muted/50 border border-blue-500/30 rounded-lg focus:outline-none focus:border-blue-500 transition-colors disabled:opacity-50"
              />
            </div>
            <div>
              <textarea
                name="message"
                placeholder="Your Message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                required
                disabled={loading}
                className="w-full px-4 py-3 bg-muted/50 border border-blue-500/30 rounded-lg focus:outline-none focus:border-blue-500 transition-colors resize-none disabled:opacity-50"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 flex items-center justify-center gap-2 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send size={20} /> {loading ? "Sending..." : "Send Message"}
            </button>
            {submitted && (
              <p className="text-green-400 text-sm text-center animate-pulse">
                Message sent! I'll get back to you soon.
              </p>
            )}
            {error && <p className="text-red-400 text-sm text-center">{error}</p>}
          </form>
        </div>
      </div>
    </section>
  )
}
