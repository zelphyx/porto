import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import Loader from './components/Loader'
import Navbar from './components/Navbar'
import Hero from './components/HeroSection'
import MarqueeBanner from './components/MarqueeBanner'
import About from './components/AboutSection'
import Journey from './components/JourneySection'
import Projects from './components/ProjectsSection'
import Contact from './components/ContactSection'
import Footer from './components/Footer'

gsap.registerPlugin(ScrollTrigger)

function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    const pos = { x: 0, y: 0 }
    const mouse = { x: 0, y: 0 }

    const move = (e) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
      gsap.to(dot, { x: mouse.x, y: mouse.y, duration: 0.1 })
    }

    let animId
    const tick = () => {
      pos.x += (mouse.x - pos.x) * 0.15
      pos.y += (mouse.y - pos.y) * 0.15
      ring.style.left = pos.x + 'px'
      ring.style.top = pos.y + 'px'
      animId = requestAnimationFrame(tick)
    }

    const onEnter = () => {
      dot.classList.add('hovering')
      ring.classList.add('hovering')
    }
    const onLeave = () => {
      dot.classList.remove('hovering')
      ring.classList.remove('hovering')
    }

    window.addEventListener('mousemove', move)
    animId = requestAnimationFrame(tick)

    const interactives = document.querySelectorAll('a, button, [data-hover]')
    interactives.forEach(el => {
      el.addEventListener('mouseenter', onEnter)
      el.addEventListener('mouseleave', onLeave)
    })

    return () => {
      window.removeEventListener('mousemove', move)
      cancelAnimationFrame(animId)
      interactives.forEach(el => {
        el.removeEventListener('mouseenter', onEnter)
        el.removeEventListener('mouseleave', onLeave)
      })
    }
  }, [])

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  )
}

export default function App() {
  const [loading, setLoading] = useState(true)
  const [active, setActive] = useState('about')
  const mainRef = useRef(null)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 2600)
    return () => clearTimeout(t)
  }, [])

  // Section observer for nav highlighting
  useEffect(() => {
    if (loading) return
    const ids = ['about', 'journey', 'projects', 'contact']
    const observers = ids.map(id => {
      const el = document.getElementById(id)
      if (!el) return null
      const obs = new IntersectionObserver(
        ([e]) => { if (e.isIntersecting) setActive(id) },
        { threshold: 0.2, rootMargin: '-80px 0px 0px 0px' }
      )
      obs.observe(el)
      return { obs, el }
    })
    return () => observers.forEach(o => o?.obs.unobserve(o.el))
  }, [loading])

  // Global GSAP scroll animations
  useEffect(() => {
    if (loading) return

    const ctx = gsap.context(() => {
      // Fade up
      gsap.utils.toArray('[data-scroll="fade-up"]').forEach(el => {
        gsap.fromTo(el,
          { opacity: 0, y: 60 },
          {
            opacity: 1, y: 0, duration: 1, ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' }
          }
        )
      })

      // Fade in
      gsap.utils.toArray('[data-scroll="fade"]').forEach(el => {
        gsap.fromTo(el,
          { opacity: 0 },
          {
            opacity: 1, duration: 1, ease: 'power2.out',
            scrollTrigger: { trigger: el, start: 'top 88%' }
          }
        )
      })

      // Scale up
      gsap.utils.toArray('[data-scroll="scale"]').forEach(el => {
        gsap.fromTo(el,
          { opacity: 0, scale: 0.9 },
          {
            opacity: 1, scale: 1, duration: 0.8, ease: 'back.out(1.5)',
            scrollTrigger: { trigger: el, start: 'top 85%' }
          }
        )
      })

      // Stagger children
      gsap.utils.toArray('[data-scroll="stagger"]').forEach(parent => {
        gsap.fromTo(parent.children,
          { opacity: 0, y: 30 },
          {
            opacity: 1, y: 0, stagger: 0.08, duration: 0.7, ease: 'power2.out',
            scrollTrigger: { trigger: parent, start: 'top 82%' }
          }
        )
      })

      // Line draw
      gsap.utils.toArray('[data-scroll="line"]').forEach(el => {
        gsap.fromTo(el,
          { scaleX: 0 },
          {
            scaleX: 1, duration: 1.2, ease: 'power3.inOut',
            scrollTrigger: { trigger: el, start: 'top 90%' }
          }
        )
      })

      // Slide from left
      gsap.utils.toArray('[data-scroll="slide-left"]').forEach(el => {
        gsap.fromTo(el,
          { opacity: 0, x: -60 },
          {
            opacity: 1, x: 0, duration: 0.9, ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 85%' }
          }
        )
      })

      // Slide from right
      gsap.utils.toArray('[data-scroll="slide-right"]').forEach(el => {
        gsap.fromTo(el,
          { opacity: 0, x: 60 },
          {
            opacity: 1, x: 0, duration: 0.9, ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 85%' }
          }
        )
      })

    }, mainRef)

    return () => ctx.revert()
  }, [loading])

  const navigate = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  if (loading) return <Loader />

  return (
    <div ref={mainRef} className="noise cursor-none max-md:cursor-auto">
      <CustomCursor />
      <Navbar active={active} onNavigate={navigate} />
      <Hero />
      <MarqueeBanner />
      <About />
      <Journey />
      <Projects />
      <Contact />
      <Footer />
    </div>
  )
}
