export default function Footer() {
    return (
        <footer className="border-t-4 border-accent px-6 sm:px-10 lg:px-20 xl:px-28 bg-dark-2">
            <div className="max-w-[1100px] w-full mx-auto py-8 flex items-center justify-between max-sm:flex-col max-sm:gap-6 max-sm:text-center">
                <div className="flex items-center gap-4">
                    <span className="font-mono text-sm font-bold">
                        <span className="text-dark bg-accent px-2 py-1 inline-block">IR</span>
                        <span className="text-accent text-xl font-black ml-1">.</span>
                    </span>
                    <span className="text-border text-lg font-bold">|</span>
                    <span className="text-subtle text-xs font-mono tracking-[2px] uppercase">&copy; 2024 — 2026 Ilhami Rizqy</span>
                </div>
                <div className="flex items-center gap-3">
                    {[
                        { href: 'https://github.com/zelphyx', icon: 'fa-brands fa-github' },
                        { href: 'https://linkedin.com/in/ilhamirizqy', icon: 'fa-brands fa-linkedin-in' },
                        { href: 'https://instagram.com/rzq_19_', icon: 'fa-brands fa-instagram' },
                    ].map(s => (
                        <a key={s.icon} href={s.href} target="_blank" rel="noopener noreferrer" data-hover
                            className="w-9 h-9 flex items-center justify-center text-muted text-sm border-2 border-border
                                transition-all duration-200 hover:border-accent hover:bg-accent hover:text-dark
                                hover:shadow-[3px_3px_0px_var(--color-white)] hover:translate-x-[-1px] hover:translate-y-[-1px]">
                            <i className={s.icon} />
                        </a>
                    ))}
                </div>
            </div>
        </footer>
    )
}
