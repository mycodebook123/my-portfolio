"use client"

import Link from "next/link"
import { ArrowUpRight, LayoutDashboard, ShoppingBag, Languages, Heart } from "lucide-react"

const projects = [
  {
    title: "The Architect",
    subtitle: "Pro SaaS Dashboard",
    description: "A dark-themed analytics dashboard with real-time data visualization, stat cards, and neon-accented Recharts.",
    href: "/dashboard",
    icon: LayoutDashboard,
    gradient: "from-teal-500/20 to-cyan-500/10",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    title: "The Merchant",
    subtitle: "Luxury E-Commerce",
    description: "An Apple-inspired minimalist storefront with elegant product cards and a smooth cart experience.",
    href: "/shop",
    icon: ShoppingBag,
    gradient: "from-amber-500/20 to-orange-500/10",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    title: "The Linguist",
    subtitle: "Gamified Language App",
    description: "A vibrant language learning platform with progress tracking, quizzes, and streak mechanics.",
    href: "/lingoflow",
    icon: Languages,
    gradient: "from-violet-500/20 to-purple-500/10",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    title: "The Impact",
    subtitle: "Non-Profit Landing Page",
    description: "A clean, professional white-label landing page designed for maximum social impact and engagement.",
    href: "/impact",
    icon: Heart,
    gradient: "from-rose-500/20 to-pink-500/10",
    span: "md:col-span-2 md:row-span-1",
  },
]

export function BentoGrid() {
  return (
    <section id="works" className="mx-auto max-w-6xl px-6 py-24">
      <div className="mb-12 flex flex-col gap-2">
        <p className="font-mono text-sm uppercase tracking-widest text-accent">Portfolio</p>
        <h2 className="text-balance font-mono text-3xl font-bold text-foreground sm:text-4xl">
          Selected Works
        </h2>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:grid-rows-3">
        {projects.map((project) => (
          <Link
            key={project.title}
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:border-accent/50 hover:shadow-[0_0_30px_rgba(45,212,191,0.1)] ${project.span}`}
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 transition-opacity duration-300 group-hover:opacity-100`} />
            <div className="relative z-10 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                  <project.icon className="h-5 w-5 text-accent" />
                </div>
                <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-accent" />
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="font-mono text-xl font-bold text-foreground">{project.title}</h3>
                <p className="font-mono text-xs uppercase tracking-widest text-accent">{project.subtitle}</p>
              </div>
            </div>
            <p className="relative z-10 mt-4 text-sm leading-relaxed text-muted-foreground">
              {project.description}
            </p>
          </Link>
        ))}
      </div>
    </section>
  )
}
