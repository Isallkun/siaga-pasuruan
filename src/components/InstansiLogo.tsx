'use client'

import { useState } from 'react'

interface InstansiLogoProps {
  src: string
  alt: string
  fallbackText: string
  fallbackColor: string
}

export default function InstansiLogo({ src, alt, fallbackText, fallbackColor }: InstansiLogoProps) {
  const [imageError, setImageError] = useState(false)

  if (imageError) {
    return (
      <div className={`${fallbackColor} text-xl font-black text-center leading-tight`}>
        {fallbackText}
      </div>
    )
  }

  return (
    <img 
      src={src}
      alt={alt}
      className="w-full h-full object-contain"
      onError={() => setImageError(true)}
    />
  )
}
