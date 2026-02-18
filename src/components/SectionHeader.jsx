export default function SectionHeader({ number, title, subtitle }) {
    return (
        <div data-scroll="fade-up" className="text-center mb-16 max-sm:mb-10">
            <span className="inline-block font-mono text-[0.6rem] text-dark bg-accent px-3 py-1.5 tracking-[4px] uppercase font-bold mb-4 border-2 border-dark">
                {number}
            </span>
            <h2 className="font-mono text-5xl font-bold tracking-tight mb-3 max-sm:text-3xl uppercase">
                {title}
                <span className="text-accent">.</span>
            </h2>
            {subtitle && (
                <p className="text-muted text-sm max-w-md mx-auto font-mono tracking-wide">{subtitle}</p>
            )}
            <div className="brutal-divider w-16 mx-auto mt-6 max-sm:mt-4" />
        </div>
    )
}
