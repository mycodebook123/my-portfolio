"use client"

import Link from "next/link"
import { Logo } from "./logo"
import { Github, Linkedin, Instagram, Mail } from "lucide-react"

const socialLinks = [
  { href: "https://www.linkedin.com/in/meklit-daba-003aa8318", icon: Linkedin, label: "LinkedIn" },
  { href: "https://github.com/mycodebook123", icon: Github, label: "GitHub" },
  { href: "https://www.instagram.com/meklytics/?hl=en", icon: Instagram, label: "Instagram" },
  { href: "mailto:meklitworkneh780@gmail.com", icon: Mail, label: "Email" },
]

export function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-3">
          <Logo size={40} />
          <span className="hidden font-mono text-sm font-semibold tracking-wide text-foreground sm:inline">
            MEKLIT
          </span>
        </Link>
        <div className="flex items-center gap-4">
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
      </nav>
    </header>
  )
}
