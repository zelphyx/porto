import { useState } from 'react'
import AnimatedElement from './AnimatedElement'
import SectionHeader from './SectionHeader'

const CONTACT_ITEMS = [
    { icon: 'fa-solid fa-location-dot', label: 'LOCATION', value: 'Jepara, Central Java, Indonesia' },
    { icon: 'fa-solid fa-envelope', label: 'EMAIL', value: 'rizqy.astiko19@gmail.com', href: 'mailto:rizqy.astiko19@gmail.com' },
    { icon: 'fa-brands fa-whatsapp', label: 'WHATSAPP', value: '+62 813-2828-2288', href: 'https://wa.me/6281328282288' },
    { icon: 'fa-brands fa-linkedin-in', label: 'LINKEDIN', value: 'Ilhami Rizqy R. Astiko', href: 'https://linkedin.com/in/ilhamirizqy' },
]

export default function ContactSection() {
    const [formStatus, setFormStatus] = useState('')
    const [statusColor, setStatusColor] = useState('text-accent')

    const handleSubmit = (e) => {
        e.preventDefault()
        const form = e.target
        const email = form.email.value
        const message = form.message.value

        if (!email || !message) {
            setFormStatus('// fill all fields')
            setStatusColor('text-accent-red')
            return
        }

        setFormStatus('// sending...')
        setStatusColor('text-accent')

        setTimeout(() => {
            setFormStatus('// sent successfully!')
            form.reset()
            setTimeout(() => setFormStatus(''), 3000)
        }, 1500)
    }

    return (
        <section id="contact" className="portfolio-section relative py-20 px-12 border-b-[3px] border-text-primary section-dash max-[1200px]:px-8 max-[600px]:px-5 max-[600px]:py-12">
            <SectionHeader number="04" title="CONTACT" />

            <div className="flex flex-col gap-8">
                {/* Contact Cards Grid */}
                <AnimatedElement>
                    <div className="grid grid-cols-2 gap-4 max-[900px]:grid-cols-1">
                        {CONTACT_ITEMS.map((item) => (
                            <div
                                key={item.label}
                                className="brutal-hover bg-bg-card border-2 border-text-primary p-5 flex items-start gap-4"
                            >
                                <span className="w-10 h-10 flex items-center justify-center border-2 border-accent text-accent text-base shrink-0">
                                    <i className={item.icon} />
                                </span>
                                <div className="flex flex-col gap-1">
                                    <span className="font-mono text-[0.65rem] tracking-[3px] text-text-muted uppercase">
                                        {item.label}
                                    </span>
                                    {item.href ? (
                                        <a
                                            href={item.href}
                                            target={item.href.startsWith('http') ? '_blank' : undefined}
                                            rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                                            className="text-sm text-text-primary break-all transition-colors duration-150 hover:text-accent"
                                        >
                                            {item.value}
                                        </a>
                                    ) : (
                                        <span className="text-sm text-text-primary break-all">{item.value}</span>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </AnimatedElement>

                {/* Contact Form */}
                <AnimatedElement delay={100}>
                    <form
                        onSubmit={handleSubmit}
                        className="bg-bg-card border-[3px] border-text-primary p-8 max-[600px]:p-5"
                    >
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="font-display text-xl font-bold uppercase tracking-[2px]">
                                Send a Message
                            </h3>
                            {formStatus && (
                                <span className={`font-mono text-xs ${statusColor}`}>{formStatus}</span>
                            )}
                        </div>

                        <div className="mb-5">
                            <label htmlFor="email-input" className="block font-mono text-[0.7rem] tracking-[3px] text-text-muted mb-2 uppercase">
                                EMAIL
                            </label>
                            <input
                                type="email"
                                id="email-input"
                                name="email"
                                placeholder="your@email.com"
                                required
                                className="w-full py-3.5 px-4 bg-bg-primary border-[3px] border-text-primary text-text-primary font-sans text-sm outline-none transition-all duration-150 placeholder:text-text-muted focus:border-accent focus:shadow-brutal-sm focus:translate-x-[-2px] focus:translate-y-[-2px]"
                            />
                        </div>

                        <div className="mb-5">
                            <label htmlFor="message-input" className="block font-mono text-[0.7rem] tracking-[3px] text-text-muted mb-2 uppercase">
                                MESSAGE
                            </label>
                            <textarea
                                id="message-input"
                                name="message"
                                placeholder="Write your message..."
                                rows={5}
                                required
                                className="w-full py-3.5 px-4 bg-bg-primary border-[3px] border-text-primary text-text-primary font-sans text-sm outline-none resize-y min-h-[120px] transition-all duration-150 placeholder:text-text-muted focus:border-accent focus:shadow-brutal-sm focus:translate-x-[-2px] focus:translate-y-[-2px]"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full inline-flex items-center justify-center gap-3 py-3.5 px-7 bg-accent text-bg-primary font-mono text-sm font-bold tracking-[2px] uppercase border-[3px] border-text-primary cursor-pointer transition-all duration-150 shadow-[5px_5px_0px_var(--color-bg-primary),5px_5px_0px_3px_var(--color-text-primary)] hover:translate-x-[-3px] hover:translate-y-[-3px] hover:shadow-[8px_8px_0px_var(--color-bg-primary),8px_8px_0px_3px_var(--color-text-primary)] active:translate-x-0 active:translate-y-0 active:shadow-[3px_3px_0px_var(--color-bg-primary),3px_3px_0px_3px_var(--color-text-primary)]"
                        >
                            <span>SEND MESSAGE</span>
                            <i className="fa-solid fa-arrow-right" />
                        </button>
                    </form>
                </AnimatedElement>

                <AnimatedElement delay={200}>
                    <div className="flex justify-center pt-8 pb-4">
                        <a
                            href="#"
                            className="inline-flex items-center gap-3 py-3.5 px-7 bg-transparent text-accent font-mono text-sm font-bold tracking-[2px] uppercase border-[3px] border-accent cursor-pointer transition-all duration-150 shadow-[5px_5px_0px_var(--color-bg-secondary),5px_5px_0px_3px_var(--color-accent)] hover:translate-x-[-3px] hover:translate-y-[-3px] hover:bg-accent hover:text-bg-primary hover:shadow-[8px_8px_0px_var(--color-bg-secondary),8px_8px_0px_3px_var(--color-accent)] active:translate-x-0 active:translate-y-0"
                        >
                            <i className="fa-solid fa-file-pdf" />
                            <span>View My CV</span>
                        </a>
                    </div>
                </AnimatedElement>
            </div>
        </section>
    )
}
