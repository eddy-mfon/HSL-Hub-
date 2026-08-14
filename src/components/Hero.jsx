export default function Hero() {
  return (
    <section className="relative overflow-hidden py-36 md:py-40">
      {/* dotted grid background, faded toward the edges */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse 70% 70% at 50% 30%, black 40%, transparent 90%)',
          WebkitMaskImage: 'radial-gradient(ellipse 70% 70% at 50% 30%, black 40%, transparent 90%)',
        }}
      />
      {/* glow orbs */}
      <div className="absolute w-[640px] h-[640px] rounded-full blur-[90px] -top-64 -right-40 bg-[radial-gradient(circle,rgba(255,61,36,0.32),transparent_70%)] pointer-events-none" />
      <div className="absolute w-[420px] h-[420px] rounded-full blur-[90px] -bottom-52 -left-36 bg-[radial-gradient(circle,rgba(77,159,255,0.18),transparent_70%)] pointer-events-none" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-8 max-w-[760px]">
        <h1 className="font-display uppercase leading-[0.95] text-[44px] md:text-[78px] mb-6">
          Scale Up Your Ideas.{' '}
          <span className="bg-gradient-to-r from-hred to-[#ff8a63] bg-clip-text text-transparent">
            Feed Off Our Experience.
          </span>
        </h1>
        <p className="text-lg text-muted max-w-[520px] mb-10 leading-relaxed">
          Hebron Startup Lab is a startup accelerator aimed at taking ideas from concept to
          product to market — West Africa's first university-based startup incubator.
        </p>
        <div className="flex gap-4 flex-wrap">
          <a
            href="#"
            className="inline-flex items-center gap-2.5 bg-hred text-bg font-bold text-sm uppercase tracking-wide px-6.5 py-3.5 border border-hred hover:bg-[#ff5940] hover:-translate-y-0.5 hover:shadow-[0_8px_30px_-4px_rgba(255,61,36,0.55)] transition-all group"
          >
            Apply Now
            <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
          </a>
          <a
            href="#about"
            className="inline-flex items-center gap-2.5 border border-border-bright font-bold text-sm uppercase tracking-wide px-6.5 py-3.5 hover:border-white hover:bg-white/5 hover:-translate-y-0.5 transition-all"
          >
            Learn More
          </a>
        </div>
      </div>
    </section>
  )
}
