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

const EASE = 0.12 // smoothing: lerp towards scroll target
const SCROLL_SPEED = 1.4 // frames advance 1.4x per scroll unit

// Cache loaded frames across page navigations so returning to Home
// doesn't reload or flash.
const frameCache = new Map<string, HTMLImageElement>()

const loadFrame = (
  frameDir: string,
  framePrefix: string,
  i: number,
  frameExt: string,
): Promise<HTMLImageElement> => {
  const key = `${frameDir}${framePrefix}${String(i + 1).padStart(4, '0')}${frameExt}`
  const cached = frameCache.get(key)
  if (cached) return Promise.resolve(cached)

  return new Promise((resolve) => {
    const img = new Image()
    img.onload = () => {
      frameCache.set(key, img)
      resolve(img)
    }
    img.onerror = () => {
      resolve(img as HTMLImageElement)
    }
    img.src = key
  })
}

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

    // Preload every frame as soon as it loads (cached across navigations)
    const images: HTMLImageElement[] = []
    const loadPromises: Promise<void>[] = []

    for (let i = 0; i < totalFrames; i++) {
      const p = loadFrame(frameDir, framePrefix, i, frameExt).then((img) => {
        images[i] = img
      })
      loadPromises.push(p)
    }

    let width = 0
    let height = 0
    let dpr = 0

    // Resize canvas once on mount and on window resize — never per scroll frame
    const resizeCanvas = () => {
      if (!canvas) return
      const newDpr = window.devicePixelRatio || 1
      const newWidth = Math.round(canvas.clientWidth * newDpr)
      const newHeight = Math.round(canvas.clientHeight * newDpr)
      if (newWidth > 0 && newHeight > 0 && (newWidth !== width || newHeight !== height || newDpr !== dpr)) {
        width = newWidth
        height = newHeight
        dpr = newDpr
        canvas.width = width
        canvas.height = height
      }
    }

    // Which frame the current scroll position asks for
    const targetFrame = () => {
      if (motion.matches) return Math.floor(totalFrames / 2)
      const max = document.documentElement.scrollHeight - window.innerHeight
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      // 1.4x speed: animation completes before bottom, then holds on last frame
      const scaledProgress = Math.min(1, progress * SCROLL_SPEED)
      return scaledProgress * (totalFrames - 1)
    }

    let current = targetFrame()
    let lastDrawn = ''
    let raf = 0

    const tick = () => {
      const target = targetFrame()
      current = motion.matches ? target : current + (target - current) * EASE

      resizeCanvas()
      if (width === 0 || height === 0) {
        raf = requestAnimationFrame(tick)
        return
      }

      const index = Math.round(current)
      const img = images[index]

      // Redraw only when the frame or screen size changes
      const key = `${index}-${width}x${height}`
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

    resizeCanvas()
    tick()

    window.addEventListener('resize', resizeCanvas)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resizeCanvas)
    }
  }, [totalFrames, frameDir, framePrefix, frameExt])

  return (
    <div className={`fixed inset-0 z-0 overflow-hidden bg-black ${className}`}>
      <canvas ref={canvasRef} className="absolute inset-0 block h-full w-full" />
      {/* Light dark overlay so the text stays readable */}
      <div className="absolute inset-0 bg-black/40" />
    </div>
  )
}
