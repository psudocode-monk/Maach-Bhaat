import React, { useEffect, useRef } from 'react'
import { Link } from 'react-router'

const ReelFeed = ({ items = [], onLike, onSave, emptyMessage = 'No videos yet.' }) => {
  const videoRefs = useRef(new Map())

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target
          if (!(video instanceof HTMLVideoElement)) return
          if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
            video.play().catch(() => {})
          } else {
            video.pause()
          }
        })
      },
      { threshold: [0, 0.25, 0.6, 0.9, 1] }
    )

    videoRefs.current.forEach((vid) => observer.observe(vid))
    return () => observer.disconnect()
  }, [items])

  const setVideoRef = (id) => (el) => {
    if (!el) { videoRefs.current.delete(id); return }
    videoRefs.current.set(id, el)
  }

  return (
    <div className="w-full flex flex-col items-center gap-6 md:gap-8">
      {items.length === 0 && (
        <div className="text-gray-500 text-lg md:text-xl mt-12">{emptyMessage}</div>
      )}

      {items.map((item) => (
        <section
          key={item._id}
          className="relative w-full max-w-3xl aspect-video rounded-xl overflow-hidden shadow-lg bg-black"
          role="listitem"
        >
          <video
            ref={setVideoRef(item._id)}
            className="w-full h-full object-cover"
            src={item.video}
            muted
            playsInline
            loop
            preload="metadata"
          />

          <div className="absolute inset-0 flex flex-col justify-between p-4 bg-gradient-to-t from-black/70 via-transparent to-transparent text-white">
            <div className="flex flex-col space-y-2">
              <p className="text-sm md:text-base truncate">{item.description}</p>
              {item.foodPartner && (
                <Link
                  to={"/food-partner/" + item.foodPartner}
                  className="inline-block mt-2 px-3 py-1 text-xs md:text-sm font-semibold bg-white text-black rounded hover:bg-gray-200 transition"
                  aria-label="Visit store"
                >
                  Visit store
                </Link>
              )}
            </div>

            <div className="flex justify-end items-center space-x-6">
              <div className="flex flex-col items-center">
                <button
                  onClick={onLike ? () => onLike(item) : undefined}
                  className="p-1 hover:text-red-500 transition"
                  aria-label="Like"
                >
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 22l7.8-8.6 1-1a5.5 5.5 0 0 0 0-7.8z" />
                  </svg>
                </button>
                <span className="text-xs md:text-sm mt-1">{item.likeCount ?? item.likesCount ?? item.likes ?? 0}</span>
              </div>

              <div className="flex flex-col items-center">
                <button
                  onClick={onSave ? () => onSave(item) : undefined}
                  className="p-1 hover:text-yellow-400 transition"
                  aria-label="Bookmark"
                >
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z" />
                  </svg>
                </button>
                <span className="text-xs md:text-sm mt-1">{item.savesCount ?? item.bookmarks ?? item.saves ?? 0}</span>
              </div>

              <div className="flex flex-col items-center">
                <button className="p-1 hover:text-blue-400 transition" aria-label="Comments">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z" />
                  </svg>
                </button>
                <span className="text-xs md:text-sm mt-1">{item.commentsCount ?? (Array.isArray(item.comments) ? item.comments.length : 0)}</span>
              </div>
            </div>
          </div>
        </section>
      ))}
    </div>
  )
}

export default ReelFeed
