import { Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Sarah Connolly',
    role: 'Founder, Bloom Botanics',
    quote:
      "MóC Up Solutions completely transformed our online presence. The new site looks stunning and our conversion rate has gone up by over 40%. Couldn't recommend them more highly.",
    initials: 'SC',
    color: 'bg-cobalt',
  },
  {
    name: 'James Harrington',
    role: 'Managing Partner, NorthLight Law',
    quote:
      'Professional, responsive, and genuinely invested in our success. They delivered a polished website with a client portal that has saved us hours every week.',
    initials: 'JH',
    color: 'bg-deep-slate',
  },
  {
    name: 'Ciara Murphy',
    role: 'CEO, Harbour Events',
    quote:
      'The team understood our business immediately. The SEO strategy they built has tripled our organic traffic in six months. Exceptional value and expertise.',
    initials: 'CM',
    color: 'bg-cobalt',
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-pad bg-ice">
      <div className="container-max">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-cobalt text-sm font-semibold uppercase tracking-widest">
            Testimonials
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-deep-slate mt-3 mb-5">
            What Our Clients Say
          </h2>
          <p className="text-deep-slate/60 text-lg leading-relaxed">
            We measure success by the results we deliver for the people we work with.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map(({ name, role, quote, initials, color }) => (
            <div
              key={name}
              className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-md hover:border-cobalt/20 transition-all duration-300"
            >
              <Quote size={28} className="text-cobalt/30 mb-5" />
              <p className="text-deep-slate/70 leading-relaxed text-sm mb-8">
                &ldquo;{quote}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-full ${color} flex items-center justify-center text-white text-sm font-bold shrink-0`}
                >
                  {initials}
                </div>
                <div>
                  <div className="font-semibold text-deep-slate text-sm">{name}</div>
                  <div className="text-deep-slate/40 text-xs">{role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
