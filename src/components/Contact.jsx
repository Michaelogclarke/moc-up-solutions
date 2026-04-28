import { useState } from 'react'
import { Send, MapPin, Mail, Clock } from 'lucide-react'

const info = [
  { icon: Mail, label: 'Email', value: 'hello@mocupsolutions.com' },
  { icon: MapPin, label: 'Location', value: 'Dublin, Ireland' },
  { icon: Clock, label: 'Response time', value: 'Within 24 hours' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', project: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section id="contact" className="section-pad bg-ice">
      <div className="container-max">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <div>
            <span className="text-cobalt text-sm font-semibold uppercase tracking-widest">
              Contact
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-deep-slate mt-3 mb-5 leading-tight">
              Let&apos;s Build Something
              <br />
              <span className="text-cobalt">Great Together</span>
            </h2>
            <p className="text-deep-slate/60 text-lg leading-relaxed mb-10">
              Tell us about your project and we&apos;ll get back to you within 24
              hours with ideas and next steps.
            </p>

            <div className="space-y-5">
              {info.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-cobalt/10 flex items-center justify-center shrink-0">
                    <Icon size={18} className="text-cobalt" />
                  </div>
                  <div>
                    <div className="text-xs text-deep-slate/40 font-medium uppercase tracking-wide">
                      {label}
                    </div>
                    <div className="text-deep-slate font-medium text-sm mt-0.5">
                      {value}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right */}
          <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
            {sent ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 rounded-full bg-cobalt/10 flex items-center justify-center mx-auto mb-4">
                  <Send size={24} className="text-cobalt" />
                </div>
                <h3 className="text-xl font-bold text-deep-slate mb-2">
                  Message Sent!
                </h3>
                <p className="text-deep-slate/60 text-sm">
                  Thanks for reaching out. We&apos;ll be in touch within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-deep-slate mb-1.5"
                    >
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-gray-200 bg-ice px-4 py-3 text-sm text-deep-slate placeholder:text-deep-slate/30 focus:outline-none focus:border-cobalt focus:ring-2 focus:ring-cobalt/10 transition-colors duration-200"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-deep-slate mb-1.5"
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-gray-200 bg-ice px-4 py-3 text-sm text-deep-slate placeholder:text-deep-slate/30 focus:outline-none focus:border-cobalt focus:ring-2 focus:ring-cobalt/10 transition-colors duration-200"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="project"
                    className="block text-sm font-medium text-deep-slate mb-1.5"
                  >
                    Project Type
                  </label>
                  <select
                    id="project"
                    name="project"
                    value={form.project}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-gray-200 bg-ice px-4 py-3 text-sm text-deep-slate focus:outline-none focus:border-cobalt focus:ring-2 focus:ring-cobalt/10 transition-colors duration-200 cursor-pointer appearance-none"
                  >
                    <option value="">Select a service...</option>
                    <option>Web Design & Development</option>
                    <option>Brand Identity</option>
                    <option>Digital Strategy</option>
                    <option>Custom Development</option>
                    <option>SEO & Content</option>
                    <option>UI/UX Design</option>
                    <option>Full-Service Package</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-deep-slate mb-1.5"
                  >
                    Tell us about your project
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    value={form.message}
                    onChange={handleChange}
                    placeholder="What are you building? What are your goals?"
                    className="w-full rounded-xl border border-gray-200 bg-ice px-4 py-3 text-sm text-deep-slate placeholder:text-deep-slate/30 focus:outline-none focus:border-cobalt focus:ring-2 focus:ring-cobalt/10 transition-colors duration-200 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 bg-cobalt text-white font-semibold py-3.5 rounded-full hover:bg-cobalt/90 transition-colors duration-200 shadow-lg shadow-cobalt/30 cursor-pointer"
                >
                  Send Message
                  <Send size={16} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
