const links = {
  Services: ['Web Design', 'Brand Identity', 'Digital Strategy', 'Custom Dev', 'SEO & Content'],
  Company: ['About', 'Work', 'Pricing', 'Contact'],
}

export default function Footer() {
  return (
    <footer className="bg-deep-slate text-white">
      <div className="container-max section-pad pb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-10 border-b border-white/10">
          <div className="md:col-span-2">
            <div className="font-bold text-xl tracking-tight mb-3">
              MóC Up <span className="text-cobalt">Solutions</span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              Digital agency crafting bold brands and high-performance websites for
              ambitious businesses.
            </p>
            <div className="mt-5 flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-spark animate-pulse" />
              <span className="text-spark text-xs font-medium">
                Available for new projects
              </span>
            </div>
          </div>

          {Object.entries(links).map(([group, items]) => (
            <div key={group}>
              <div className="text-xs font-semibold uppercase tracking-widest text-white/40 mb-4">
                {group}
              </div>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href={`#${item.toLowerCase().replace(/[^a-z]/g, '')}`}
                      className="text-sm text-white/60 hover:text-white transition-colors duration-200 cursor-pointer"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6">
          <p className="text-white/30 text-xs">
            © {new Date().getFullYear()} MóC Up Solutions. All rights reserved.
          </p>
          <a
            href="#contact"
            className="text-xs text-cobalt hover:text-spark transition-colors duration-200 cursor-pointer"
          >
            hello@mocupsolutions.com
          </a>
        </div>
      </div>
    </footer>
  )
}
