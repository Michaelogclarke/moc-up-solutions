import { ArrowRight } from 'lucide-react'

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative h-screen min-h-[600px] flex flex-col justify-between px-6 md:px-12 lg:px-24 pt-32 pb-12"
      style={{ background: '#0d0f14' }}
    >
      {/* Very subtle noise texture via SVG filter */}
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <filter id="noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
          <feBlend in="SourceGraphic" mode="overlay" result="blend" />
          <feComposite in="blend" in2="SourceGraphic" operator="in" />
        </filter>
      </svg>
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{ filter: 'url(#noise)' }}
        aria-hidden="true"
      />

      {/* Thin top border accent */}
      <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: '#2E5BFF' }} />

      {/* Top row: availability tag */}
      <div className="flex items-center justify-end">
        <div className="flex items-center gap-2 border border-white/10 rounded-full px-4 py-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-white/40 text-xs font-medium tracking-wide">
            Available for new projects
          </span>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex items-end">
        <div className="w-full">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10">
            {/* Headline */}
            <div>
              <h1 className="text-[clamp(2.8rem,8vw,7rem)] font-black text-white leading-[0.95] tracking-tight">
                We Build the
                <br />
                <span style={{ color: '#2E5BFF' }}>Digital Side</span>
                <br />
                of Your Business.
              </h1>
            </div>

            {/* Right col: description + CTAs */}
            <div className="lg:max-w-xs xl:max-w-sm shrink-0 pb-1">
              <p className="text-white/40 text-base leading-relaxed mb-8">
                Brand identity, high-performance websites, and digital strategy —
                built to perform, not just to look good.
              </p>
              <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 font-semibold text-sm px-6 py-3.5 rounded-full cursor-pointer transition-opacity duration-200 hover:opacity-90"
                  style={{ background: '#2E5BFF', color: '#fff' }}
                >
                  Start a Project
                  <ArrowRight size={15} />
                </a>
                <a
                  href="#services"
                  className="inline-flex items-center justify-center gap-2 font-semibold text-sm px-6 py-3.5 rounded-full border border-white/15 text-white/60 hover:border-white/30 hover:text-white transition-all duration-200 cursor-pointer"
                >
                  What We Do
                </a>
              </div>
            </div>
          </div>

          {/* Bottom divider with stats */}
          <div className="border-t border-white/10 mt-12 pt-6 flex items-center gap-10">
            {[
              { value: '50+', label: 'Projects Delivered' },
              { value: '98%', label: 'Client Satisfaction' },
              { value: '5yr',  label: 'In Business' },
            ].map(({ value, label }) => (
              <div key={label}>
                <div className="text-white text-xl font-bold">{value}</div>
                <div className="text-white/30 text-xs mt-0.5">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
