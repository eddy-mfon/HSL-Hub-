import { useReveal } from '../hooks/useReveal'

const startups = [
  { tag: 'Fintech', name: 'Cognito Technologies', desc: 'Scaled from campus prototype to funded startup through the accelerator track.', glow: 'from-hred/20', tagColor: 'text-hred border-hred-dim' },
  { tag: 'Product', name: 'Jilo Innovations', desc: "Went from idea to shipped product with mentorship from HSL's founder network.", glow: 'from-hblue/20', tagColor: 'text-hblue border-hblue-dim', lift: true },
  { tag: 'Services', name: 'Tempus Technologies', desc: 'Built its founding team inside HSL Hub before graduating into the market.', glow: 'from-hgreen/20', tagColor: 'text-hgreen border-hgreen-dim' },
  { tag: 'Marketplace', name: 'E-gent', desc: "Grew revenue and market reach with strategic mentorship from HSL's network.", glow: 'from-hred/20', tagColor: 'text-hred border-hred-dim' },
]

export default function Startups() {
  const [ref, inView] = useReveal()

  return (
    <section id="startups" className="py-24 md:py-28">
      <div className="max-w-[1200px] mx-auto px-8">
        <div className="max-w-[640px] mb-14">
          <div className="font-mono text-hred text-[13px] uppercase tracking-wide mb-4 flex items-center gap-2">
            <span className="text-muted-dim">&gt;</span> Featured Startups
          </div>
          <h2 className="font-display uppercase text-[30px] md:text-[48px] mb-5">Built By Our Members</h2>
          <p className="text-muted leading-relaxed">
            We pride ourselves on nurturing and accelerating the growth of innovative
            startups — helping founders raise crucial funding and thrive in competitive
            markets.
          </p>
        </div>

        <div ref={ref} className={`reveal ${inView ? 'in' : ''} grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5`}>
          {startups.map((s) => (
            <div
              key={s.name}
              className={`border border-border bg-bg-elevated overflow-hidden transition-all hover:-translate-y-1.5 hover:border-border-bright hover:shadow-[0_20px_50px_-20px_rgba(0,0,0,0.7)] ${
                s.lift ? 'lg:-translate-y-4' : ''
              }`}
            >
              <div className="h-40 relative bg-gradient-to-br from-[#1b1b1e] to-[#101012] border-b border-border flex items-center justify-center text-muted-dim font-mono text-xs">
                <div className={`absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,var(--tw-gradient-stops),transparent_60%)] ${s.glow}`} />
                [ LOGO / IMAGE ]
              </div>
              <div className="p-6">
                <span className={`font-mono text-[11px] uppercase inline-block px-2.5 py-0.5 rounded-full border mb-2.5 ${s.tagColor}`}>
                  {s.tag}
                </span>
                <h3 className="font-body font-bold text-lg mb-2">{s.name}</h3>
                <p className="text-muted text-sm leading-snug">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-14">
          <a
            href="#"
            className="inline-flex items-center gap-2.5 border border-border-bright font-bold text-sm uppercase tracking-wide px-6.5 py-3.5 hover:border-white hover:bg-white/5 hover:-translate-y-0.5 transition-all group"
          >
            See All Startups
            <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
          </a>
        </div>
      </div>
    </section>
  )
}
