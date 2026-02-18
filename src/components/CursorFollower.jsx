import { useEffect, useRef, useState } from 'react'

export default function CursorFollower() {
    const cursorRef = useRef(null)
    const [hovering, setHovering] = useState(false)
    const posRef = useRef({ x: 0, y: 0, currentX: 0, currentY: 0 })

    useEffect(() => {
        // Hide on mobile
        if (window.innerWidth <= 900) return

        const handleMouseMove = (e) => {
            posRef.current.x = e.clientX
            posRef.current.y = e.clientY
        }

        const handleMouseOver = (e) => {
            const target = e.target.closest('a, button, .brutal-hover, .skill-card, .project-card')
            if (target) setHovering(true)
        }

        const handleMouseOut = (e) => {
            const target = e.target.closest('a, button, .brutal-hover, .skill-card, .project-card')
            if (target) setHovering(false)
        }

        document.addEventListener('mousemove', handleMouseMove)
        document.addEventListener('mouseover', handleMouseOver)
        document.addEventListener('mouseout', handleMouseOut)

        let animId
        const animate = () => {
            const { x, y, currentX, currentY } = posRef.current
            posRef.current.currentX += (x - currentX) * 0.15
            posRef.current.currentY += (y - currentY) * 0.15

            if (cursorRef.current) {
                cursorRef.current.style.left = posRef.current.currentX + 'px'
                cursorRef.current.style.top = posRef.current.currentY + 'px'
            }
            animId = requestAnimationFrame(animate)
        }
        animId = requestAnimationFrame(animate)

        return () => {
            document.removeEventListener('mousemove', handleMouseMove)
            document.removeEventListener('mouseover', handleMouseOver)
            document.removeEventListener('mouseout', handleMouseOut)
            cancelAnimationFrame(animId)
        }
    }, [])

    if (typeof window !== 'undefined' && window.innerWidth <= 900) return null

    return (
        <div
            ref={cursorRef}
            className={`cursor-follower ${hovering ? 'hovering' : ''}`}
        />
    )
}
