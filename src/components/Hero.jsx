import { ArrowRight } from 'lucide-react'

const BLUEPRINT_BG = '#0a1628'

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative h-screen min-h-[600px] flex flex-col justify-between px-6 md:px-12 lg:px-24 pt-32 pb-12 overflow-hidden"
      style={{ background: BLUEPRINT_BG }}
    >
      {/* Blueprint grid — fine lines + major lines */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px),
            linear-gradient(rgba(255,255,255,0.09) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.09) 1px, transparent 1px)
          `,
          backgroundSize: '24px 24px, 24px 24px, 120px 120px, 120px 120px',
        }}
        aria-hidden="true"
      />

      {/* Blueprint SVG decorations */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Corner cross markers */}
        {[
          [60, 60], [60, 180], [180, 60],
        ].map(([cx, cy], i) => (
          <g key={i} stroke="rgba(255,255,255,0.12)" strokeWidth="1">
            <line x1={cx - 8} y1={cy} x2={cx + 8} y2={cy} />
            <line x1={cx} y1={cy - 8} x2={cx} y2={cy + 8} />
            <circle cx={cx} cy={cy} r="3" fill="none" />
          </g>
        ))}

        {/* Top-right technical arc */}
        <g stroke="rgba(255,255,255,0.07)" strokeWidth="1" fill="none">
          <circle cx="100%" cy="0" r="280" />
          <circle cx="100%" cy="0" r="400" />
          <circle cx="100%" cy="0" r="520" />
        </g>

        {/* Bottom-left dimension line */}
        <g stroke="rgba(255,255,255,0.1)" strokeWidth="1" fill="none">
          <line x1="48" y1="85%" x2="260" y2="85%" />
          <line x1="48" y1="calc(85% - 6px)" x2="48" y2="calc(85% + 6px)" />
          <line x1="260" y1="calc(85% - 6px)" x2="260" y2="calc(85% + 6px)" />
        </g>

        {/* Dashed reference line across mid */}
        <line
          x1="0" y1="50%" x2="45%" y2="50%"
          stroke="rgba(255,255,255,0.05)"
          strokeWidth="1"
          strokeDasharray="6 8"
        />

        {/* Small circle detail bottom-right */}
        <g stroke="rgba(255,255,255,0.08)" strokeWidth="1" fill="none">
          <circle cx="88%" cy="78%" r="48" />
          <circle cx="88%" cy="78%" r="30" />
          <line x1="88%" y1="calc(78% - 55px)" x2="88%" y2="calc(78% + 55px)" />
          <line x1="calc(88% - 55px)" y1="78%" x2="calc(88% + 55px)" y2="78%" />
        </g>
      </svg>

      {/* Thin cobalt top border */}
      <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: '#2E5BFF' }} />

      {/* Top row */}
      <div className="relative flex items-center justify-end">
        <div className="flex items-center gap-2 border border-white/10 rounded-full px-4 py-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-white/40 text-xs font-medium tracking-wide">
            Available for new projects
          </span>
        </div>
      </div>

      {/* Main content */}
      <div className="relative flex-1 flex items-end">
        <div className="w-full">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10">
            <div>
              <h1 className="text-[clamp(2.8rem,8vw,7rem)] font-black text-white leading-[0.95] tracking-tight">
                The Blueprint to
                <br />
                <span style={{ color: '#2E5BFF' }}>The Digital Side</span>
                <br />
                of Your Business.
              </h1>
            </div>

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

          {/* Stats */}
          <div className="border-t border-white/10 mt-12 pt-6 flex items-center gap-10">
            {[
              { value: 'Fresh',   label: 'New & Hungry Agency' },
              { value: '100%',   label: 'Client Focus' },
              { value: 'Always', label: 'Available to Talk' },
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
