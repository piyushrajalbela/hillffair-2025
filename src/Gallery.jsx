import React, { useEffect, useMemo, useState } from 'react'
import './Gallery.css'

export default function Gallery() {
  // Base images (first two rows). Update these as usual.
  const firstRowItems = useMemo(
    () => [
      { id: 'r1-1', src: '/galler/h1.webp' },
      { id: 'r1-2', src: '/galler/h2.webp' },
      { id: 'r1-3', src: '/galler/h3.webp' },
      { id: 'r1-4', src: '/galler/h4.webp' },
      { id: 'r1-5', src: '/galler/h5.webp' }
    ],
    []
  )

  const secondRowItems = useMemo(
    () => [
      { id: 'r2-1', src: '/galler/h6.webp' },
      { id: 'r2-2', src: '/galler/h7.webp' },
      { id: 'r2-3', src: '/galler/h8.webp' },
      { id: 'r2-4', src: '/galler/h9.webp' }
    ],
    []
  )

  // --- LAST TWO ROWS: edit these arrays to change images in the 3rd & 4th rows ---
  // Replace the src values with your desired images.
  const thirdRowItems = useMemo(
    () => [
      /* Example placeholders — update these to the images you want in row 3 */
      { id: 'r3-1', src: '/galler/h10.webp' },
      { id: 'r3-2', src: '/galler/h11.webp' },
      { id: 'r3-3', src: '/galler/h13.webp' },
      { id: 'r3-4', src: '/galler/h15.webp' }
    ],
    []
  )

  const fourthRowItems = useMemo(
    () => [
      /* Example placeholders — update these to the images you want in row 4 */
      { id: 'r4-1', src: '/galler/h12.webp' },
      { id: 'r4-2', src: '/galler/h14.webp' },
      { id: 'r4-3', src: '/galler/h16.webp' },
      { id: 'r4-4', src: '/galler/h17.webp' }
    ],
    []
  )
  // ---------------------------------------------------------------------------------

  // Unified array used by the lightbox/navigation
  const allItems = useMemo(
    () => [...firstRowItems, ...secondRowItems, ...thirdRowItems, ...fourthRowItems],
    [firstRowItems, secondRowItems, thirdRowItems, fourthRowItems]
  )

  const [openIdx, setOpenIdx] = useState(null) // null | number
  const isOpen = openIdx !== null

  const open = (idx) => setOpenIdx(idx)
  const close = () => setOpenIdx(null)
  const prev = () => setOpenIdx((i) => (i === null ? null : (i - 1 + allItems.length) % allItems.length))
  const next = () => setOpenIdx((i) => (i === null ? null : (i + 1) % allItems.length))

  // Keyboard controls when lightbox is open
  useEffect(() => {
    if (!isOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, allItems.length])

  // Prevent background scroll while lightbox is open
  useEffect(() => {
    if (isOpen) {
      const prevOverflow = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      return () => {
        document.body.style.overflow = prevOverflow
      }
    }
  }, [isOpen])

  // Helper to render a scrolling row.
  // rowItems: array for the row
  // direction: 'left' | 'right' (CSS class controls animation)
  // globalOffset: starting index in allItems for this row (used to compute lightbox index)
  const renderRow = (rowItems, direction = 'left', globalOffset = 0) => {
    const rowLen = rowItems.length
    if (rowLen === 0) return null
    return (
      <div className="gallery-row" aria-hidden="false">
        <div className={`gallery-track gallery-track-${direction}`}>
          {[...rowItems, ...rowItems].map((item, idx) => {
            const globalIndex = globalOffset + (idx % rowLen)
            return (
              <div
                key={`${item.id}-${idx}`}
                className="gallery-item"
                onClick={() => open(globalIndex)}
              >
                <img
                  src={item.src}
                  alt=""
                  className="gallery-image"
                  loading="lazy"
                  decoding="async"
                  fetchpriority="low"
                  width={300}
                  height={250}
                />
              </div>
            )
          })}
        </div>
      </div>
    )
  }

  // Precompute offsets
  const offset1 = 0
  const offset2 = offset1 + firstRowItems.length
  const offset3 = offset2 + secondRowItems.length
  const offset4 = offset3 + thirdRowItems.length

  return (
    <section className="gallery-page" role="region" aria-label="Gallery">
      <div className="gallery-hero">
        <h2 className="gallery-title">Gallery</h2>
        <p className="gallery-subtitle">Highlights and moments from our journey</p>
      </div>

      <div className="gallery-section">
        {renderRow(firstRowItems, 'left', offset1)}
        {renderRow(secondRowItems, 'right', offset2)}
        {renderRow(thirdRowItems, 'left', offset3)}
        {renderRow(fourthRowItems, 'right', offset4)}
      </div>

      {isOpen && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Image viewer">
          <div className="lightbox-backdrop" onClick={close} />
          <div className="lightbox-content">
            <div className="lightbox-media">
              <img
                src={allItems[openIdx].src}
                alt=""
                style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
                loading="eager"
                decoding="async"
                fetchpriority="high"
              />
            </div>
            <div className="lightbox-controls">
              <button className="lightbox-btn" aria-label="Previous" onClick={prev}>
                ‹
              </button>
              <button className="lightbox-btn" aria-label="Next" onClick={next}>
                ›
              </button>
            </div>
            <button className="lightbox-btn lightbox-close" aria-label="Close" onClick={close}>
              ✕
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
