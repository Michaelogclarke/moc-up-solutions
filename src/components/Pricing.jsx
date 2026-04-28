import { ArrowRight } from 'lucide-react'

const plans = [
  {
    name: 'Sketch',
    tagline: 'Get online fast',
    price: '499',
    description: 'A clean, professional website to get your business online without the big price tag.',
    features: ['3–5 page website', 'Mobile responsive', 'Contact form', 'Basic SEO', '2 rounds of revisions'],
    cta: 'Start with Sketch',
    highlight: false,
  },
  {
    name: 'Draft',
    tagline: 'Build it properly',
    price: '999',
    description: 'A fully designed, content-managed website built to grow with your business.',
    features: ['Up to 10 pages', 'Custom UI design', 'CMS so you can edit content', 'SEO setup', 'Google Analytics', '30-day support'],
    cta: 'Start with Draft',
    highlight: true,
  },
  {
    name: 'Blueprint',
    tagline: 'The full picture',
    price: 'Let\'s Talk',
    description: 'Brand identity, custom development, and strategy — scoped around exactly what you need.',
    features: ['Everything in Draft', 'Brand identity design', 'Custom functionality', 'Ongoing support options', 'Strategy sessions'],
    cta: 'Get a Custom Quote',
    highlight: false,
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="section-pad bg-ice">
      <div className="container-max">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 pb-12 border-b border-gray-200 mb-4">
          <div>
            <span className="text-cobalt text-sm font-semibold uppercase tracking-widest">Pricing</span>
            <h2 className="text-4xl md:text-5xl font-black text-deep-slate mt-3 tracking-tight">
              Simple, Honest Pricing
            </h2>
          </div>
          <p className="text-deep-slate/50 text-base leading-relaxed max-w-xs md:text-right">
            No surprises. Pick a starting point and we&apos;ll tailor it to you.
          </p>
        </div>

        {/* Plan rows */}
        <div className="divide-y divide-gray-200">
          {plans.map(({ name, tagline, price, description, features, cta, highlight }) => (
            <div
              key={name}
              className={`group grid grid-cols-1 md:grid-cols-[200px_1fr_auto] gap-6 md:gap-10 py-10 items-start transition-colors duration-200 ${
                highlight ? 'md:-mx-6 md:px-6 rounded-xl bg-white shadow-sm border border-gray-100' : ''
              }`}
            >
              {/* Left — name + price */}
              <div className="shrink-0">
                {highlight && (
                  <span className="inline-block text-xs font-bold uppercase tracking-widest text-cobalt bg-cobalt/10 px-3 py-1 rounded-full mb-3">
                    Most Popular
                  </span>
                )}
                <div className="text-2xl font-black text-deep-slate">{name}</div>
                <div className="text-deep-slate/40 text-sm mt-0.5 mb-4">{tagline}</div>
                <div className="flex items-baseline gap-1">
                  {price !== "Let's Talk" && (
                    <span className="text-deep-slate/40 text-base font-medium">€</span>
                  )}
                  <span className="text-3xl font-black text-cobalt">{price}</span>
                  {price !== "Let's Talk" && (
                    <span className="text-deep-slate/40 text-sm">/project</span>
                  )}
                </div>
              </div>

              {/* Middle — description + features */}
              <div>
                <p className="text-deep-slate/60 text-sm leading-relaxed mb-5">{description}</p>
                <div className="flex flex-wrap gap-2">
                  {features.map((f) => (
                    <span
                      key={f}
                      className="text-xs font-medium text-deep-slate/60 bg-gray-100 rounded-full px-3 py-1.5"
                    >
                      {f}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right — CTA */}
              <div className="shrink-0 md:pt-1">
                <a
                  href="#contact"
                  className={`inline-flex items-center gap-2 font-semibold text-sm px-6 py-3 rounded-full cursor-pointer transition-all duration-200 whitespace-nowrap ${
                    highlight
                      ? 'bg-cobalt text-white hover:bg-cobalt/90 shadow-lg shadow-cobalt/20'
                      : 'border border-gray-200 text-deep-slate hover:border-cobalt hover:text-cobalt'
                  }`}
                >
                  {cta}
                  <ArrowRight size={14} />
                </a>
              </div>
            </div>
          ))}
        </div>

        <p className="text-deep-slate/40 text-sm mt-8">
          All prices are starting points — final cost depends on scope.{' '}
          <a href="#contact" className="text-cobalt hover:underline cursor-pointer">
            Not sure which plan? Just ask →
          </a>
        </p>
      </div>
    </section>
  )
}
