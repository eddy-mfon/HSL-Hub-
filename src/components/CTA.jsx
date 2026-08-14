export default function CTA() {
  return (
    <section className="relative overflow-hidden text-center py-32 bg-bg-elevated">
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
      <div className="absolute w-[700px] h-[700px] rounded-full blur-[90px] -top-80 left-1/2 -translate-x-1/2 bg-[radial-gradient(circle,rgba(255,61,36,0.2),transparent_70%)] pointer-events-none" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-8">
        <div className="font-mono text-hred text-[13px] uppercase tracking-wide mb-4 flex items-center justify-center gap-2">
          <span className="text-muted-dim">&gt;</span> Ready When You Are
        </div>
        <h2 className="font-display uppercase text-[34px] md:text-[60px] mb-6">
          Where <span className="text-hred">Ideas</span> Come To Life
        </h2>
        <p className="text-muted mb-11">
          Create an account, join a community, and start building with a team today.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <a
            href="#"
            className="inline-flex items-center gap-2.5 bg-hred text-bg font-bold text-sm uppercase tracking-wide px-6.5 py-3.5 hover:bg-[#ff5940] hover:-translate-y-0.5 transition-all group"
          >
            Sign Up Free
            <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
          </a>
          <a
            href="#"
            className="inline-flex items-center gap-2.5 border border-border-bright font-bold text-sm uppercase tracking-wide px-6.5 py-3.5 hover:border-white hover:bg-white/5 transition-all"
          >
            Login
          </a>
        </div>
      </div>
    </section>
  )
}
