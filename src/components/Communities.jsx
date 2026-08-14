import { useReveal } from '../hooks/useReveal'

const communities = [
  { name: 'Creators', desc: 'Designers, builders, and makers turning raw ideas into real interfaces and products.', border: 'before:bg-hblue hover:border-hblue-dim' },
  { name: 'Executors', desc: 'Operators and engineers who ship — turning plans into working, tested product.', border: 'before:bg-hgreen hover:border-hgreen-dim' },
  { name: 'Creatives', desc: 'Storytellers and brand builders shaping how the world sees each startup.', border: 'before:bg-hred hover:border-hred-dim' },
  { name: 'Founders', desc: 'The idea people — founders who bring the original vision and drive each startup forward.', border: 'before:bg-gradient-to-r before:from-hred before:to-hblue before:w-full hover:border-border-bright' },
]

const benefits = [
  'Direct mentorship from founders and industry operators',
  'Access to acceleration programs twice a year',
  'A built-in team to build your startup with',
  'Workspace, tools, and resources to ship faster',
]

export default function Communities() {
  const [bannerRef, bannerIn] = useReveal()
  const [headRef, headIn] = useReveal()
  const [gridRef, gridIn] = useReveal()
  const [benefitsRef, benefitsIn] = useReveal()

  return (
    <section id="communities" className="bg-bg-elevated py-24 md:py-28">
      <div className="max-w-[1200px] mx-auto px-8">
        <div ref={headRef} className={`reveal ${headIn ? 'in' : ''} max-w-[640px] mb-14`}>
          <div className="font-mono text-hblue text-[13px] uppercase tracking-wide mb-4 flex items-center gap-2">
            <span className="text-muted-dim">&gt;</span> Communities
          </div>
          <h2 className="font-display uppercase text-[30px] md:text-[48px] mb-5">Find Your People</h2>
          <p className="text-muted leading-relaxed">
            Every member falls into one of our core communities — pick where you build best.
          </p>
        </div>

        <div ref={bannerRef} className={`reveal ${bannerIn ? 'in' : ''} mb-8 border border-border overflow-hidden`}>
          <img
            src="/images/community-group.jpg"
            alt="HSL Hub community"
            className="w-full max-h-[360px] object-cover block"
          />
        </div>

        <div ref={gridRef} className={`reveal ${gridIn ? 'in' : ''} grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5`}>
          {communities.map((c) => (
            <div
              key={c.name}
              className={`relative overflow-hidden border border-border p-7 transition-all hover:-translate-y-1 before:content-[''] before:absolute before:top-0 before:left-0 before:w-9 before:h-[3px] before:transition-all hover:before:w-[60px] ${c.border}`}
            >
              <h3 className="font-body font-bold text-lg mt-4 mb-2.5">{c.name}</h3>
              <p className="text-muted text-[13.5px] leading-relaxed">{c.desc}</p>
              <div className="font-mono text-[11px] text-muted-dim mt-4">LEAD: TBD</div>
            </div>
          ))}
        </div>

        <div ref={benefitsRef} className={`reveal ${benefitsIn ? 'in' : ''} grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-5 mt-11`}>
          {benefits.map((b) => (
            <div key={b} className="flex gap-4 items-start">
              <span className="text-hgreen font-mono text-sm mt-0.5">&gt;</span>
              <p className="text-white text-[15px] leading-snug">{b}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
