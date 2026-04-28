const services = [
  {
    num: '01',
    title: 'Web Design & Development',
    description:
      'Responsive, performance-first websites built for conversion. From marketing sites to full web apps.',
  },
  {
    num: '02',
    title: 'Brand Identity',
    description:
      'Logo, visual language, and brand guidelines that make you stand out and stay consistent.',
  },
  {
    num: '03',
    title: 'Digital Strategy',
    description:
      'Roadmaps that connect your online presence to real business outcomes — from discovery to launch.',
  },
  {
    num: '04',
    title: 'Custom Development',
    description:
      'Bespoke applications, CMS builds, and API integrations tailored to your exact workflow.',
  },
  {
    num: '05',
    title: 'SEO & Content',
    description:
      'Organic growth through technical SEO, content strategy, and copy that ranks and converts.',
  },
  {
    num: '06',
    title: 'UI/UX Design',
    description:
      'Wireframes, user flows, and polished interfaces that make complex things feel simple.',
  },
]

export default function Services() {
  return (
    <section id="services" className="bg-white">
      {/* Header row */}
      <div className="container-max px-6 md:px-12 lg:px-24 pt-24 pb-12 border-b border-gray-100">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <h2 className="text-4xl md:text-5xl font-black text-deep-slate tracking-tight leading-tight">
            What We Do
          </h2>
          <p className="text-deep-slate/50 text-base leading-relaxed max-w-xs md:text-right">
            Six disciplines. One team. Everything your digital presence needs.
          </p>
        </div>
      </div>

      {/* Service rows */}
      <div className="container-max px-6 md:px-12 lg:px-24">
        {services.map(({ num, title, description }, i) => (
          <div
            key={num}
            className={`group flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-10 py-7 cursor-default transition-all duration-200 ${
              i < services.length - 1 ? 'border-b border-gray-100' : ''
            } hover:border-cobalt/20`}
          >
            <span className="text-xs font-bold text-deep-slate/20 tracking-widest w-6 shrink-0">
              {num}
            </span>
            <h3 className="text-xl md:text-2xl font-bold text-deep-slate group-hover:text-cobalt transition-colors duration-200 flex-1">
              {title}
            </h3>
            <p className="text-deep-slate/50 text-sm leading-relaxed sm:max-w-xs md:max-w-sm lg:max-w-md">
              {description}
            </p>
            <div className="hidden sm:flex w-8 h-8 rounded-full border border-gray-100 group-hover:border-cobalt group-hover:bg-cobalt items-center justify-center transition-all duration-200 shrink-0">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="text-gray-300 group-hover:text-white transition-colors duration-200">
                <path d="M2 7h10M7 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
        ))}
      </div>

      <div className="pb-24" />
    </section>
  )
}
