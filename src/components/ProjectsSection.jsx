import { useRef } from 'react'
import SectionHeader from './SectionHeader'

const PROJECTS = [
    {
        num: '01',
        type: 'Fullstack',
        title: 'Solid Wood',
        desc: 'Furniture e-commerce platform built for Kentdevon Industries. Features product catalog, cart system, and order management with clean admin dashboard.',
        tech: ['Figma', 'Laravel', 'MySQL'],
        color: '#ff5c00',
    },
    {
        num: '02',
        type: 'Fullstack',
        title: 'Direct Furniture',
        desc: 'E-commerce platform for direct furniture sales. Includes product management, user authentication, and responsive design across all devices.',
        tech: ['Figma', 'Laravel', 'MySQL'],
        color: '#ffe600',
    },
    {
        num: '03',
        type: 'Backend',
        title: 'NeaRUS',
        desc: 'Boarding house booking platform for SMK Raden Umar Said students. API architecture, reservation logic, and database management.',
        tech: ['Laravel', 'REST API', 'MySQL'],
        color: '#00ff88',
    },
]

function ProjectCard({ project }) {
    const cardRef = useRef(null)

    return (
        <div
            ref={cardRef}
            data-scroll="fade-up"
            data-hover
            className="group relative bg-dark-2 border-3 border-border overflow-hidden
                 transition-all duration-200 hover:border-white
                 hover:shadow-[6px_6px_0px] hover:translate-x-[-3px] hover:translate-y-[-3px]"
            style={{ '--tw-shadow-color': project.color }}
        >
            {/* Top accent line */}
            <div className="h-[5px] w-full" style={{ background: project.color }} />

            <div className="p-8 max-sm:p-6">
                {/* Header */}
                <div className="flex items-start justify-between gap-4 mb-6">
                    <div>
                        <div className="flex items-center gap-3 mb-3">
                            <span className="font-mono text-[0.6rem] tracking-[3px] uppercase px-3 py-1.5 font-bold border-2"
                                style={{ color: project.color, borderColor: project.color, background: `${project.color}15` }}>
                                {project.type}
                            </span>
                            <span className="font-mono text-[0.55rem] text-subtle tracking-[2px]">#{project.num}</span>
                        </div>
                        <h3 className="font-mono text-2xl font-bold tracking-tight uppercase group-hover:text-accent transition-colors max-sm:text-xl">
                            {project.title}
                        </h3>
                    </div>

                    {/* Large ghost number */}
                    <span className="font-mono text-7xl font-bold leading-none opacity-[0.06] group-hover:opacity-[0.15] transition-opacity max-sm:text-5xl"
                        style={{ color: project.color }}>
                        {project.num}
                    </span>
                </div>

                <p className="text-muted text-sm leading-[1.85] mb-6 max-w-lg font-mono">{project.desc}</p>

                {/* Tech + Link */}
                <div className="flex items-center justify-between gap-4 flex-wrap">
                    <div className="flex flex-wrap gap-2">
                        {project.tech.map(t => (
                            <span key={t} className="font-mono text-[0.6rem] tracking-[2px] uppercase px-3 py-1.5
                                       bg-dark-4 text-muted border-2 border-border font-bold
                                       group-hover:border-accent/30 transition-colors">
                                {t}
                            </span>
                        ))}
                    </div>

                    <a href="#" data-hover
                        className="flex items-center gap-2 text-muted text-xs font-mono tracking-[3px] uppercase font-bold
                           px-4 py-2 border-2 border-border
                           transition-all duration-200 hover:bg-accent hover:text-dark hover:border-accent
                           hover:shadow-[3px_3px_0px_var(--color-dark)]">
                        View
                        <i className="fa-solid fa-arrow-right text-[0.6rem] transition-transform duration-200 group-hover:translate-x-1" />
                    </a>
                </div>
            </div>
        </div>
    )
}

export default function Projects() {
    return (
        <section id="projects" className="py-28 max-sm:py-16 px-6 sm:px-10 lg:px-20 xl:px-28">
            <div className="max-w-[1100px] w-full mx-auto">
                <SectionHeader number="// 03" title="Projects" subtitle="Some things I've built recently" />

                <div className="grid grid-cols-1 gap-8 max-w-[950px] mx-auto">
                    {PROJECTS.map(p => <ProjectCard key={p.num} project={p} />)}
                </div>
            </div>
        </section>
    )
}
