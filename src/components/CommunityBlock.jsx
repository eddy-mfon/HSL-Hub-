import { useReveal } from '../hooks/useReveal'

export default function CommunityBlock({ index, eyebrow, eyebrowColor, title, paragraphs, image, alt, reverse, elevated }) {
  const [ref, inView] = useReveal()

  return (
    <section className={`py-20 border-b border-border ${elevated ? 'bg-bg-elevated' : ''}`}>
      <div className="max-w-[1200px] mx-auto px-8">
        <div
          ref={ref}
          className={`reveal ${inView ? 'in' : ''} grid grid-cols-1 md:grid-cols-2 gap-14 items-center`}
        >
          <div className={reverse ? 'md:order-2' : ''}>
            <div className={`font-mono text-[13px] uppercase tracking-wide mb-4 flex items-center gap-2 ${eyebrowColor}`}>
              <span className="text-muted-dim">&gt;</span> {eyebrow}
            </div>
            <h2 className="font-display uppercase text-[32px] md:text-[46px] mb-6">{title}</h2>
            {paragraphs.map((p, i) => (
              <p key={i} className="text-muted text-base leading-relaxed mb-5">
                {p}
              </p>
            ))}
            <a
              href="#"
              className="inline-flex mt-2 bg-hred text-bg font-bold text-sm uppercase tracking-wide px-6.5 py-3.5 hover:bg-[#ff5940] hover:-translate-y-0.5 transition-all"
            >
              Apply Now!
            </a>
          </div>
          <div className={reverse ? 'md:order-1' : ''}>
            <img
              src={image}
              alt={alt}
              className="w-full h-[380px] object-cover border border-border"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
