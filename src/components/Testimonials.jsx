import { Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Sarah Connolly',
    role: 'Founder, Bloom Botanics',
    quote:
      "Working with MóC Up Solutions was great from start to finish. They were easy to deal with, understood what we needed, and delivered a site we're really proud of.",
    initials: 'SC',
    color: 'bg-cobalt',
  },
  {
    name: 'James Harrington',
    role: 'Managing Partner, NorthLight Law',
    quote:
      'Really impressed with the professionalism for such a new agency. They kept us informed throughout and the final website was exactly what we were looking for.',
    initials: 'JH',
    color: 'bg-deep-slate',
  },
  {
    name: 'Ciara Murphy',
    role: 'CEO, Harbour Events',
    quote:
      'Straightforward to work with and genuinely passionate about what they do. You can tell they care about the outcome, not just getting the job done.',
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
            Early days, but already building relationships we&apos;re proud of.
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
