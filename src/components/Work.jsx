import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'

const projects = [
  {
    title: 'Just Cakes Bakery',
    category: 'Web Design',
    year: '2025',
    description:
      'Website for an allergy-friendly bakery in Ballykelly. Built to clearly communicate their specialism — cakes for people who can\'t eat cake — and make it easy to get in touch.',
    tags: ['Web Design', 'Small Business', 'SEO'],
    bg: '#0d0f14',
    screenshot: 'https://s0.wp.com/mshots/v1/https%3A%2F%2Fwww.justcakesbakery.com%2F?w=1920&h=1080',
    highlight: '#2E5BFF',
    url: 'https://www.justcakesbakery.com',
  },
  {
    title: 'NorthLight Law',
    category: 'Web Development',
    year: '2024',
    description:
      'Clean, professional website with a simple client intake form for a Dublin law firm. Built to build trust and convert visitors into enquiries.',
    tags: ['Next.js', 'CMS', 'UX Design'],
    bg: '#0d1117',
    highlight: '#00F5FF',
  },
  {
    title: 'Bloom Botanics',
    category: 'E-commerce & Brand',
    year: '2023',
    description:
      'E-commerce store and visual identity for a sustainable plant brand. Focused on clean design that reflects the brand values and makes buying easy.',
    tags: ['Shopify', 'Branding', 'UI/UX'],
    bg: '#0a1a0d',
    highlight: '#00F5FF',
  },
  {
    title: 'Harbour Events',
    category: 'Digital Strategy & Web',
    year: '2023',
    description:
      'Website and basic SEO setup for a Dublin events company. Simple, fast, and built to be found — helping them get more bookings from search.',
    tags: ['Strategy', 'SEO', 'Development'],
    bg: '#130d0d',
    highlight: '#2E5BFF',
  },
]

const N = projects.length

function Slide({ title, category, year, description, tags, bg, highlight, url, screenshot, activeIndex, index }) {
  const slideStyle = {
    background: bg,
    ...(screenshot && {
      backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.92) 40%, rgba(0,0,0,0.55) 70%, rgba(0,0,0,0.4) 100%), url(${screenshot})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center top',
    }),
  }

  return (
    <div
      className="relative flex flex-col justify-end px-6 md:px-16 lg:px-24 pb-16 md:pb-20 h-full"
      style={slideStyle}
    >
      {/* Top bar */}
      <div className="absolute top-6 md:top-8 left-6 md:left-16 lg:left-24 flex items-center gap-3">
        <span className="text-xs font-bold tracking-widest uppercase" style={{ color: highlight }}>
          Our Work
        </span>
        <span className="w-6 h-px" style={{ background: highlight }} />
      </div>
      <div className="absolute top-6 md:top-8 right-6 md:right-16 lg:right-24 text-white/20 text-sm tabular-nums">
        {year}
      </div>

      {/* Content */}
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-widest mb-3 md:mb-4" style={{ color: highlight }}>
          {category}
        </p>
        <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white leading-[0.95] tracking-tight mb-4 md:mb-6">
          {title}
        </h2>
        <p className="text-white/40 text-sm md:text-lg leading-relaxed max-w-lg mb-6 md:mb-8">
          {description}
        </p>
        <div className="flex items-center gap-2 md:gap-3 flex-wrap">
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
      {url ? (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-16 md:bottom-20 right-6 md:right-16 lg:right-24 w-11 h-11 rounded-full border flex items-center justify-center cursor-pointer hover:scale-110 transition-transform duration-200"
          style={{ borderColor: `${highlight}44` }}
        >
          <ArrowUpRight size={16} style={{ color: highlight }} />
        </a>
      ) : (
        <div
          className="absolute bottom-16 md:bottom-20 right-6 md:right-16 lg:right-24 w-11 h-11 rounded-full border flex items-center justify-center"
          style={{ borderColor: `${highlight}44` }}
        >
          <ArrowUpRight size={16} style={{ color: highlight }} />
        </div>
      )}

      {/* Pills */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2">
        {projects.map((p, i) => (
          <div
            key={p.title}
            className="rounded-full transition-all duration-300"
            style={{
              width: i === activeIndex ? '24px' : '6px',
              height: '6px',
              background: i === activeIndex ? highlight : 'rgba(255,255,255,0.15)',
            }}
          />
        ))}
      </div>
    </div>
  )
}

// ─── Desktop: scroll-jacked horizontal ───────────────────────────────────────
function DesktopWork() {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)
  const rafRef = useRef(null)
  const targetRef = useRef(0)
  const currentRef = useRef(0)
  const [displayProgress, setDisplayProgress] = useState(0)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const onScroll = () => {
      const rect = section.getBoundingClientRect()
      const scrolled = -rect.top
      if (scrolled < 0) { targetRef.current = 0; return }
      const maxScroll = section.scrollHeight - window.innerHeight
      const p = Math.min(scrolled / maxScroll, 1)
      targetRef.current = p * (N - 1) * 100
    }

    const animate = () => {
      const next = currentRef.current + (targetRef.current - currentRef.current) * 0.1
      currentRef.current = next
      if (trackRef.current) {
        trackRef.current.style.transform = `translateX(-${next}vw)`
      }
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
    <section ref={sectionRef} style={{ height: `${N * 100}vh` }} className="relative">
      <div className="sticky top-0 h-screen overflow-hidden">
        <div
          ref={trackRef}
          className="flex h-full"
          style={{ width: `${N * 100}vw`, willChange: 'transform' }}
        >
          {projects.map((p, i) => (
            <div key={p.title} style={{ width: '100vw', height: '100%' }}>
              <Slide {...p} activeIndex={activeIndex} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Mobile: native horizontal swipe with scroll-snap ────────────────────────
function MobileWork() {
  const trackRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const onScroll = () => {
      const idx = Math.round(track.scrollLeft / track.offsetWidth)
      setActiveIndex(idx)
    }
    track.addEventListener('scroll', onScroll, { passive: true })
    return () => track.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section id="work-mobile" className="relative h-screen">
      <div
        ref={trackRef}
        className="flex h-full overflow-x-scroll"
        style={{
          scrollSnapType: 'x mandatory',
          WebkitOverflowScrolling: 'touch',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        }}
      >
        {projects.map((p, i) => (
          <div
            key={p.title}
            className="h-full shrink-0"
            style={{ width: '100vw', scrollSnapAlign: 'start' }}
          >
            <Slide {...p} activeIndex={activeIndex} index={i} />
          </div>
        ))}
      </div>
    </section>
  )
}

// ─── Exported component — renders the right version per breakpoint ────────────
export default function Work() {
  return (
    <>
      {/* Mobile swipe — hidden on md+ */}
      <div id="work" className="block md:hidden">
        <MobileWork />
      </div>
      {/* Desktop scroll-jack — hidden below md */}
      <div className="hidden md:block">
        <DesktopWork />
      </div>
    </>
  )
}
