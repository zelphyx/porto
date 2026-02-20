import SectionHeader from './SectionHeader'

const STUDIES = [
    { year: '2019 — 2022', title: 'SMP Negeri 1 Bangsri', desc: 'Junior High School', current: false },
    { year: '2022 — 2025', title: 'SMK Raden Umar Said', desc: 'Vocational High School — Software Engineering', current: false },
    { year: '2025 — Present', title: 'Diponegoro University', desc: 'Computer Science / Informatics Student', current: true },
]

const EXPERIENCE = [
    {
        year: '2023 — Present',
        title: 'Junior Backend Developer',
        desc: 'Building server-side logic, database integrations, and REST APIs using Laravel and Flask.',
        current: true,
    },
    {
        year: '2024 — 2025',
        title: 'Intern Fullstack Developer',
        desc: 'Building Fullstack Web Application for Kentdevon Industries, a company that specializes in manufacturing and exporting furniture.',
        current: false,
    },
]

function TimelineCard({ item, index }) {
    return (
        <div data-scroll="fade-up"
            className={`group relative bg-dark-2 border-2 p-6 max-sm:p-5
                transition-all duration-200 cursor-default
                ${item.current
                    ? 'border-accent shadow-[4px_4px_0px_var(--color-accent)] hover:shadow-[6px_6px_0px_var(--color-accent)] hover:translate-x-[-2px] hover:translate-y-[-2px]'
                    : 'border-border hover:border-accent hover:shadow-[4px_4px_0px_var(--color-accent)] hover:translate-x-[-2px] hover:translate-y-[-2px]'}`}
            data-hover
        >
            {/* Current indicator */}
            {item.current && (
                <div className="absolute -top-2 right-4">
                    <span className="font-mono text-[0.5rem] bg-accent text-dark px-2 py-0.5 font-bold tracking-[2px] uppercase">
                        NOW
                    </span>
                </div>
            )}

            <div className="flex items-center gap-3 mb-3">
                <span className={`font-mono text-[0.6rem] tracking-[2px] uppercase px-3 py-1 font-bold border-2
                    ${item.current ? 'text-accent border-accent bg-accent-dim' : 'text-subtle border-border bg-dark-4'}`}>
                    {item.year}
                </span>
            </div>

            <h4 className="font-mono text-lg font-bold mb-1.5 group-hover:text-accent transition-colors uppercase tracking-wide">
                {item.title}
            </h4>
            <p className="text-muted text-sm leading-relaxed font-mono">{item.desc}</p>

            {/* Step number */}
            <span className="absolute bottom-3 right-4 font-mono text-4xl font-bold text-white/[0.04] group-hover:text-accent/15 transition-colors">
                {String(index + 1).padStart(2, '0')}
            </span>
        </div>
    )
}

export default function Journey() {
    return (
        <section id="journey" className="py-28 max-sm:py-16 px-6 sm:px-10 lg:px-20 xl:px-28 striped-bg">
            <div className="max-w-[1100px] w-full mx-auto">
                <SectionHeader number="// 02" title="My Journey" subtitle="Education & professional experience" />

                <div className="grid grid-cols-2 gap-10 max-lg:grid-cols-1">
                    {/* Studies */}
                    <div data-scroll="slide-left">
                        <div className="flex items-center gap-3 mb-6">
                            <span className="w-10 h-10 flex items-center justify-center bg-accent text-dark text-sm font-bold border-2 border-dark">
                                <i className="fa-solid fa-graduation-cap" />
                            </span>
                            <h3 className="font-mono text-sm font-bold tracking-[4px] uppercase">Studies</h3>
                            <div className="flex-1 h-[2px] bg-border" />
                        </div>
                        <div className="flex flex-col gap-4">
                            {STUDIES.map((s, i) => <TimelineCard key={s.title} item={s} index={i} />)}
                        </div>
                    </div>

                    {/* Experience */}
                    <div data-scroll="slide-right">
                        <div className="flex items-center gap-3 mb-6">
                            <span className="w-10 h-10 flex items-center justify-center bg-accent text-dark text-sm font-bold border-2 border-dark">
                                <i className="fa-solid fa-briefcase" />
                            </span>
                            <h3 className="font-mono text-sm font-bold tracking-[4px] uppercase">Experience</h3>
                            <div className="flex-1 h-[2px] bg-border" />
                        </div>
                        <div className="flex flex-col gap-4">
                            {EXPERIENCE.map((e, i) => <TimelineCard key={e.title} item={e} index={i} />)}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
