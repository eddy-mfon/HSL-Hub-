import { useReveal } from '../hooks/useReveal'

const steps = [
  { idx: '01 / IDEATION', title: 'Ideation', color: 'border-hred', text: 'text-hred', badge: 'ALPHA + OMEGA', desc: 'Generating, developing, and stress-testing new ideas before a single line of code is written.', span: 'md:col-span-2' },
  { idx: '02 / VALIDATE', title: 'Product Dev', color: 'border-hblue', text: 'text-hblue', desc: 'Testing and validating the idea before you commit to a name, tagline, or full build.', span: 'md:col-span-2' },
  { idx: '03 / GROW', title: 'Acceleration', color: 'border-hgreen', text: 'text-hgreen', desc: 'Structured programs to build innovation capability and design real business models.', span: 'md:col-span-2' },
  { idx: '04 / LAUNCH', title: 'Shipping', color: 'border-hred', text: 'text-hred', badge: 'DEMO DAY', desc: 'Bringing the idea into reality — a real product, in front of real users.', span: 'md:col-span-2' },
]

export default function WhatWeDo() {
  const [ref, inView] = useReveal()

  return (
    <section id="what-we-do" className="bg-bg-elevated py-24 md:py-28">
      <div className="max-w-[1200px] mx-auto px-8">
        <div className="max-w-[640px] mb-14">
          <div className="font-mono text-hgreen text-[13px] uppercase tracking-wide mb-4 flex items-center gap-2">
            <span className="text-muted-dim">&gt;</span> What We Do
          </div>
          <h2 className="font-display uppercase text-[30px] md:text-[48px] mb-5">
            From Idea To Shipped Product
          </h2>
          <p className="text-muted leading-relaxed">
            The Hebron Start-up Lab runs two acceleration programmes a year — Alpha
            (Sept–Dec) and Omega (Mar/Apr–Jun/Jul) — each accepting 7 startups at the
            pre-seed and seed stage.
          </p>
        </div>

        <div ref={ref} className={`reveal ${inView ? 'in' : ''} grid grid-cols-1 md:grid-cols-4 gap-4`}>
          {steps.map((s) => (
            <div
              key={s.idx}
              className={`${s.span} border-l-[3px] ${s.color} border-t border-r border-b border-border p-8 relative hover:-translate-y-1.5 hover:bg-bg transition-all`}
            >
              {s.badge && (
                <span className="absolute top-6 right-7 font-mono text-[11px] px-3 py-1 rounded-full border border-border-bright text-muted">
                  {s.badge}
                </span>
              )}
              <div className={`font-mono text-[13px] mb-5 ${s.text}`}>{s.idx}</div>
              <h3 className="font-display uppercase text-2xl mb-3">{s.title}</h3>
              <p className="text-muted text-[14.5px] leading-relaxed max-w-[440px]">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
