import { Github, Figma } from "lucide-react"

function NextjsIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 180" className={className} fill="none">
      <mask id="mask0_408_134" style={{ maskType: "alpha" }} maskUnits="userSpaceOnUse" x="0" y="0" width="180" height="180">
        <circle cx="90" cy="90" r="90" fill="black" />
      </mask>
      <g mask="url(#mask0_408_134)">
        <circle cx="90" cy="90" r="90" fill="black" stroke="currentColor" strokeWidth="6" />
        <path d="M149.508 157.52L69.142 54H54V125.97H66.1136V69.3836L139.999 164.845C143.333 162.614 146.509 160.165 149.508 157.52Z" fill="url(#paint0_linear)" />
        <rect x="115" y="54" width="12" height="72" fill="url(#paint1_linear)" />
      </g>
      <defs>
        <linearGradient id="paint0_linear" x1="109" y1="116.5" x2="144.5" y2="160.5" gradientUnits="userSpaceOnUse">
          <stop stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="paint1_linear" x1="121" y1="54" x2="120.799" y2="106.875" gradientUnits="userSpaceOnUse">
          <stop stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  )
}

function ReactIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.31 0-.6.045-.872.144C4.723 2.027 4.172 3.78 4.56 6.22c-2.554.924-4.056 2.32-4.056 3.784 0 1.465 1.51 2.87 4.074 3.793-.39 2.43.163 4.172 1.664 4.722.271.1.56.145.872.145 1.346 0 3.107-.96 4.888-2.622 1.78 1.653 3.542 2.602 4.887 2.602.31 0 .6-.045.872-.144 1.508-.554 2.059-2.308 1.672-4.748 2.535-.917 4.028-2.31 4.028-3.77 0-1.464-1.51-2.87-4.073-3.793.382-2.422-.168-4.165-1.668-4.714a2.03 2.03 0 0 0-.872-.145zm.38 1.155c.904.332 1.228 1.627.928 3.468a18.26 18.26 0 0 0-2.653-.478 18.464 18.464 0 0 0-1.688-2.016c1.453-1.348 2.835-2.12 3.794-2.12.102 0 .198.008.29.028l-.001.001.33.117zm-2.06 5.102c.296.51.57 1.034.82 1.568a17.87 17.87 0 0 1-.82 1.574c-.582.1-1.184.175-1.796.225a18.09 18.09 0 0 1-1.676-1.792 17.633 17.633 0 0 1 1.66-1.802c.617.052 1.224.13 1.812.227zm-3.446-.744a16.8 16.8 0 0 1 1.241 1.34 21.698 21.698 0 0 0-2.49.002c.4-.47.812-.92 1.249-1.342zM6.34 2.47c.103-.04.214-.06.33-.06.96 0 2.342.773 3.794 2.12a18.375 18.375 0 0 0-1.688 2.01 17.88 17.88 0 0 0-2.648.486c-.302-1.848.024-3.15.928-3.478l-.001.001.285-.08zm-.924 5.69a16.81 16.81 0 0 1 1.692-.457c.24.53.51 1.063.805 1.583-.296.52-.564 1.05-.8 1.574a16.48 16.48 0 0 1-1.705-.464C5.077 9.18 5.05 7.98 5.416 8.16zm.457 5.24c.577-.1 1.175-.177 1.783-.228a18.09 18.09 0 0 0 1.676 1.792 17.633 17.633 0 0 0-1.66 1.802c-.617-.052-1.224-.13-1.812-.228a17.658 17.658 0 0 1-.82-1.568c.25-.536.525-1.06.833-1.57zM12 15.3a16.79 16.79 0 0 1-1.242-1.34 21.58 21.58 0 0 0 2.49-.002 16.935 16.935 0 0 1-1.248 1.342zm4.583.648c.302 1.848-.024 3.15-.928 3.478-.103.04-.214.06-.33.06-.96 0-2.342-.773-3.794-2.12a18.375 18.375 0 0 0 1.688-2.01 17.88 17.88 0 0 0 2.648-.486l.001-.001c.133.49.245.99.336 1.498.107.6.17 1.135.19 1.58h.189zm1.273-3.326a16.48 16.48 0 0 1-1.692.457 17.87 17.87 0 0 1-.805-1.583c.296-.52.564-1.05.8-1.574a16.81 16.81 0 0 1 1.705.464l-.008.236zm.005-2.24c-.578.1-1.176.178-1.784.229a18.09 18.09 0 0 0-1.676-1.792 17.633 17.633 0 0 0 1.66-1.802c.617.052 1.224.13 1.812.227.296.51.57 1.034.82 1.568a17.87 17.87 0 0 1-.832 1.57z" />
    </svg>
  )
}

function TypeScriptIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 128 128" className={className}>
      <rect width="128" height="128" rx="10" fill="#3178c6" />
      <path d="M82.084 89.912c1.752 2.79 4.283 4.867 7.588 6.227 3.305 1.363 6.917 2.041 10.834 2.041 3.79 0 7.178-.6 10.16-1.799 2.982-1.197 5.314-2.945 6.996-5.244 1.682-2.3 2.523-5.027 2.523-8.184 0-2.27-.46-4.22-1.375-5.855-.918-1.635-2.15-3.047-3.695-4.232a30.27 30.27 0 0 0-5.215-3.213c-1.932-.949-3.91-1.844-5.93-2.684-1.494-.623-2.789-1.23-3.883-1.822-1.096-.59-1.952-1.213-2.57-1.865-.618-.652-.928-1.416-.928-2.285 0-.803.26-1.517.779-2.143.52-.625 1.277-1.12 2.275-1.48.998-.363 2.191-.543 3.582-.543 1.52 0 2.953.227 4.297.684 1.344.455 2.56 1.125 3.65 2.006 1.09.883 1.963 1.965 2.617 3.25l8.379-5.52c-1.232-2.334-2.95-4.293-5.156-5.877-2.207-1.584-4.695-2.768-7.465-3.553-2.77-.783-5.652-1.176-8.645-1.176-3.727 0-7.08.617-10.055 1.852-2.977 1.234-5.314 3.021-7.01 5.361-1.697 2.34-2.545 5.129-2.545 8.369 0 3.377 1.006 6.195 3.018 8.457 2.012 2.264 4.98 4.115 8.904 5.555 2.244.834 4.264 1.639 6.064 2.416 1.799.777 3.23 1.609 4.289 2.494 1.061.887 1.59 1.957 1.59 3.213 0 1.582-.695 2.82-2.084 3.713-1.389.893-3.24 1.34-5.549 1.34-2.436 0-4.635-.5-6.6-1.504-1.965-1-3.59-2.434-4.879-4.297l-8.537 5.363zM48.465 64.18h14.299V56H23.504v8.18h14.293v38.072h10.668V64.18z" fill="white" />
    </svg>
  )
}

function TailwindIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z" />
    </svg>
  )
}

function RechartsIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 3v18h18" />
      <path d="M7 16l4-8 4 4 4-8" />
    </svg>
  )
}

function CssIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.071-.999.073-.992.002-.028H5.939l.24 2.736h7.358l-.271 3.023-1.267.347-1.266-.346-.082-.942H8.155l.164 1.843 3.68 1.021 3.684-1.021.444-4.926H8.531z" />
    </svg>
  )
}

function HtmlIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.071-.999.073-.992.002-.028H5.939l.24 2.736h7.358l-.271 3.023-1.267.347-1.266-.346-.082-.942H8.155l.164 1.843 3.68 1.021 3.684-1.021.444-4.926H8.531z" />
    </svg>
  )
}

const tools = [
  { name: "Next.js", icon: NextjsIcon, color: "text-foreground" },
  { name: "React", icon: ReactIcon, color: "text-[#61dafb]" },
  { name: "TypeScript", icon: TypeScriptIcon, color: "text-[#3178c6]" },
  { name: "Tailwind CSS", icon: TailwindIcon, color: "text-[#06b6d4]" },
  { name: "Recharts", icon: RechartsIcon, color: "text-[#ff7300]" },
  { name: "Lucide", icon: CssIcon, color: "text-foreground" },
  { name: "GitHub", icon: Github, color: "text-foreground" },
  { name: "Figma", icon: Figma, color: "text-[#a259ff]" },
]

export function Experience() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <div className="flex flex-col gap-16">
        {/* Experience */}
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <p className="font-mono text-sm uppercase tracking-widest text-accent">Experience</p>
            <h2 className="text-balance font-mono text-3xl font-bold text-foreground">Work History</h2>
          </div>
          <div className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-6">
            <div className="flex items-center gap-3">
              <div className="h-2 w-2 rounded-full bg-accent animate-pulse" />
              <span className="font-mono text-xs uppercase tracking-widest text-accent">Present</span>
            </div>
            <h3 className="font-mono text-lg font-semibold text-foreground">Software Engineer Volunteer</h3>
            <p className="text-sm text-muted-foreground">Engera NGO</p>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Contributing to technology-driven solutions that create meaningful social impact. Building and maintaining 
              web applications that serve communities across Ethiopia.
            </p>
          </div>
        </div>

        {/* Tech Stack */}
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <p className="font-mono text-sm uppercase tracking-widest text-accent">Tools & Languages</p>
            <h2 className="text-balance font-mono text-3xl font-bold text-foreground">Tech Stack</h2>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {tools.map((tool) => (
              <div
                key={tool.name}
                className="group flex flex-col items-center gap-3 rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:border-accent/50 hover:shadow-[0_0_20px_rgba(45,212,191,0.06)]"
              >
                <div className={`${tool.color} transition-transform duration-300 group-hover:scale-110`}>
                  <tool.icon className="h-8 w-8" />
                </div>
                <span className="font-mono text-xs font-medium text-foreground">{tool.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
