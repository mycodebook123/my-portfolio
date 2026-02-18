"use client"

import { useState } from "react"
import { Logo } from "./logo"
import { ArrowDown, X, Send, CheckCircle2 } from "lucide-react"

export function Hero() {
  const [showContact, setShowContact] = useState(false)
  const [contactSubmitted, setContactSubmitted] = useState(false)
  const [contactName, setContactName] = useState("")
  const [contactEmail, setContactEmail] = useState("")
  const [contactMessage, setContactMessage] = useState("")

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setContactSubmitted(true)
  }

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center px-6 pt-24 text-center">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(45,212,191,0.08)_0%,_transparent_70%)]" />
      <div className="relative z-10 flex flex-col items-center gap-8">
        <Logo size={80} />
        <div className="flex flex-col gap-4">
          <h1 className="text-balance font-mono text-4xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
            Meklit Workineh Daba
          </h1>
          <p className="text-pretty text-lg text-muted-foreground sm:text-xl">
            Software Engineer &middot; Addis Ababa, Ethiopia
          </p>
        </div>
        <p className="max-w-xl text-pretty text-base leading-relaxed text-muted-foreground">
          Building thoughtful digital experiences at the intersection of design and engineering. 
          Currently volunteering as a Software Engineer at Engera NGO, creating technology for social impact.
        </p>
        <button
          onClick={() => setShowContact(true)}
          className="flex items-center gap-3 rounded-full border border-accent/30 bg-accent/5 px-5 py-2.5 transition-all hover:bg-accent/10 hover:border-accent/50"
        >
          <span className="inline-flex h-2 w-2 rounded-full bg-accent animate-pulse" />
          <span className="text-sm text-accent">Available for opportunities - Get in touch</span>
        </button>
      </div>
      <button
        onClick={() => document.getElementById("works")?.scrollIntoView({ behavior: "smooth" })}
        className="absolute bottom-12 text-muted-foreground transition-colors hover:text-accent"
        aria-label="Scroll to projects"
      >
        <ArrowDown className="h-6 w-6 animate-bounce" />
      </button>

      {/* Contact Modal */}
      {showContact && (
        <>
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm" onClick={() => { setShowContact(false); setContactSubmitted(false) }} aria-hidden="true" />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="relative w-full max-w-md rounded-2xl border border-border bg-card p-8 shadow-2xl">
              <button
                onClick={() => { setShowContact(false); setContactSubmitted(false) }}
                className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-lg bg-secondary text-muted-foreground transition-colors hover:text-foreground"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>

              {contactSubmitted ? (
                <div className="flex flex-col items-center gap-4 py-4 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/10">
                    <CheckCircle2 className="h-8 w-8 text-accent" />
                  </div>
                  <h3 className="font-mono text-xl font-bold text-foreground">Message Sent!</h3>
                  <p className="text-sm text-muted-foreground">
                    Thank you for reaching out, {contactName}. I will get back to you soon.
                  </p>
                  <p className="text-xs text-muted-foreground">This is a portfolio demo.</p>
                  <button
                    onClick={() => { setShowContact(false); setContactSubmitted(false); setContactName(""); setContactEmail(""); setContactMessage("") }}
                    className="mt-2 rounded-lg bg-accent px-6 py-2.5 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-80"
                  >
                    Close
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="flex flex-col gap-5">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-widest text-accent">Contact</p>
                    <h3 className="mt-1 font-mono text-xl font-bold text-foreground">Get in Touch</h3>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-name" className="text-sm font-medium text-foreground">Name</label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Your name"
                      className="rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-accent placeholder:text-muted-foreground"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-email" className="text-sm font-medium text-foreground">Email</label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-accent placeholder:text-muted-foreground"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-msg" className="text-sm font-medium text-foreground">Message</label>
                    <textarea
                      id="contact-msg"
                      required
                      rows={3}
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      placeholder="Tell me about your project..."
                      className="resize-none rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-accent placeholder:text-muted-foreground"
                    />
                  </div>
                  <button
                    type="submit"
                    className="flex items-center justify-center gap-2 rounded-lg bg-accent py-3 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-80"
                  >
                    <Send className="h-4 w-4" />
                    Send Message
                  </button>
                  <p className="text-center text-xs text-muted-foreground">Portfolio demo only.</p>
                </form>
              )}
            </div>
          </div>
        </>
      )}
    </section>
  )
}
