import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

export default function Loader() {
    const ref = useRef(null)
    const [count, setCount] = useState(0)

    useEffect(() => {
        const obj = { v: 0 }
        const tl = gsap.timeline()

        tl.to(obj, {
            v: 100, duration: 2.2, ease: 'power2.inOut',
            onUpdate: () => setCount(Math.floor(obj.v))
        })

        tl.to('.loader-bar', { scaleX: 1, duration: 0.6, ease: 'power2.out' }, '-=2.2')

        tl.to('.loader-text span', {
            y: 0, opacity: 1, stagger: 0.05, duration: 0.4, ease: 'power2.out'
        }, 0.3)

        tl.to(ref.current, {
            yPercent: -100, duration: 0.8, ease: 'power4.inOut'
        }, '+=0.3')
    }, [])

    return (
        <div ref={ref} className="fixed inset-0 z-[9999] bg-dark flex flex-col items-center justify-center gap-10 striped-bg">
            {/* Corner markers */}
            <div className="absolute top-6 left-6 w-6 h-6 border-t-3 border-l-3 border-accent" />
            <div className="absolute top-6 right-6 w-6 h-6 border-t-3 border-r-3 border-accent" />
            <div className="absolute bottom-6 left-6 w-6 h-6 border-b-3 border-l-3 border-accent" />
            <div className="absolute bottom-6 right-6 w-6 h-6 border-b-3 border-r-3 border-accent" />

            {/* Name reveal */}
            <div className="loader-text flex gap-1 overflow-hidden">
                {'ILHAMI RIZQY'.split('').map((ch, i) => (
                    <span key={i} className="font-mono text-3xl font-bold tracking-[8px] uppercase opacity-0 translate-y-6 text-white"
                        style={{ display: ch === ' ' ? 'inline-block' : undefined, width: ch === ' ' ? '20px' : undefined }}>
                        {ch}
                    </span>
                ))}
            </div>

            {/* Progress */}
            <div className="w-64 flex flex-col items-center gap-4">
                <div className="w-full h-[4px] bg-dark-3 border border-border overflow-hidden">
                    <div className="loader-bar h-full bg-accent origin-left" style={{ transform: 'scaleX(0)' }} />
                </div>
                <span className="font-mono text-lg text-accent tracking-[6px] font-bold">{String(count).padStart(3, '0')}%</span>
            </div>

            {/* Status text */}
            <span className="font-mono text-[0.6rem] text-subtle tracking-[6px] uppercase">
                LOADING PORTFOLIO...
            </span>
        </div>
    )
}
