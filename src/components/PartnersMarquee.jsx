const partners = ['Covenant University', 'AfriLabs', 'VGG', 'The Startup Office', 'Code Editor']

export default function PartnersMarquee() {
  // Duplicate the list so the CSS animation (which shifts by -50%) loops seamlessly
  const items = [...partners, ...partners]

  return (
    <div className="relative border-t border-b border-border py-10 overflow-hidden bg-bg-elevated">
      <div className="text-center font-mono text-hred text-[13px] uppercase tracking-wide mb-0 flex items-center justify-center gap-2">
        <span className="text-muted-dim">&gt;</span> Our Partners
      </div>

      {/* fade masks on left/right edges so logos scroll in/out smoothly */}
      <div className="absolute top-0 bottom-0 left-0 w-[120px] z-10 bg-gradient-to-r from-bg-elevated to-transparent" />
      <div className="absolute top-0 bottom-0 right-0 w-[120px] z-10 bg-gradient-to-l from-bg-elevated to-transparent" />

      <div className="flex gap-[72px] w-max items-center animate-marquee mt-5">
        {items.map((p, i) => (
          <span
            key={i}
            className="font-mono text-[15px] text-muted-dim uppercase tracking-wide whitespace-nowrap hover:text-white transition-colors"
          >
            {p}
          </span>
        ))}
      </div>
    </div>
  )
}
