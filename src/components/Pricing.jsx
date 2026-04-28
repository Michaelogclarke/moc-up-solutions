import { CheckCircle2, Zap } from 'lucide-react'

const plans = [
  {
    name: 'Starter',
    price: '1,500',
    description: 'Perfect for new businesses that need a strong digital foundation.',
    features: [
      'Up to 5-page website',
      'Mobile-responsive design',
      'Basic SEO setup',
      'Contact form integration',
      '30-day post-launch support',
      'Google Analytics setup',
    ],
    cta: 'Get Started',
    highlight: false,
  },
  {
    name: 'Growth',
    price: '3,500',
    description: 'Ideal for growing businesses ready to invest in a serious online presence.',
    features: [
      'Up to 15-page website',
      'Custom UI/UX design',
      'Full SEO strategy & implementation',
      'CMS integration (Sanity / Contentful)',
      'Performance optimisation',
      '60-day post-launch support',
      'Analytics dashboard setup',
    ],
    cta: 'Most Popular',
    highlight: true,
  },
  {
    name: 'Scale',
    price: 'Custom',
    description: 'Full-service partnerships for ambitious brands with complex requirements.',
    features: [
      'Unlimited pages & scope',
      'Full brand identity design',
      'Custom web application development',
      'Dedicated project manager',
      'Ongoing retainer options',
      'Priority support',
      'Monthly strategy sessions',
    ],
    cta: 'Talk to Us',
    highlight: false,
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="section-pad bg-white">
      <div className="container-max">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-cobalt text-sm font-semibold uppercase tracking-widest">
            Pricing
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-deep-slate mt-3 mb-5">
            Transparent Pricing
          </h2>
          <p className="text-deep-slate/60 text-lg leading-relaxed">
            No hidden fees, no surprises. Clear packages built around real business
            needs — or we&apos;ll scope something bespoke.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {plans.map(({ name, price, description, features, cta, highlight }) => (
            <div
              key={name}
              className={`relative rounded-2xl p-8 flex flex-col ${
                highlight
                  ? 'bg-cobalt text-white shadow-2xl shadow-cobalt/30 scale-[1.02]'
                  : 'bg-ice border border-gray-100'
              }`}
            >
              {highlight && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1.5 bg-spark text-deep-slate text-xs font-bold px-4 py-1.5 rounded-full shadow-lg">
                    <Zap size={12} />
                    Most Popular
                  </span>
                </div>
              )}

              <div className="mb-6">
                <div
                  className={`text-sm font-semibold uppercase tracking-widest mb-2 ${
                    highlight ? 'text-spark' : 'text-cobalt'
                  }`}
                >
                  {name}
                </div>
                <div className="flex items-end gap-1 mb-3">
                  {price !== 'Custom' && (
                    <span className={`text-lg font-medium ${highlight ? 'text-white/70' : 'text-deep-slate/50'}`}>
                      €
                    </span>
                  )}
                  <span
                    className={`text-4xl font-black ${
                      highlight ? 'text-white' : 'text-deep-slate'
                    }`}
                  >
                    {price}
                  </span>
                  {price !== 'Custom' && (
                    <span className={`text-sm mb-1 ${highlight ? 'text-white/60' : 'text-deep-slate/40'}`}>
                      /project
                    </span>
                  )}
                </div>
                <p
                  className={`text-sm leading-relaxed ${
                    highlight ? 'text-white/70' : 'text-deep-slate/60'
                  }`}
                >
                  {description}
                </p>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <CheckCircle2
                      size={16}
                      className={`mt-0.5 shrink-0 ${highlight ? 'text-spark' : 'text-cobalt'}`}
                    />
                    <span
                      className={`text-sm ${
                        highlight ? 'text-white/80' : 'text-deep-slate/70'
                      }`}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`w-full text-center font-semibold py-3.5 rounded-full transition-all duration-200 cursor-pointer text-sm ${
                  highlight
                    ? 'bg-white text-cobalt hover:bg-white/90'
                    : 'bg-cobalt text-white hover:bg-cobalt/90 shadow-lg shadow-cobalt/20'
                }`}
              >
                {cta}
              </a>
            </div>
          ))}
        </div>

        <p className="text-center text-deep-slate/40 text-sm mt-8">
          All prices are starting rates. Final pricing depends on project scope.{' '}
          <a href="#contact" className="text-cobalt hover:underline cursor-pointer">
            Get a custom quote →
          </a>
        </p>
      </div>
    </section>
  )
}
