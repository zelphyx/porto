import { useRef, useState } from 'react'
import SectionHeader from './SectionHeader'

const PROJECTS = [
    {
        num: '01',
        type: 'Fullstack',
        title: 'Solid Wood',
        desc: 'Furniture e-commerce platform built for Kentdevon Industries. Features product catalog, cart system, and order management with clean admin dashboard.',
        tech: ['Figma', 'Laravel', 'MySQL'],
        color: '#ff5c00',
        image: '/projects/solidwood.png',
    },
    {
        num: '02',
        type: 'Fullstack',
        title: 'Direct Furniture',
        desc: 'E-commerce platform for direct furniture sales. Includes product management, user authentication, and responsive design across all devices.',
        tech: ['Figma', 'Laravel', 'MySQL'],
        color: '#ffe600',
        image: '/projects/directfurniture.png',
    },
    {
        num: '03',
        type: 'Backend',
        title: 'NeaRUS',
        desc: 'Boarding house booking platform for SMK Raden Umar Said students. API architecture, reservation logic, and database management.',
        tech: ['Laravel', 'REST API', 'MySQL'],
        color: '#00ff88',
        image: '/projects/nearus.png',
    },
    {
        num: '04',
        type: 'Mobile',
        title: 'Ruang',
        desc: 'Crowdfunding mobile application designed for Diponegoro University students. Enables students to create, discover, and support campus-related funding campaigns with intuitive UI/UX.',
        tech: ['Flutter', 'Figma'],
        color: '#7c4dff',
        image: '/projects/ruang.png',
    },
    {
        num: '05',
        type: 'Backend + AI',
        title: 'Glucoin',
        desc: 'Health-conscious web platform for early diabetes detection, blood sugar monitoring, and food nutrition analysis. Powered by deep learning models and LLM for intelligent health insights.',
        tech: ['NestJS', 'Prisma', 'MySQL', 'Python', 'Deep Learning', 'LLM'],
        color: '#00e5ff',
        image: '/projects/glucoin.png',
    },
    {
        num: '06',
        type: 'Backend',
        title: 'Ottoman Barbershop',
        desc: 'Barbershop management system for Ottoman Barbershop. Includes product management, user authentication, and responsive design across all devices.',
        tech: ['Laravel', 'MySQL', 'Rest API'],
        color: '#e7007fff',
        image: '/projects/ottoman.png',
    },
]

function ProjectCard({ project }) {
    const cardRef = useRef(null)
    const [imgError, setImgError] = useState(false)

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

            {/* Screenshot preview */}
            {project.image && !imgError && (
                <div className="relative w-full h-[260px] max-sm:h-[180px] overflow-hidden bg-dark-4 border-b-3 border-border">
                    <img
                        src={project.image}
                        alt={`${project.title} screenshot`}
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                        onError={() => setImgError(true)}
                    />
                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-2 via-transparent to-transparent opacity-60" />
                    {/* Corner badge */}
                    <span className="absolute top-4 right-4 font-mono text-[0.55rem] tracking-[3px] uppercase px-3 py-1.5 font-bold border-2 backdrop-blur-sm bg-dark/70"
                        style={{ color: project.color, borderColor: project.color }}>
                        {project.type}
                    </span>
                </div>
            )}

            <div className="p-8 max-sm:p-6">
                {/* Header */}
                <div className="flex items-start justify-between gap-4 mb-6">
                    <div>
                        {/* Show type badge inline only if no image */}
                        {(!project.image || imgError) && (
                            <div className="flex items-center gap-3 mb-3">
                                <span className="font-mono text-[0.6rem] tracking-[3px] uppercase px-3 py-1.5 font-bold border-2"
                                    style={{ color: project.color, borderColor: project.color, background: `${project.color}15` }}>
                                    {project.type}
                                </span>
                                <span className="font-mono text-[0.55rem] text-subtle tracking-[2px]">#{project.num}</span>
                            </div>
                        )}
                        <div className="flex items-center gap-3">
                            <h3 className="font-mono text-2xl font-bold tracking-tight uppercase group-hover:text-accent transition-colors max-sm:text-xl">
                                {project.title}
                            </h3>
                            {project.image && !imgError && (
                                <span className="font-mono text-[0.55rem] text-subtle tracking-[2px]">#{project.num}</span>
                            )}
                        </div>
                    </div>

                    {/* Large ghost number */}
                    <span className="font-mono text-7xl font-bold leading-none opacity-[0.06] group-hover:opacity-[0.15] transition-opacity max-sm:text-5xl"
                        style={{ color: project.color }}>
                        {project.num}
                    </span>
                </div>

                <p className="text-muted text-sm leading-[1.85] mb-6 max-w-lg font-mono">{project.desc}</p>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-2">
                    {project.tech.map(t => (
                        <span key={t} className="font-mono text-[0.6rem] tracking-[2px] uppercase px-3 py-1.5
                                   bg-dark-4 text-muted border-2 border-border font-bold
                                   group-hover:border-accent/30 transition-colors">
                            {t}
                        </span>
                    ))}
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
