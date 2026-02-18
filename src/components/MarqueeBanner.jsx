import { useState } from 'react'

const TECH = [
    { name: 'Laravel', icon: 'fa-brands fa-laravel', color: '#FF2D20' },
    { name: 'Python', icon: 'fa-brands fa-python', color: '#3776AB' },
    { name: 'React', icon: 'fa-brands fa-react', color: '#61DAFB' },
    { name: 'JavaScript', icon: 'fa-brands fa-js', color: '#F7DF1E' },
    { name: 'Vue.js', icon: 'fa-brands fa-vuejs', color: '#4FC08D' },
    { name: 'Git', icon: 'fa-brands fa-git-alt', color: '#F05032' },
    { name: 'GitHub', icon: 'fa-brands fa-github', color: '#FAFAFA' },
    { name: 'Flutter', icon: 'fa-solid fa-mobile-screen', color: '#02569B' },
    { name: 'Django', icon: 'fa-brands fa-python', color: '#44B78B' },
    { name: 'Bootstrap', icon: 'fa-brands fa-bootstrap', color: '#7952B3' },
    { name: 'HTML', icon: 'fa-brands fa-html5', color: '#E34F26' },
    { name: 'CSS', icon: 'fa-brands fa-css3-alt', color: '#1572B6' },
    { name: 'Java', icon: 'fa-brands fa-java', color: '#ED8B00' },
    { name: 'Firebase', icon: 'fa-solid fa-fire', color: '#FFCA28' },
    { name: 'MySQL', icon: 'fa-solid fa-database', color: '#4479A1' },
]

function TechIcon({ tech }) {
    const [hovered, setHovered] = useState(false)

    return (
        <div
            className="flex flex-col items-center gap-2 shrink-0 px-6 cursor-default select-none transition-transform duration-200"
            style={{ transform: hovered ? 'translateY(-4px)' : 'translateY(0)' }}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
        >
            <i
                className={`${tech.icon} text-2xl transition-all duration-300`}
                style={{
                    color: hovered ? tech.color : 'rgba(255, 255, 255, 0.2)',
                    filter: hovered ? `drop-shadow(0 0 8px ${tech.color}60)` : 'none',
                }}
            />
            <span
                className="font-mono text-[0.5rem] tracking-[3px] uppercase font-bold transition-all duration-300 whitespace-nowrap"
                style={{
                    color: hovered ? tech.color : 'rgba(255, 255, 255, 0.15)',
                }}
            >
                {tech.name}
            </span>
        </div>
    )
}

export default function MarqueeBanner() {
    const [paused, setPaused] = useState(false)

    const content = TECH.map((tech, i) => (
        <TechIcon key={i} tech={tech} />
    ))

    return (
        <div
            className="relative overflow-hidden py-6 border-y-4 border-accent bg-dark-2"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
        >
            {/* Scanline effect */}
            <div className="absolute inset-0 pointer-events-none opacity-10"
                style={{
                    background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,92,0,0.1) 2px, rgba(255,92,0,0.1) 4px)'
                }} />
            <div
                className="flex gap-4"
                style={{
                    animation: 'marquee 30s linear infinite',
                    animationPlayState: paused ? 'paused' : 'running',
                    width: 'max-content',
                }}
            >
                {content}
                {content}
            </div>
        </div>
    )
}
