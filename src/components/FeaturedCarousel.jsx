import React, { useEffect, useState } from 'react'
import shot from '../assets/store.jpg'

const FeaturedCarousel = ({ items = [], interval = 4500 }) => {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (!items || items.length === 0) return
    const id = setInterval(() => setIndex(i => (i + 1) % items.length), interval)
    return () => clearInterval(id)
  }, [items, interval])

  if (!items || items.length === 0) return null

  const current = items[index]

  const srcFor = (item) => {
    return (
      item?.image || item?.img || item?.imageURL || item?.imageUrl || (item?.images && item.images[0]) || shot
    )
  }

  return (
    <div className="w-full">
      <div className="relative rounded-lg overflow-hidden">
        <img
          src={srcFor(current)}
          alt={current.name || current.title || `featured-${index}`}
          loading="lazy"
          onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = shot }}
          className="w-150 h-120  object-contain"
        />

        <div className="absolute left-4 bottom-4 text-white drop-shadow-md">
          <h3 className="text-lg font-semibold">{current.name || current.title}</h3>
          {current.qty ? <p className="text-sm">{current.qty} sold</p> : null}
        </div>

        <button
          onClick={() => setIndex((index - 1 + items.length) % items.length)}
          aria-label="Previous"
          className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 text-black p-2 rounded-full"
        >
          ‹
        </button>

        <button
          onClick={() => setIndex((index + 1) % items.length)}
          aria-label="Next"
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 text-black p-2 rounded-full"
        >
          ›
        </button>
      </div>
    </div>
  )
}

export default FeaturedCarousel
