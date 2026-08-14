import { useReveal } from '../hooks/useReveal'

export default function Mission() {
  const [bannerRef, bannerIn] = useReveal()
  const [gridRef, gridIn] = useReveal()

  return (
    <section id="mission" className="bg-bg-elevated py-24 md:py-28">
      <div className="max-w-[1200px] mx-auto px-8">
        <div
          ref={bannerRef}
          className={`reveal ${bannerIn ? 'in' : ''} mb-12 border border-border overflow-hidden`}
        >
          <img
            src="/images/mission-team.jpg"
            alt="HSL Hub founding team"
            className="w-full max-h-[380px] object-cover block"
          />
        </div>

        <div
          ref={gridRef}
          className={`reveal ${gridIn ? 'in' : ''} grid grid-cols-1 md:grid-cols-2 gap-16`}
        >
          <div>
            <div className="font-mono text-hred text-[13px] uppercase tracking-wide mb-4 flex items-center gap-2">
              <span className="text-muted-dim">&gt;</span> Our Mission
            </div>
            <h2 className="font-display uppercase text-[32px] mb-5">
              Raising A New Generation Of Leaders
            </h2>
            <p className="text-muted leading-relaxed text-[15.5px]">
              Our mission is to raise a new generation of leaders who will drive positive
              change and make a lasting impact on the world. We believe entrepreneurship is
              a powerful force for good.
            </p>
          </div>

          <div className="pt-10 border-t-2 border-hblue">
            <div className="font-mono text-hblue text-[13px] uppercase tracking-wide mb-4 flex items-center gap-2">
              <span className="text-muted-dim">&gt;</span> Talent Pool
            </div>
            <h2 className="font-display uppercase text-[32px] mb-5">
              Built On An Outstanding Talent Pool
            </h2>
            <p className="text-muted leading-relaxed text-[15.5px]">
              Built on the resources and expertise of Covenant University's exceptional
              community — every member falls into the creators, executors, or creatives
              community.
            </p>
            <a
              href="#"
              className="inline-flex items-center gap-2.5 bg-hred text-bg font-bold text-sm uppercase tracking-wide px-6.5 py-3.5 mt-5 hover:bg-[#ff5940] hover:-translate-y-0.5 transition-all group"
            >
              Apply Now
              <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
