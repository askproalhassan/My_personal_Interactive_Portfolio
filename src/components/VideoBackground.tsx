// src/components/VideoBackground.tsx
// Fixed full-viewport video background with eased scroll scrubbing.
// Follows CLAUDE.md Background Video & Scroll-Scrubbing Rules.
// Rendered once behind all sections by Layout; content scrolls over it.

import { useEffect, useRef, useState, useCallback } from 'react'
import { siteConfig } from '@/data/siteConfig'

const VIDEO_END_PADDING = 0.05 // seconds before duration to treat as end
const EASE = 0.08 // lerp factor per frame for smoothing currentTime

interface VideoBackgroundProps {
  className?: string
}

export const VideoBackground: React.FC<VideoBackgroundProps> = ({
  className = '',
}) => {
  const videoRef = useRef<HTMLVideoElement>(null)
  const rafRef = useRef<number | null>(null)
  const seekRef = useRef<boolean>(false)
  const targetTimeRef = useRef<number>(0)

  const [isScrubbing, setIsScrubbing] = useState(false)
  const [fallbackLoop, setFallbackLoop] = useState(false)
  const [posterShown, setPosterShown] = useState(false)

  const [reducedMotion, setReducedMotion] = useState(false)

  // Compute target video time from scroll progress
  const computeTargetTime = useCallback(() => {
    const video = videoRef.current
    if (!video || !video.duration) return 0

    const { scrollY, innerHeight } = window
    const scrollHeight = document.documentElement.scrollHeight
    const maxScroll = scrollHeight - innerHeight

    let progress = maxScroll > 0 ? scrollY / maxScroll : 0
    progress = Math.max(0, Math.min(1, progress))

    return progress * (video.duration - VIDEO_END_PADDING)
  }, [])

  // Ease currentTime toward targetTime on each animation frame
  const easeFrame = useCallback(() => {
    const video = videoRef.current
    if (!video || !isScrubbing || seekRef.current) {
      rafRef.current = requestAnimationFrame(easeFrame)
      return
    }

    const targetTime = targetTimeRef.current
    if (video.duration && Math.abs(targetTime - video.currentTime) > 0.02) {
      video.currentTime += (targetTime - video.currentTime) * EASE
    }

    rafRef.current = requestAnimationFrame(easeFrame)
  }, [isScrubbing])

  const handleScroll = useCallback(() => {
    const video = videoRef.current
    if (!video || !video.duration || seekRef.current) return
    targetTimeRef.current = computeTargetTime()
  }, [computeTargetTime])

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
      targetTimeRef.current = computeTargetTime()
      if (!rafRef.current) rafRef.current = requestAnimationFrame(easeFrame)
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

    const fallbackTimer = setTimeout(() => {
      if (!video.readyState || video.readyState < 2) {
        setFallbackLoop(true)
      }
    }, 4000)

    video.addEventListener('loadedmetadata', onMetadata)
    video.addEventListener('error', onError)
    video.addEventListener('seeked', onSeeked)
    video.addEventListener('seeking', onSeeking)

    targetTimeRef.current = computeTargetTime()
    if (!rafRef.current) rafRef.current = requestAnimationFrame(easeFrame)

    // Passive scroll listener — update target time on scroll
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll, { passive: true })

    return () => {
      video.removeEventListener('loadedmetadata', onMetadata)
      video.removeEventListener('error', onError)
      video.removeEventListener('seeked', onSeeked)
      video.removeEventListener('seeking', onSeeking)
      clearTimeout(fallbackTimer)
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
  }, [reducedMotion, computeTargetTime, handleScroll, easeFrame])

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
