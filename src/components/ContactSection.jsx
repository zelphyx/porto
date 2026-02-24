import { useState } from 'react'
import SectionHeader from './SectionHeader'

const CONTACTS = [
    { icon: 'fa-solid fa-location-dot', label: 'Location', value: 'Jepara, Central Java, Indonesia', color: '#ff5c00' },
    { icon: 'fa-solid fa-envelope', label: 'Email', value: 'rizqy.astiko19@gmail.com', href: 'mailto:rizqy.astiko19@gmail.com', color: '#ffe600' },
    { icon: 'fa-brands fa-whatsapp', label: 'WhatsApp', value: '+62 813-2828-2288', href: 'https://wa.me/6281328282288', color: '#00ff88' },
    { icon: 'fa-brands fa-linkedin-in', label: 'LinkedIn', value: 'Ilhami Rizqy R. Astiko', href: 'https://linkedin.com/in/ilhamirizqy', color: '#0066ff' },
]

export default function Contact() {
    const [status, setStatus] = useState('')
    const [focused, setFocused] = useState(null)

    const handleSubmit = (e) => {
        e.preventDefault()
        const f = e.target
        if (!f.email.value || !f.message.value) {
            setStatus('error')
            return
        }
        setStatus('sending')
        setTimeout(() => {
            setStatus('sent')
            f.reset()
            setTimeout(() => setStatus(''), 3000)
        }, 1500)
    }

    return (
        <section id="contact" className="py-28 max-sm:py-16 px-6 sm:px-10 lg:px-20 xl:px-28 striped-bg">
            <div className="max-w-[1100px] w-full mx-auto">
                <SectionHeader number="// 04" title="Get In Touch" subtitle="Let's connect and build something" />

                <div className="grid grid-cols-2 gap-10 max-w-[1000px] mx-auto max-lg:grid-cols-1">
                    {/* Contact cards */}
                    <div data-scroll="slide-left">
                        <div className="flex flex-col gap-3 mb-8">
                            {CONTACTS.map(c => (
                                <div key={c.label} data-hover
                                    className="group flex items-center gap-4 bg-dark-2 border-2 border-border p-5
                                        transition-all duration-200 hover:border-white cursor-default
                                        hover:shadow-[4px_4px_0px] hover:translate-x-[-2px] hover:translate-y-[-2px]"
                                    style={{ '--tw-shadow-color': c.color }}>
                                    <span className="w-11 h-11 flex items-center justify-center text-sm shrink-0
                                        border-2 font-bold transition-all duration-200
                                        group-hover:text-dark"
                                        style={{
                                            color: c.color,
                                            borderColor: c.color,
                                            background: `${c.color}15`,
                                        }}
                                        onMouseEnter={(e) => { e.currentTarget.style.background = c.color }}
                                        onMouseLeave={(e) => { e.currentTarget.style.background = `${c.color}15` }}>
                                        <i className={c.icon} />
                                    </span>
                                    <div className="min-w-0">
                                        <span className="block font-mono text-[0.6rem] text-subtle tracking-[4px] uppercase mb-0.5 font-bold">{c.label}</span>
                                        {c.href ? (
                                            <a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined}
                                                rel="noopener noreferrer"
                                                className="text-sm text-white hover:text-accent transition-colors truncate block font-mono">
                                                {c.value}
                                            </a>
                                        ) : (
                                            <span className="text-sm text-white truncate block font-mono">{c.value}</span>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* CV Button */}
                        <a href="https://drive.google.com/file/d/15ehTilDdbHEYULt2wRup33d1nWb6n_sr/view?usp=sharing" data-hover
                            className="group inline-flex items-center gap-4 bg-dark-2 border-2 border-accent
                                px-6 py-4 transition-all duration-200 hover:bg-accent hover:text-dark
                                shadow-[4px_4px_0px_var(--color-accent)] hover:shadow-[4px_4px_0px_var(--color-white)]
                                hover:translate-x-[-2px] hover:translate-y-[-2px]">
                            <span className="w-9 h-9 flex items-center justify-center bg-accent text-dark text-sm border-2 border-dark
                                group-hover:bg-dark group-hover:text-accent group-hover:border-accent transition-all duration-200">
                                <i className="fa-solid fa-file-pdf" />
                            </span>
                            <div>
                                <span className="block text-sm font-mono font-bold text-white group-hover:text-dark transition-colors uppercase tracking-wide">Download CV</span>
                                <span className="block font-mono text-[0.5rem] text-subtle group-hover:text-dark/60 tracking-[2px] transition-colors">PDF — 1.2MB</span>
                            </div>
                        </a>
                    </div>

                    {/* Form */}
                    <div data-scroll="slide-right">
                        <form onSubmit={handleSubmit}
                            className="bg-dark-2 border-2 border-white p-8 max-sm:p-6 shadow-[6px_6px_0px_var(--color-accent)]">
                            {/* Header */}
                            <div className="flex items-center justify-between mb-8 gap-3 flex-wrap">
                                <h3 className="font-mono text-lg font-bold flex items-center gap-3 uppercase tracking-wide">
                                    <span className="w-9 h-9 flex items-center justify-center bg-accent text-dark text-sm border-2 border-dark">
                                        <i className="fa-solid fa-paper-plane" />
                                    </span>
                                    Message
                                </h3>
                                {status && (
                                    <span className={`font-mono text-[0.7rem] tracking-[2px] flex items-center gap-2 font-bold uppercase px-3 py-1 border-2 ${status === 'sent'
                                        ? 'text-dark bg-brutal-green border-dark'
                                        : status === 'error'
                                            ? 'text-white bg-red-600 border-dark'
                                            : 'text-accent border-accent'
                                        }`}>
                                        {status === 'sent' ? '✓ Sent!' : status === 'error' ? '✗ Fill fields' : '⟳ Sending...'}
                                    </span>
                                )}
                            </div>

                            {/* Email */}
                            <div className="mb-5">
                                <label className="block font-mono text-[0.65rem] text-accent tracking-[4px] uppercase mb-2.5 font-bold">
                                    Email
                                </label>
                                <input type="email" name="email" placeholder="your@email.com" required
                                    onFocus={() => setFocused('email')}
                                    onBlur={() => setFocused(null)}
                                    className={`w-full py-3.5 px-4 bg-dark border-2 text-white text-sm font-mono
                                        outline-none transition-all duration-200 placeholder:text-faint
                                        ${focused === 'email'
                                            ? 'border-accent shadow-[3px_3px_0px_var(--color-accent)]'
                                            : 'border-border hover:border-accent'}`} />
                            </div>

                            {/* Message */}
                            <div className="mb-6">
                                <label className="block font-mono text-[0.65rem] text-accent tracking-[4px] uppercase mb-2.5 font-bold">
                                    Message
                                </label>
                                <textarea name="message" placeholder="Write your message..." rows={5} required
                                    onFocus={() => setFocused('message')}
                                    onBlur={() => setFocused(null)}
                                    className={`w-full py-3.5 px-4 bg-dark border-2 text-white text-sm font-mono
                                        outline-none resize-y min-h-[130px] transition-all duration-200
                                        placeholder:text-faint
                                        ${focused === 'message'
                                            ? 'border-accent shadow-[3px_3px_0px_var(--color-accent)]'
                                            : 'border-border hover:border-accent'}`} />
                            </div>

                            {/* Submit */}
                            <button type="submit" data-hover
                                className="group w-full py-4 bg-accent text-dark font-mono text-xs font-bold tracking-[4px] uppercase
                                    cursor-pointer border-3 border-dark shadow-[4px_4px_0px_var(--color-dark)]
                                    transition-all duration-200
                                    hover:shadow-[6px_6px_0px_var(--color-dark)] hover:translate-x-[-2px] hover:translate-y-[-2px]
                                    active:shadow-none active:translate-x-[4px] active:translate-y-[4px]">
                                <span className="flex items-center justify-center gap-3">
                                    Send Message
                                    <i className="fa-solid fa-arrow-right text-[0.7rem] transition-transform duration-200 group-hover:translate-x-1" />
                                </span>
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    )
}
