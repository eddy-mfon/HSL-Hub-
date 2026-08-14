const footerLinks = {
  Explore: [
    { label: 'About', href: '/#about' },
    { label: 'Startups', href: '/#startups' },
    { label: 'Communities', href: '/communities' },
    { label: 'Events', href: '#' },
    { label: 'Blog', href: '/#blog' },
    { label: 'Workspace', href: '#' },
  ],
  Account: [
    { label: 'Login', href: '#' },
    { label: 'Sign Up', href: '#' },
  ],
  Connect: [
    { label: 'Facebook', href: '#' },
    { label: 'Twitter', href: '#' },
    { label: 'LinkedIn', href: '#' },
    { label: 'Instagram', href: '#' },
  ],
}

export default function Footer() {
  return (
    <footer className="pt-[70px] pb-10 border-t border-border">
      <div className="max-w-[1200px] mx-auto px-8">
        <div className="flex justify-between flex-wrap gap-10 pb-12 border-b border-border mb-8">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <img src="/images/logo.jpg" alt="HSL Hub" className="h-8 w-8 object-cover rounded-md" />
              <span className="font-display uppercase text-xl">
                HSL<span className="text-hred">.</span>HUB
              </span>
            </div>
            <p className="font-mono text-muted-dim text-xs max-w-[260px] leading-relaxed">
              3rd Floor, CUCRID Building, Covenant University, KM 10 Idiroko Rd, Ota.
            </p>
          </div>

          <div className="flex gap-16 flex-wrap">
            {Object.entries(footerLinks).map(([section, links]) => (
              <div key={section}>
                <h4 className="font-mono text-xs text-muted-dim uppercase tracking-wide mb-4.5">
                  {section}
                </h4>
                {links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="block text-muted text-sm mb-2.5 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-between flex-wrap gap-4 text-sm text-muted-dim">
          <div className="font-mono">© 2026 HEBRON STARTUP LAB</div>
          <div className="font-mono">STARTUP@COVENANTUNIVERSITY.EDU.NG</div>
        </div>
      </div>
    </footer>
  )
}
