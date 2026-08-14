import { useReveal } from '../hooks/useReveal'

export default function Blog() {
  const [ref, inView] = useReveal()

  return (
    <section id="blog" className="py-24 md:py-28">
      <div className="max-w-[1200px] mx-auto px-8">
        <div className="max-w-[640px] mb-14">
          <div className="font-mono text-hblue text-[13px] uppercase tracking-wide mb-4 flex items-center gap-2">
            <span className="text-muted-dim">&gt;</span> Latest From The Blog
          </div>
          <h2 className="font-display uppercase text-[30px] md:text-[48px]">Stories &amp; Insights</h2>
        </div>

        <div ref={ref} className={`reveal ${inView ? 'in' : ''} grid grid-cols-1 md:grid-cols-[0.9fr_1.1fr] border border-border bg-bg-elevated overflow-hidden`}>
          <div className="relative min-h-[260px] border-r border-border">
            <img
              src="/images/blog-photo.jpg"
              alt="HSL Hub members"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-8 md:p-11 flex flex-col justify-center">
            <div className="font-mono text-[11px] text-hblue uppercase mb-3.5">Skill Development</div>
            <h3 className="font-body font-bold text-2xl mb-3.5">Developing A Skill</h3>
            <p className="text-muted text-[15px] leading-relaxed mb-5">
              We all have that one thing we're naturally good at without taking lessons or
              training. It could be writing, inventing, or designing.
            </p>
            <div className="font-mono text-xs text-muted-dim">January 9, 2026</div>
          </div>
        </div>
      </div>
    </section>
  )
}
