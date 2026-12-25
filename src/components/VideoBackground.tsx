// src/components/VideoBackground.tsx
// Fixed full-viewport video background with smooth scroll scrubbing.
// Follows CLAUDE.md Background Video & Scroll-Scrubbing Rules.
// Renders only the video layer (no children) — page content scrolls
// in normal document flow beneath/over it via Layout.

import { useEffect, useRef, useState, useCallback } from 'react'
import { siteConfig } from '@/data/siteConfig'

const SCRIB_METADATA_TIMEOUT = 4000 // ms before falling back to loop
const VIDEO_END_PADDING = 0.05 // seconds before duration to treat as end

interface VideoBackgroundProps {
  className?: string
}

export const VideoBackground: React.FC<VideoBackgroundProps> = ({
  className = '',
}) => {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isScrubbing, setIsScrubbing] = useState(false)
  const [fallbackLoop, setFallbackLoop] = useState(false)
  const [posterShown, setPosterShown] = useState(false)
  const rafRef = useRef<number | null>(null)
  const seekRef = useRef<boolean>(false)

  const [reducedMotion, setReducedMotion] = useState(false)

  const handleScroll = useCallback(() => {
    const video = videoRef.current
    if (!video || !isScrubbing || seekRef.current) return
    if (!video.readyState || video.seeking) return

    const { scrollY, innerHeight } = window
    const scrollHeight = document.documentElement.scrollHeight
    const maxScroll = scrollHeight - innerHeight

    let progress = maxScroll > 0 ? scrollY / maxScroll : 0
    progress = Math.max(0, Math.min(1, progress))

    if (video.duration) {
      const targetTime = progress * (video.duration - VIDEO_END_PADDING)
      if (Math.abs(targetTime - video.currentTime) > 0.05) {
        video.currentTime = targetTime
      }
    }
  }, [isScrubbing])

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mediaQuery.matches)
    const handler = () => setReducedMotion(mediaQuery.matches)
    mediaQuery.addEventListener('change', handler)
    return () => mediaQuery.removeEventListener('change', handler)
  }, [])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    if (reducedMotion) {
      setIsScrubbing(false)
      setPosterShown(true)
      return
    }

    video.muted = true
    video.playsInline = true
    video.preload = 'auto'

    const onMetadata = () => {
      setIsScrubbing(true)
      handleScroll()
    }

    const onError = () => {
      setFallbackLoop(true)
    }

    const onSeeked = () => {
      seekRef.current = false
    }

    const onSeeking = () => {
      seekRef.current = true
    }

    const onCanPlay = () => {
      if (video.readyState >= 2) {
        setIsScrubbing(true)
      }
    }

    const fallbackTimer = setTimeout(() => {
      if (!video.readyState || video.readyState < 2) {
        setFallbackLoop(true)
      }
    }, SCRIB_METADATA_TIMEOUT)

    video.addEventListener('loadedmetadata', onMetadata)
    video.addEventListener('error', onError)
    video.addEventListener('seeked', onSeeked)
    video.addEventListener('seeking', onSeeking)
    video.addEventListener('canplay', onCanPlay)

    handleScroll()

    return () => {
      video.removeEventListener('loadedmetadata', onMetadata)
      video.removeEventListener('error', onError)
      video.removeEventListener('seeked', onSeeked)
      video.removeEventListener('seeking', onSeeking)
      video.removeEventListener('canplay', onCanPlay)
      clearTimeout(fallbackTimer)
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
    }
  }, [reducedMotion, handleScroll])

  useEffect(() => {
    if (!isScrubbing) return

    const onScroll = () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
      rafRef.current = requestAnimationFrame(handleScroll)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
    }
  }, [isScrubbing, handleScroll])

  return (
    <div
      className={`fixed inset-0 z-0 overflow-hidden ${className}`}
      style={{ touchAction: 'none' }}
    >
      {reducedMotion || posterShown ? (
        <div className="absolute inset-0 bg-black" />
      ) : (
        <video
          ref={videoRef}
          className="absolute inset-0 w-full h-full"
          muted
          playsInline
          preload="auto"
          loop={fallbackLoop}
          autoPlay={!isScrubbing && fallbackLoop}
        >
          <source src={siteConfig.video.web} type="video/mp4" />
        </video>
      )}

      {/* Dark scrim for high text contrast */}
      <div className="absolute inset-0 bg-black/40" />
    </div>
  )
}
