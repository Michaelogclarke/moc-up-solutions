import { CheckCircle2 } from 'lucide-react'

const values = [
  'Transparent communication at every stage',
  'Strategy before aesthetics — results matter',
  'Responsive, accessible, and performance-first builds',
  'Long-term partnerships, not one-off projects',
]

export default function About() {
  return (
    <section id="about" className="section-pad bg-ice">
      <div className="container-max">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Visual side */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden bg-deep-slate aspect-[4/3] flex items-center justify-center shadow-2xl shadow-black/20">
              <div className="text-center text-white p-10">
                <div className="text-7xl font-black tracking-tighter mb-2">MóC</div>
                <div className="text-spark text-lg font-semibold tracking-widest uppercase">
                  Up Solutions
                </div>
                <div className="mt-6 w-16 h-1 bg-spark mx-auto rounded-full" />
                <p className="mt-4 text-white/60 text-sm leading-relaxed max-w-xs mx-auto">
                  Digital design &amp; development agency
                </p>
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl shadow-xl p-5 border border-gray-100">
              <div className="text-3xl font-black text-cobalt">New</div>
              <div className="text-xs text-deep-slate/50 font-medium mt-0.5">
                &amp; Ready to Deliver
              </div>
            </div>
          </div>

          {/* Text side */}
          <div>
            <span className="text-cobalt text-sm font-semibold uppercase tracking-widest">
              About Us
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-deep-slate mt-3 mb-6 leading-tight">
              A Studio That Cares
              <br />
              <span className="text-cobalt">About Your Success</span>
            </h2>
            <p className="text-deep-slate/60 text-lg leading-relaxed mb-6">
              MóC Up Solutions is a fresh digital agency with a simple belief — every
              business deserves a great online presence, regardless of size or budget.
            </p>
            <p className="text-deep-slate/60 leading-relaxed mb-8">
              We&apos;re new, and we use that to our advantage. No complacency, no
              cookie-cutter templates. Every project gets our full attention, from the
              first conversation to launch day and beyond.
            </p>

            <ul className="space-y-3">
              {values.map((value) => (
                <li key={value} className="flex items-start gap-3">
                  <CheckCircle2
                    size={20}
                    className="text-cobalt mt-0.5 shrink-0"
                  />
                  <span className="text-deep-slate/70 text-sm leading-relaxed">
                    {value}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
