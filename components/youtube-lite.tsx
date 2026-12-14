"use client"

import { useState } from "react"
import { Play } from "lucide-react"

interface YouTubeLiteProps {
  videoId: string
  title: string
  /** Shown below the play button until the visitor starts the video. */
  consentNote: string
  /** Local preview image, so nothing is requested from YouTube before the click. */
  poster?: string
}

/**
 * Click-to-load YouTube embed: nothing is requested from YouTube until the visitor presses play,
 * which keeps the page fast and avoids setting third-party cookies without interaction.
 */
export function YouTubeLite({ videoId, title, consentNote, poster }: YouTubeLiteProps) {
  const [active, setActive] = useState(false)

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-gray-900 shadow-xl">
      {active ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setActive(true)}
          aria-label={title}
          className="group absolute inset-0 flex flex-col items-center justify-center gap-4 bg-cover bg-center px-6 text-center"
          style={poster ? { backgroundImage: `linear-gradient(rgba(3,7,18,0.65), rgba(3,7,18,0.65)), url(${poster})` } : undefined}
        >
          <span className="flex h-20 w-20 items-center justify-center rounded-full bg-primary text-white shadow-lg transition-transform group-hover:scale-110">
            <Play className="ml-1 h-9 w-9" fill="currentColor" />
          </span>
          <span className="text-lg font-semibold text-white">{title}</span>
          <span className="max-w-md text-sm text-gray-300">{consentNote}</span>
        </button>
      )}
    </div>
  )
}
