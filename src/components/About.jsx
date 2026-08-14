import { useReveal } from '../hooks/useReveal'

const stats = [
  { num: '40+', label: 'Startups Helped', color: 'text-hred', big: true },
  { num: '6', label: 'Communities', color: 'text-hblue' },
  { num: '2', label: 'Cohorts / Year', color: 'text-hgreen' },
  { num: '100%', label: 'Student Built', color: 'text-white' },
]

export default function About() {
  const [ref, inView] = useReveal()

  return (
    <section id="about" className="py-24 md:py-28">
      <div className="max-w-[1200px] mx-auto px-8 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div>
          <div className="font-mono text-hred text-[13px] uppercase tracking-wide mb-4 flex items-center gap-2">
            <span className="text-muted-dim">&gt;</span> About Us
          </div>
          <h2 className="font-display uppercase text-[32px] mb-6">
            West Africa's First University-Based Startup Incubator
          </h2>
          <p className="text-muted leading-relaxed mb-5">
            Hebron Startup Lab is proud to be{' '}
            <strong className="text-white font-semibold">
              West Africa's first university-based startup incubator
            </strong>
            , providing a platform for budding entrepreneurs to develop their ideas and
            bring them to life.
          </p>
          <p className="text-muted leading-relaxed">
            Our incubator is designed to offer unparalleled support to startups in their
            earliest stages, helping them navigate the complex world of entrepreneurship
            and achieve success.
          </p>
        </div>

        {/* bento stat grid: first stat spans both rows, the rest sit beside it */}
        <div ref={ref} className={`reveal ${inView ? 'in' : ''} grid grid-cols-2 grid-rows-2 gap-3.5`}>
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`border border-border bg-bg-elevated p-7 transition-transform hover:-translate-y-1 ${
                s.big
                  ? 'col-start-1 row-start-1 row-span-2 flex flex-col justify-center border-hred bg-gradient-to-br from-hred/10 to-transparent'
                  : ''
              }`}
            >
              <div className={`font-display ${s.big ? 'text-[52px]' : 'text-[38px]'} ${s.color}`}>
                {s.num}
              </div>
              <div className="font-mono text-[11.5px] text-muted uppercase mt-2">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
