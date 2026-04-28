import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'

const projects = [
  {
    title: 'Apex Fitness',
    category: 'Brand & Web Design',
    year: '2024',
    description:
      'Complete brand overhaul and high-conversion website for a premium gym chain. New identity drove a 40% increase in membership enquiries within 3 months.',
    tags: ['Branding', 'React', 'SEO'],
    bg: '#0d0f14',
    highlight: '#2E5BFF',
  },
  {
    title: 'NorthLight Law',
    category: 'Web Development',
    year: '2024',
    description:
      'Professional website with a secure client portal and headless CMS for a Dublin law firm. Reduced admin overhead by 6 hours per week.',
    tags: ['Next.js', 'CMS', 'UX Design'],
    bg: '#0d1117',
    highlight: '#00F5FF',
  },
  {
    title: 'Bloom Botanics',
    category: 'E-commerce & Brand',
    year: '2023',
    description:
      'End-to-end e-commerce and full visual identity for a sustainable plant brand. Launched to €45k revenue within the first quarter.',
    tags: ['Shopify', 'Branding', 'UI/UX'],
    bg: '#0a1a0d',
    highlight: '#00F5FF',
  },
  {
    title: 'Harbour Events',
    category: 'Digital Strategy & Web',
    year: '2023',
    description:
      'SEO-led content strategy and a custom event booking platform for a Dublin hospitality group. Organic traffic tripled in 6 months.',
    tags: ['Strategy', 'SEO', 'Development'],
    bg: '#130d0d',
    highlight: '#2E5BFF',
  },
]

const N = projects.length

export default function Work() {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)
  const rafRef = useRef(null)
  const targetRef = useRef(0)   // target vw offset
  const currentRef = useRef(0)  // animated vw offset
  const [displayProgress, setDisplayProgress] = useState(0) // 0–1, for pills

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const onScroll = () => {
      const rect = section.getBoundingClientRect()
      const scrolled = -rect.top
      if (scrolled < 0) { targetRef.current = 0; return }
      const maxScroll = section.scrollHeight - window.innerHeight
      const p = Math.min(scrolled / maxScroll, 1)
      // target offset in vw: 0 → (N-1)*100vw
      targetRef.current = p * (N - 1) * 100
    }

    const animate = () => {
      const target = targetRef.current
      const current = currentRef.current
      // Lerp — factor 0.1 gives a smooth lag feel
      const next = current + (target - current) * 0.1

      currentRef.current = next

      if (trackRef.current) {
        trackRef.current.style.transform = `translateX(-${next}vw)`
      }

      // Progress 0–1 for pill highlights
      const p = next / ((N - 1) * 100)
      setDisplayProgress(Math.max(0, Math.min(p, 1)))

      rafRef.current = requestAnimationFrame(animate)
    }

    rafRef.current = requestAnimationFrame(animate)
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(rafRef.current)
    }
  }, [])

  const activeIndex = Math.round(displayProgress * (N - 1))

  return (
    // Section height drives how many "scroll screens" each slide gets
    <section
      id="work"
      ref={sectionRef}
      style={{ height: `${N * 100}vh` }}
      className="relative"
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* Sliding track — N slides wide, each 100vw */}
        <div
          ref={trackRef}
          className="flex h-full"
          style={{ width: `${N * 100}vw`, willChange: 'transform' }}
        >
          {projects.map(({ title, category, year, description, tags, bg, highlight }) => (
            <div
              key={title}
              className="relative flex flex-col justify-end px-8 md:px-16 lg:px-24 pb-20"
              style={{ width: '100vw', background: bg }}
            >
              {/* Top bar */}
              <div className="absolute top-8 left-8 md:left-16 lg:left-24 flex items-center gap-3">
                <span
                  className="text-xs font-bold tracking-widest uppercase"
                  style={{ color: highlight }}
                >
                  Our Work
                </span>
                <span className="w-6 h-px" style={{ background: highlight }} />
              </div>
              <div className="absolute top-8 right-8 md:right-16 lg:right-24 text-white/20 text-sm tabular-nums">
                {year}
              </div>

              {/* Content */}
              <div className="max-w-3xl">
                <p
                  className="text-xs font-semibold uppercase tracking-widest mb-4"
                  style={{ color: highlight }}
                >
                  {category}
                </p>
                <h2 className="text-5xl sm:text-6xl md:text-7xl font-black text-white leading-[0.95] tracking-tight mb-6">
                  {title}
                </h2>
                <p className="text-white/40 text-base md:text-lg leading-relaxed max-w-lg mb-8">
                  {description}
                </p>
                <div className="flex items-center gap-3 flex-wrap">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-medium px-3 py-1.5 rounded-full border"
                      style={{ borderColor: `${highlight}55`, color: highlight }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Arrow */}
              <div
                className="absolute bottom-20 right-8 md:right-16 lg:right-24 w-11 h-11 rounded-full border flex items-center justify-center cursor-pointer hover:scale-110 transition-transform duration-200"
                style={{ borderColor: `${highlight}44` }}
              >
                <ArrowUpRight size={16} style={{ color: highlight }} />
              </div>

              {/* Pill indicators */}
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2">
                {projects.map((p, i) => (
                  <div
                    key={p.title}
                    className="rounded-full transition-all duration-300"
                    style={{
                      width: i === activeIndex ? '24px' : '6px',
                      height: '6px',
                      background:
                        i === activeIndex ? highlight : 'rgba(255,255,255,0.15)',
                    }}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
