'use client'

import { useState } from 'react'
import { Youtube, ArrowRight, X } from 'lucide-react'

interface YoutubeInputProps {
  onSubmit: (url: string) => void
  disabled?: boolean
}

function isValidYoutube(url: string) {
  return /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\/.+/.test(url)
}

export default function YoutubeInput({ onSubmit, disabled }: YoutubeInputProps) {
  const [url, setUrl] = useState('')
  const [error, setError] = useState('')

  const handle = () => {
    if (!url.trim()) return
    if (!isValidYoutube(url)) {
      setError('กรุณาใส่ลิ้งค์ YouTube ที่ถูกต้อง')
      return
    }
    setError('')
    onSubmit(url.trim())
  }

  return (
    <div className="w-full">
      <div className="flex items-center gap-2">
        {/* Input */}
        <div className={`flex-1 flex items-center gap-3 bg-white rounded-2xl px-4 py-3 border-2 transition-all duration-200 ${
          error ? 'border-red-300' : 'border-purple-200 focus-within:border-purple-500'
        }`}>
          <Youtube className="w-5 h-5 text-red-500 flex-shrink-0" />
          <input
            type="url"
            value={url}
            onChange={(e) => { setUrl(e.target.value); setError('') }}
            onKeyDown={(e) => e.key === 'Enter' && handle()}
            placeholder="วางลิ้งค์ YouTube ที่นี่..."
            disabled={disabled}
            className="flex-1 text-sm outline-none bg-transparent text-gray-700 placeholder:text-gray-400 font-prompt"
          />
          {url && (
            <button onClick={() => { setUrl(''); setError('') }} className="text-gray-400 hover:text-gray-600">
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Submit */}
        <button
          onClick={handle}
          disabled={!url.trim() || disabled}
          className="flex-shrink-0 w-12 h-12 rounded-2xl bg-red-500 hover:bg-red-600 disabled:opacity-40 disabled:cursor-not-allowed text-white flex items-center justify-center transition-all duration-200 shadow-lg shadow-red-200 hover:scale-105 active:scale-95"
        >
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>

      {error && (
        <p className="text-xs text-red-500 mt-1.5 ml-2">{error}</p>
      )}
    </div>
  )
}
