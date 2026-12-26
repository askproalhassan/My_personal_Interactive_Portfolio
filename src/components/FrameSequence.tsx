// src/components/FrameSequence.tsx
// Scroll-scrubbed JPG frame sequence drawn on a canvas.
// With reduced motion on, it shows the middle frame and stays still.

import { useEffect, useRef } from 'react'

interface FrameSequenceProps {
  totalFrames?: number
  frameDir?: string
  framePrefix?: string
  frameExt?: string
  className?: string
}

const EASE = 0.1 // smoothing: higher follows the scroll faster

export const FrameSequence = ({
  totalFrames = 96,
  frameDir = '/assets/frames/',
  framePrefix = 'frame',
  frameExt = '.jpg',
  className = '',
}: FrameSequenceProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')

    // Start loading every frame
    const images = Array.from({ length: totalFrames }, (_, i) => {
      const img = new Image()
      img.src = `${frameDir}${framePrefix}${String(i + 1).padStart(4, '0')}${frameExt}`
      return img
    })

    // Which frame the current scroll position asks for
    const targetFrame = () => {
      if (motion.matches) return Math.floor(totalFrames / 2)
      const max = document.documentElement.scrollHeight - window.innerHeight
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      return progress * (totalFrames - 1)
    }

    let current = targetFrame()
    let lastDrawn = ''
    let raf = 0

    const tick = () => {
      const target = targetFrame()
      current = motion.matches ? target : current + (target - current) * EASE

      const index = Math.round(current)
      const img = images[index]
      const dpr = window.devicePixelRatio || 1
      const width = Math.round(canvas.clientWidth * dpr)
      const height = Math.round(canvas.clientHeight * dpr)
      const key = `${index}-${width}x${height}`

      // Redraw only when the frame or screen size changes
      if (key !== lastDrawn && img?.complete && img.naturalWidth) {
        canvas.width = width
        canvas.height = height
        // Fill the screen without stretching the picture
        const scale = Math.max(width / img.naturalWidth, height / img.naturalHeight)
        const w = img.naturalWidth * scale
        const h = img.naturalHeight * scale
        ctx.drawImage(img, (width - w) / 2, (height - h) / 2, w, h)
        lastDrawn = key
      }

      raf = requestAnimationFrame(tick)
    }

    tick()

    return () => cancelAnimationFrame(raf)
  }, [totalFrames, frameDir, framePrefix, frameExt])

  return (
    <div className={`fixed inset-0 z-0 overflow-hidden bg-black ${className}`}>
      <canvas ref={canvasRef} className="absolute inset-0 block h-full w-full" />
      {/* Light dark overlay so the text stays readable */}
      <div className="absolute inset-0 bg-black/40" />
    </div>
  )
}