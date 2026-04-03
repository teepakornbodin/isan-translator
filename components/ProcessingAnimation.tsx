'use client'

import { useEffect, useState } from 'react'

const messages = [
  "กำลังวิเคราะห์ไฟล์...",
  "กำลังค้นหาคำศัพท์อีสาน...",
  "กำลังจัดเตรียมคำอธิบาย...",
  "เกือบเสร็จแล้ว...",
]

export default function ProcessingAnimation({ fileType }: { fileType: string }) {
  const [msgIdx, setMsgIdx] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setMsgIdx(prev => (prev + 1) % messages.length)
    }, 1800)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="flex flex-col items-center justify-center py-16 gap-8">
      {/* Orbital animation */}
      <div className="relative w-32 h-32">
        {/* Center glow */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-purple-700 pulse-glow flex items-center justify-center shadow-xl">
            <span className="text-2xl">🔮</span>
          </div>
        </div>

        {/* Orbit rings */}
        <div className="absolute inset-0 rounded-full border border-purple-300/30 animate-spin" style={{ animationDuration: '3s' }} />
        <div className="absolute inset-2 rounded-full border border-purple-400/20 animate-spin" style={{ animationDuration: '2s', animationDirection: 'reverse' }} />

        {/* Orbiting dots */}
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="absolute top-1/2 left-1/2 w-3 h-3"
            style={{
              animation: `orbit ${2 + i * 0.4}s linear infinite`,
              animationDelay: `${i * 0.5}s`,
              marginLeft: '-6px',
              marginTop: '-6px',
            }}
          >
            <div className={`w-3 h-3 rounded-full ${i === 0 ? 'bg-purple-500' : i === 1 ? 'bg-violet-400' : 'bg-indigo-400'} shadow-lg`} />
          </div>
        ))}

        {/* Particles */}
        {[...Array(6)].map((_, i) => (
          <div
            key={`p-${i}`}
            className="absolute top-1/2 left-1/2 w-1.5 h-1.5 rounded-full bg-purple-400"
            style={{
              animation: `particleFloat ${1.5 + i * 0.3}s ease-out infinite`,
              animationDelay: `${i * 0.25}s`,
              '--tx': `${(Math.cos((i / 6) * Math.PI * 2) * 50)}px`,
              '--ty': `${(Math.sin((i / 6) * Math.PI * 2) * 50)}px`,
            } as React.CSSProperties}
          />
        ))}
      </div>

      {/* Wave bars */}
      <div className="flex items-end gap-1 h-8">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="w-1.5 bg-gradient-to-t from-purple-600 to-violet-400 rounded-full wave-bar"
            style={{
              height: `${12 + Math.random() * 20}px`,
              animationDelay: `${i * 0.12}s`,
            }}
          />
        ))}
      </div>

      {/* File type badge */}
      <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-purple-100 border border-purple-200">
        <span className="text-purple-600 text-sm font-medium">กำลังแปล {fileType}</span>
      </div>

      {/* Message */}
      <div className="text-center">
        <p className="text-gray-500 text-sm transition-all duration-500 min-h-[24px]">
          {messages[msgIdx]}
        </p>
        <div className="flex justify-center gap-1.5 mt-3">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-full bg-purple-400"
              style={{
                animation: 'dotBounce 1.4s ease-in-out infinite',
                animationDelay: `${i * 0.2}s`,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
