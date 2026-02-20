import { useState } from 'react'
import SectionHeader from './SectionHeader'

const SKILLS = [
    { name: 'HTML', icon: 'fa-brands fa-html5', cat: 'lang', level: 3 },
    { name: 'CSS', icon: 'fa-brands fa-css3-alt', cat: 'lang', level: 3 },
    { name: 'JavaScript', icon: 'fa-brands fa-js', cat: 'lang', level: 3 },
    { name: 'Python', icon: 'fa-brands fa-python', cat: 'lang', level: 3 },
    { name: 'Laravel', icon: 'fa-brands fa-laravel', cat: 'framework', level: 3 },
    { name: 'Tailwind CSS', icon: 'fa-brands fa-css3', cat: 'framework', level: 3 },
    { name: 'GitHub', icon: 'fa-brands fa-github', cat: 'tools', level: 3 },
    { name: 'Git', icon: 'fa-brands fa-git-alt', cat: 'tools', level: 3 },
    { name: 'Flutter', icon: 'fa-solid fa-mobile-screen', cat: 'framework', level: 2 },
    { name: 'Django', icon: 'fa-brands fa-python', cat: 'framework', level: 2 },
    { name: 'Vue', icon: 'fa-brands fa-vuejs', cat: 'framework', level: 2 },
    { name: 'Bootstrap', icon: 'fa-brands fa-bootstrap', cat: 'framework', level: 2 },
    { name: 'React', icon: 'fa-brands fa-react', cat: 'framework', level: 2 },
    { name: 'Ruby', icon: 'fa-solid fa-gem', cat: 'lang', level: 1 },
    { name: 'Flask', icon: 'fa-brands fa-python', cat: 'framework', level: 1 },
    { name: 'Java', icon: 'fa-brands fa-java', cat: 'lang', level: 1 },
    { name: 'Firebase', icon: 'fa-solid fa-fire', cat: 'tools', level: 1 },
    { name: 'NestJS', icon: 'fa-brands fa-node-js', cat: 'framework', level: 2 },
]

const LEVEL = {
    3: { label: 'ADV', color: 'text-dark bg-accent font-bold border-2 border-dark' },
    2: { label: 'MID', color: 'text-accent bg-accent-dim font-bold border-2 border-accent/30' },
    1: { label: 'NEW', color: 'text-subtle bg-dark-4 border-2 border-border' },
}

const FILTERS = [
    { key: 'all', label: 'All' },
    { key: 'lang', label: 'Languages' },
    { key: 'framework', label: 'Frameworks' },
    { key: 'tools', label: 'Tools' },
]

export default function About() {
    const [filter, setFilter] = useState('all')
    const filtered = filter === 'all' ? SKILLS : SKILLS.filter(s => s.cat === filter)

    return (
        <section id="about" className="py-28 max-sm:py-16 px-6 sm:px-10 lg:px-20 xl:px-28">
            <div className="max-w-[1100px] w-full mx-auto">
                <SectionHeader number="// 01" title="About Me" subtitle="A bit about who I am and what I do" />

                {/* Bio + Stats */}
                <div className="grid grid-cols-[1fr_300px] gap-8 mb-20 max-lg:grid-cols-1">
                    {/* Bio */}
                    <div data-scroll="slide-left">
                        <div className="brutal-card p-8 max-sm:p-6 relative overflow-hidden">
                            {/* Accent bar */}
                            <div className="absolute top-0 left-0 w-2 h-full bg-accent" />
                            <h3 className="font-mono text-lg font-bold mb-4 flex items-center gap-3 uppercase">
                                <span className="text-dark bg-accent w-8 h-8 flex items-center justify-center text-sm">
                                    <i className="fa-solid fa-terminal" />
                                </span>
                                Who am I?
                            </h3>
                            <p className="text-muted leading-[1.9] text-[0.92rem] mb-4 font-mono">
                                I'm an university student at{' '}
                                <span className="text-accent font-bold border-b-2 border-accent">Diponegoro University</span>,
                                currently diving deep into backend development. I love turning complex problems into
                                clean, efficient solutions.
                            </p>
                            <p className="text-muted leading-[1.9] text-[0.92rem] font-mono">
                                When I'm not coding, you'll find me playing video games or reading manhwas.
                                I believe in <span className="text-dark bg-brutal-yellow px-1 font-bold">continuous learning</span> and building
                                things that matter.
                            </p>
                        </div>
                    </div>

                    {/* Stats */}
                    <div data-scroll="slide-right" className="flex flex-col gap-4 max-lg:flex-row max-sm:grid max-sm:grid-cols-3">
                        {[
                            { val: '5+', label: 'Projects', icon: 'fa-solid fa-code' },
                            { val: '3+', label: 'Years', icon: 'fa-solid fa-clock' },
                            { val: '18+', label: 'Skills', icon: 'fa-solid fa-layer-group' },
                        ].map(s => (
                            <div key={s.label} data-hover
                                className="brutal-card-sm flex-1 p-6 text-center cursor-default group">
                                <div className="w-10 h-10 flex items-center justify-center bg-accent-dim text-accent text-lg mb-3 mx-auto
                                    border-2 border-accent/30 group-hover:bg-accent group-hover:text-dark transition-all duration-200">
                                    <i className={s.icon} />
                                </div>
                                <span className="block font-mono text-3xl font-bold text-white group-hover:text-accent transition-colors">{s.val}</span>
                                <span className="font-mono text-[0.6rem] text-subtle tracking-[3px] uppercase mt-1 block">{s.label}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Skills */}
                <div data-scroll="fade-up">
                    <div className="flex items-center justify-center gap-2 mb-8 flex-wrap">
                        {FILTERS.map(f => (
                            <button key={f.key} onClick={() => setFilter(f.key)} data-hover
                                className={`font-mono text-[0.65rem] tracking-[2px] uppercase px-5 py-2.5 cursor-pointer
                                    transition-all duration-200 border-2 font-bold
                                    ${filter === f.key
                                        ? 'bg-accent text-dark border-dark shadow-[3px_3px_0px_var(--color-dark)]'
                                        : 'bg-transparent text-muted border-border hover:border-accent hover:text-accent'}`}>
                                {f.label}
                            </button>
                        ))}
                    </div>

                    <div className="grid grid-cols-3 gap-3 max-lg:grid-cols-2 max-sm:grid-cols-1">
                        {filtered.map(s => (
                            <div key={s.name} data-hover
                                className="group flex items-center gap-3.5 bg-dark-2 border-2 border-border py-3.5 px-4
                                    transition-all duration-200 hover:border-accent hover:translate-x-[-2px] hover:translate-y-[-2px]
                                    hover:shadow-[4px_4px_0px_var(--color-accent)] cursor-default">
                                <div className="w-9 h-9 flex items-center justify-center bg-dark-4 text-subtle border-2 border-border
                                    group-hover:bg-accent group-hover:text-dark group-hover:border-accent transition-all duration-200">
                                    <i className={`${s.icon} text-sm`} />
                                </div>
                                <span className="flex-1 text-sm text-muted group-hover:text-white transition-colors font-mono font-bold uppercase tracking-wide">{s.name}</span>
                                <span className={`font-mono text-[0.5rem] tracking-[2px] uppercase px-2.5 py-1 ${LEVEL[s.level].color}`}>
                                    {LEVEL[s.level].label}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
