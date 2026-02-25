import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

export default function Hero() {
    const container = useRef(null)
    const [typedText, setTypedText] = useState('')
    const fullText = '> Hello World_'

    // Typewriter
    useEffect(() => {
        let i = 0
        const interval = setInterval(() => {
            if (i <= fullText.length) {
                setTypedText(fullText.slice(0, i))
                i++
            } else {
                clearInterval(interval)
            }
        }, 80)
        return () => clearInterval(interval)
    }, [])

    // GSAP entrance
    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })

            tl.fromTo('.hero-greeting', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, 0.2)
                .fromTo('.hero-name-1', { y: 100, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2 }, 0.4)
                .fromTo('.hero-name-2', { y: 100, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2 }, 0.55)
                .fromTo('.hero-role', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, 0.9)
                .fromTo('.hero-desc', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, 1.05)
                .fromTo('.hero-cta', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, 1.2)
                .fromTo('.hero-social a', { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, stagger: 0.1, duration: 0.5, ease: 'back.out(2)' }, 1.1)
                .fromTo('.hero-scroll-indicator', { opacity: 0 }, { opacity: 1, duration: 0.5 }, 1.6)
        }, container)
        return () => ctx.revert()
    }, [])

    return (
        <section ref={container} className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Grid background */}
            <div className="absolute inset-0 opacity-[0.04]" style={{
                backgroundImage: `
                    linear-gradient(var(--color-accent) 1px, transparent 1px),
                    linear-gradient(90deg, var(--color-accent) 1px, transparent 1px)`,
                backgroundSize: '60px 60px'
            }} />

            {/* Big decorative text */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none">
                <span className="font-mono text-[20vw] font-bold text-white/[0.02] leading-none tracking-tighter whitespace-nowrap">
                    DEV
                </span>
            </div>

            <div className="relative z-10 text-center px-6 max-w-[900px] mx-auto pt-24 pb-32">
                {/* Typed greeting */}
                <div className="hero-greeting mb-8">
                    <span className="font-mono text-sm text-accent tracking-wider inline-block bg-dark-2 border-2 border-accent px-4 py-2">
                        {typedText}
                        <span className="ml-0.5 text-brutal-yellow" style={{ animation: 'blink 0.8s step-end infinite' }}>█</span>
                    </span>
                </div>

                {/* Name */}
                <div className="overflow-hidden">
                    <h1 className="hero-name-1 font-mono font-bold text-white leading-[0.95] tracking-[-0.02em] uppercase"
                        style={{ fontSize: 'clamp(3.5rem, 10vw, 8rem)' }}>
                        ILHAMI
                    </h1>
                </div>
                <div className="overflow-hidden mb-6">
                    <h1 className="hero-name-2 font-mono font-bold leading-[0.95] tracking-[-0.02em] uppercase relative inline-block"
                        style={{ fontSize: 'clamp(3.5rem, 10vw, 8rem)' }}>
                        <span className="text-accent">RIZQY</span>
                        {/* Glitch layers */}
                        <span className="absolute inset-0 text-brutal-yellow opacity-0 hover:opacity-100"
                            style={{ animation: 'glitch-1 3s infinite', animationDelay: '0.5s' }}
                            aria-hidden="true">RIZQY</span>
                    </h1>
                </div>

                {/* Role badge */}
                <div className="hero-role mb-8 flex justify-center">
                    <span className="font-mono text-xs text-dark bg-accent px-6 py-2.5 tracking-[4px] uppercase font-bold inline-block
                        border-2 border-dark shadow-[4px_4px_0px_var(--color-dark)] max-sm:tracking-[2px] max-sm:text-[0.6rem] max-sm:px-4">
                        Junior Back End Developer
                    </span>
                </div>

                {/* Description */}
                <p className="hero-desc text-muted text-base leading-relaxed max-w-lg mx-auto mb-10 max-sm:text-sm font-mono">
                    Building clean, efficient backends and exploring new technologies.
                    <br className="max-sm:hidden" />
                    Based in <span className="text-accent font-bold border-b-2 border-accent">Jepara, Indonesia</span>.
                </p>

                {/* CTA + Socials */}
                <div className="hero-cta flex items-center justify-center gap-4 mb-6 flex-wrap">
                    <a href="#contact"
                        onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }}
                        data-hover
                        className="group px-8 py-4 bg-accent text-dark font-mono text-xs font-bold tracking-[3px] uppercase
                           border-3 border-dark shadow-[4px_4px_0px_var(--color-dark)]
                           transition-all duration-200 hover:shadow-[6px_6px_0px_var(--color-dark)] hover:translate-x-[-2px] hover:translate-y-[-2px]
                           active:shadow-none active:translate-x-[4px] active:translate-y-[4px]">
                        Get In Touch
                    </a>
                    <a href="#projects"
                        onClick={(e) => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }) }}
                        data-hover
                        className="px-8 py-4 border-3 border-accent text-accent font-mono text-xs tracking-[3px] uppercase font-bold
                           shadow-[4px_4px_0px_var(--color-accent)]
                           transition-all duration-200 hover:bg-accent hover:text-dark hover:shadow-[6px_6px_0px_var(--color-white)]
                           active:shadow-none active:translate-x-[4px] active:translate-y-[4px]">
                        View Work
                    </a>
                </div>

                {/* Social links */}
                <div className="hero-social flex items-center justify-center gap-3 mt-10">
                    {[
                        { href: 'https://github.com/zelphyx', icon: 'fa-brands fa-github', label: 'GitHub' },
                        { href: 'https://linkedin.com/in/ilhamirizqy', icon: 'fa-brands fa-linkedin-in', label: 'LinkedIn' },
                        { href: 'https://instagram.com/rzq_19_', icon: 'fa-brands fa-instagram', label: 'Instagram' },
                    ].map(s => (
                        <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" title={s.label}
                            data-hover
                            className="w-11 h-11 flex items-center justify-center border-2 border-border text-muted text-sm
                               transition-all duration-200 hover:border-accent hover:text-dark hover:bg-accent
                               hover:shadow-[3px_3px_0px_var(--color-white)] hover:translate-x-[-1px] hover:translate-y-[-1px]">
                            <i className={s.icon} />
                        </a>
                    ))}
                </div>
            </div>

            {/* Scroll indicator */}
            <div className="hero-scroll-indicator absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
                <span className="font-mono text-[0.55rem] text-accent tracking-[6px] uppercase font-bold">scroll</span>
                <div className="w-[2px] h-10 bg-border relative overflow-hidden">
                    <div className="w-full h-1/2 bg-accent absolute" style={{ animation: 'float 1.5s ease-in-out infinite' }} />
                </div>
            </div>

            {/* Corner decorations — brutalist */}
            <div className="absolute top-8 left-10 font-mono text-[0.6rem] text-accent tracking-[4px] uppercase font-bold max-md:hidden">
                {'[ PORTFOLIO 2026 ]'}
            </div>
            <div className="absolute top-8 right-10 font-mono text-[0.6rem] text-accent tracking-[4px] max-md:hidden">
                <span className="bg-accent text-dark px-2 py-1 font-bold">v3.0</span>
            </div>

            {/* Bottom border */}
            <div className="absolute bottom-0 left-0 right-0 h-[4px] bg-accent" />
        </section>
    )
}
