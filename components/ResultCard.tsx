'use client'

import { useState, useRef } from 'react'
import { Volume2, VolumeX, Tag, ChevronDown, ChevronUp, RotateCcw } from 'lucide-react'
import type { TranslationResult } from '@/lib/mockData'

interface ResultCardProps {
  result: TranslationResult
  onReset: () => void
  sourceInfo?: string
}

export default function ResultCard({ result, onReset, sourceInfo }: ResultCardProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [showFull, setShowFull] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  const handlePlay = () => {
    if (isPlaying) {
      audioRef.current?.pause()
      setIsPlaying(false)
      return
    }

    const audio = new Audio(result.audio)
    audioRef.current = audio

    audio.onended = () => setIsPlaying(false)
    audio.onerror = () => {
      // fallback: use browser TTS
      const utterance = new SpeechSynthesisUtterance(result.isan)
      utterance.lang = 'th-TH'
      utterance.rate = 0.8
      utterance.onend = () => setIsPlaying(false)
      window.speechSynthesis.speak(utterance)
    }

    audio.play().catch(() => {
      // TTS fallback
      const utterance = new SpeechSynthesisUtterance(result.isan)
      utterance.lang = 'th-TH'
      utterance.rate = 0.8
      utterance.onend = () => setIsPlaying(false)
      window.speechSynthesis.speak(utterance)
    })

    setIsPlaying(true)
  }

  return (
    <div className="result-appear w-full max-w-2xl mx-auto">
      {/* Source badge */}
      {sourceInfo && (
        <div className="flex items-center justify-center mb-4">
          <span className="text-xs text-gray-400 bg-gray-100 px-3 py-1 rounded-full">
            📎 {sourceInfo}
          </span>
        </div>
      )}

      {/* File type badge */}
      <div className="flex justify-center mb-5">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-purple-100 text-purple-700 text-xs font-semibold rounded-full border border-purple-200">
          <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
          {result.fileType}
        </span>
      </div>

      {/* Main card */}
      <div className="glass rounded-3xl p-8 shadow-xl border border-purple-100">
        
        {/* Thai → Isan */}
        <div className="mb-6">
          <p className="text-xs text-gray-400 font-medium uppercase tracking-widest mb-1">ภาษาไทยกลาง</p>
          <p className="text-2xl font-semibold text-gray-700">{result.thai}</p>
        </div>

        {/* Divider with arrow */}
        <div className="flex items-center gap-3 mb-6">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-purple-200 to-transparent" />
          <span className="text-purple-400 text-lg">↓</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-purple-200 to-transparent" />
        </div>

        {/* Isan word + play button */}
        <div className="flex items-start justify-between gap-4 mb-3">
          <div>
            <p className="text-xs text-purple-500 font-medium uppercase tracking-widest mb-1">ภาษาอีสาน</p>
            <p className="text-4xl font-bold text-purple-700 leading-tight">{result.isan}</p>
            <p className="text-sm text-gray-400 mt-1 font-light">{result.phonetic}</p>
          </div>

          {/* Play button */}
          <button
            onClick={handlePlay}
            className={`flex-shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 shadow-lg ${
              isPlaying
                ? 'bg-purple-600 text-white scale-95 shadow-purple-300'
                : 'bg-white text-purple-600 border-2 border-purple-200 hover:bg-purple-600 hover:text-white hover:border-purple-600 hover:scale-105'
            }`}
            title={isPlaying ? 'หยุดฟัง' : 'ฟังการออกเสียง'}
          >
            {isPlaying ? (
              <div className="flex items-end gap-0.5 h-5">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="w-1 bg-white rounded-full wave-bar" style={{ height: '100%', animationDelay: `${i * 0.1}s` }} />
                ))}
              </div>
            ) : (
              <Volume2 className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {result.tags.map(tag => (
            <span key={tag} className="tag-pill">
              <Tag className="w-3 h-3 mr-1" />{tag}
            </span>
          ))}
        </div>

        {/* Description */}
        <div className="bg-gradient-to-br from-purple-50 to-violet-50 rounded-2xl p-5 border border-purple-100">
          <p className="text-xs text-purple-500 font-semibold uppercase tracking-widest mb-2">คำอธิบาย</p>
          <p className={`text-sm text-gray-600 leading-relaxed ${!showFull && 'line-clamp-3'}`}>
            {result.description}
          </p>
          {result.description.length > 150 && (
            <button
              onClick={() => setShowFull(!showFull)}
              className="mt-2 text-purple-500 text-xs flex items-center gap-1 hover:text-purple-700 transition-colors"
            >
              {showFull ? (
                <><ChevronUp className="w-3 h-3" /> แสดงน้อยลง</>
              ) : (
                <><ChevronDown className="w-3 h-3" /> อ่านเพิ่มเติม</>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Reset button */}
      <div className="flex justify-center mt-6">
        <button
          onClick={onReset}
          className="flex items-center gap-2 px-6 py-3 rounded-full border-2 border-purple-200 text-purple-600 text-sm font-medium hover:bg-purple-50 hover:border-purple-400 transition-all duration-200"
        >
          <RotateCcw className="w-4 h-4" />
          แปลใหม่อีกครั้ง
        </button>
      </div>
    </div>
  )
}
