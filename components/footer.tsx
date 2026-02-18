"use client"

import { Github, Linkedin, Instagram, MapPin, ArrowUp, Mail } from "lucide-react"

const socialLinks = [
  { href: "https://www.linkedin.com/in/meklit-daba-003aa8318", icon: Linkedin, label: "LinkedIn" },
  { href: "https://github.com/mycodebook123", icon: Github, label: "GitHub" },
  { href: "https://www.instagram.com/meklytics/?hl=en", icon: Instagram, label: "Instagram" },
  { href: "mailto:meklitworkneh780@gmail.com", icon: Mail, label: "Email" },
]

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 py-12">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-accent"
        >
          <ArrowUp className="h-4 w-4" />
          Back to top
        </button>
        <div className="flex items-center gap-2 text-muted-foreground">
          <MapPin className="h-4 w-4" />
          <span className="text-sm">Addis Ababa, Ethiopia</span>
        </div>
        <div className="flex items-center gap-6">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-accent"
              aria-label={link.label}
            >
              <link.icon className="h-5 w-5" />
            </a>
          ))}
        </div>
        <p className="text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} Meklit Workineh Daba. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
