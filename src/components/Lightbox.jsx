import { useEffect, useCallback } from 'react'
import { createPortal } from 'react-dom'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

export default function Lightbox({ images = [], index, onClose, onNavigate, title }) {
  const hasImages = images.length > 0
  const isOpen = index !== null && hasImages

  const goPrev = useCallback(() => {
    if (!isOpen) return
    onNavigate((index - 1 + images.length) % images.length)
  }, [index, images, isOpen, onNavigate])

  const goNext = useCallback(() => {
    if (!isOpen) return
    onNavigate((index + 1) % images.length)
  }, [index, images, isOpen, onNavigate])

  useEffect(() => {
    // the entire fix is this one line: do nothing at all unless the modal is actually open
    if (!isOpen) return

    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') goPrev()
      if (e.key === 'ArrowRight') goNext()
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [isOpen, onClose, goPrev, goNext])

  if (!isOpen || !images[index]) return null

  return createPortal(
    <div
      className="fixed inset-0 z-[200] flex flex-col bg-ink/97 backdrop-blur-sm grid-sheet-dark"
      role="dialog"
      aria-modal="true"
      aria-label={`${title} — image ${index + 1} of ${images.length}`}
      onClick={onClose}
    >
      <div
        className="flex items-center justify-between px-5 py-4 font-mono text-[11px] uppercase tracking-widest2 text-paper/70 sm:px-8 sm:py-6"
        onClick={(e) => e.stopPropagation()}
        style={{ paddingTop: 'max(env(safe-area-inset-top), 1rem)' }}
      >
        <span className="truncate pr-4">
          {title} <span className="text-signal">— Fig. {String(index + 1).padStart(2, '0')}</span>
        </span>
        <button
          onClick={onClose}
          className="focus-ring shrink-0 rounded-full border hairline-dark p-2 transition-colors hover:border-signal hover:text-signal"
          aria-label="Close"
        >
          <X size={18} />
        </button>
      </div>

      <div className="relative flex flex-1 items-center justify-center px-4 pb-6 sm:px-8" onClick={(e) => e.stopPropagation()}>
        {images.length > 1 && (
          <button
            onClick={goPrev}
            className="focus-ring absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full border hairline-dark bg-ink/60 p-2 text-paper transition-colors hover:border-signal hover:text-signal sm:left-6 sm:p-3"
            aria-label="Previous image"
          >
            <ChevronLeft size={20} />
          </button>
        )}

        <img
          src={images[index]}
          alt={`${title} — view ${index + 1}`}
          className="max-h-[75vh] max-w-full select-none border hairline-dark object-contain sm:max-h-[80vh]"
        />

        {images.length > 1 && (
          <button
            onClick={goNext}
            className="focus-ring absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full border hairline-dark bg-ink/60 p-2 text-paper transition-colors hover:border-signal hover:text-signal sm:right-6 sm:p-3"
            aria-label="Next image"
          >
            <ChevronRight size={20} />
          </button>
        )}
      </div>

      {images.length > 1 && (
        <div
          className="flex items-center justify-center gap-2 border-t hairline-dark px-4 py-4"
          onClick={(e) => e.stopPropagation()}
          style={{ paddingBottom: 'max(env(safe-area-inset-bottom), 1rem)' }}
        >
          {images.map((src, i) => (
            <button
              key={src + i}
              onClick={() => onNavigate(i)}
              className={`h-1 w-8 rounded-full transition-colors sm:w-10 ${
                i === index ? 'bg-signal' : 'bg-paper/20 hover:bg-paper/40'
              }`}
              aria-label={`Go to image ${i + 1}`}
            />
          ))}
        </div>
      )}
    </div>,
    document.body
  )
}