import { useState, useEffect } from 'react'

const LINKS = [
    { id: 'about', label: 'About', num: '01' },
    { id: 'journey', label: 'Journey', num: '02' },
    { id: 'projects', label: 'Projects', num: '03' },
    { id: 'contact', label: 'Contact', num: '04' },
]

export default function Navbar({ active, onNavigate }) {
    const [scrolled, setScrolled] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)

    useEffect(() => {
        const fn = () => setScrolled(window.scrollY > 80)
        window.addEventListener('scroll', fn, { passive: true })
        return () => window.removeEventListener('scroll', fn)
    }, [])

    return (
        <>
            <nav className={`fixed top-0 left-0 right-0 z-[500] transition-all duration-300 
                ${scrolled ? 'bg-dark/95 backdrop-blur-sm border-b-3 border-accent' : 'border-b-2 border-transparent'}`}>
                <div className="max-w-[1100px] w-full mx-auto flex items-center justify-between px-6 sm:px-10 lg:px-20 xl:px-28 py-5 max-md:py-4">
                    {/* Logo */}
                    <button
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                        className="font-mono text-xl font-bold cursor-pointer group relative"
                        data-hover
                    >
                        <span className="text-dark bg-accent px-2 py-1 inline-block group-hover:bg-brutal-yellow transition-colors duration-200">IR</span>
                        <span className="text-accent text-2xl font-black ml-0.5">.</span>
                    </button>

                    {/* Desktop nav */}
                    <div className="flex items-center gap-1 max-md:hidden">
                        {LINKS.map(l => (
                            <button
                                key={l.id}
                                onClick={() => onNavigate(l.id)}
                                data-hover
                                className={`relative font-mono text-[0.7rem] tracking-[2px] uppercase cursor-pointer 
                                    transition-all duration-200 px-4 py-2 border-2
                                    ${active === l.id
                                        ? 'text-dark bg-accent border-accent font-bold'
                                        : 'text-muted border-transparent hover:border-accent hover:text-accent'}`}
                            >
                                <span className="text-[0.55rem] mr-1 opacity-50">{l.num}/</span>
                                {l.label}
                            </button>
                        ))}
                    </div>

                    {/* Mobile hamburger */}
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="hidden max-md:flex flex-col gap-[6px] cursor-pointer group p-2 border-2 border-accent"
                        data-hover
                    >
                        <span className={`block w-6 h-[2px] bg-accent transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-[8px]' : ''}`} />
                        <span className={`block w-4 h-[2px] bg-accent transition-all duration-300 ${menuOpen ? 'opacity-0 scale-0' : ''}`} />
                        <span className={`block w-6 h-[2px] bg-accent transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-[8px]' : ''}`} />
                    </button>
                </div>
            </nav>

            {/* Mobile menu overlay */}
            <div className={`fixed inset-0 z-[490] bg-dark/98 transition-all duration-300 flex items-center justify-center
                ${menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
                <div className="flex flex-col items-center gap-3">
                    {LINKS.map((l, i) => (
                        <button
                            key={l.id}
                            onClick={() => { onNavigate(l.id); setMenuOpen(false) }}
                            className={`font-mono text-2xl font-bold tracking-[4px] uppercase cursor-pointer 
                                transition-all duration-200 px-8 py-4 border-3
                                ${active === l.id
                                    ? 'text-dark bg-accent border-accent'
                                    : 'text-white border-border hover:border-accent hover:text-accent'}`}
                            style={{ transitionDelay: menuOpen ? `${i * 60}ms` : '0ms' }}
                        >
                            <span className="text-sm mr-3 opacity-40">{l.num}/</span>
                            {l.label}
                        </button>
                    ))}
                </div>
            </div>
        </>
    )
}
