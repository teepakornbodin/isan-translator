'use client'

import { useState } from 'react'
import { Send, Mic } from 'lucide-react'

interface TextInputProps {
  onSubmit: (text: string) => void
  disabled?: boolean
}

const examples = ['สบายดีบ่', 'เจ้าอยู่ไส', 'กินข้าวแล้วบ่']

export default function TextInput({ onSubmit, disabled }: TextInputProps) {
  const [text, setText] = useState('')

  const handle = () => {
    if (!text.trim()) return
    onSubmit(text.trim())
  }

  return (
    <div className="w-full flex flex-col gap-3">
      {/* Textarea */}
      <div className="relative bg-white rounded-2xl border-2 border-purple-200 focus-within:border-purple-500 transition-all duration-200 shadow-sm">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="พิมพ์ข้อความภาษาไทย หรือ ภาษาอีสาน...&#10;เช่น: สบายดีบ่, เจ้าอยู่ไส, กินข้าวแล้วบ่"
          disabled={disabled}
          rows={3}
          className="w-full px-4 pt-4 pb-10 text-sm text-gray-700 placeholder:text-gray-400 outline-none bg-transparent resize-none font-prompt"
        />

        {/* Bottom row */}
        <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between">
          <span className="text-xs text-gray-300">{text.length} ตัวอักษร</span>
          <button
            onClick={handle}
            disabled={!text.trim() || disabled}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-700 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-medium transition-all duration-200 shadow-md shadow-purple-200 hover:scale-105 active:scale-95"
          >
            <Send className="w-3.5 h-3.5" />
            แปลเลย
          </button>
        </div>
      </div>

      {/* Example pills */}
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-xs text-gray-400">ลองดูตัวอย่าง:</span>
        {examples.map(ex => (
          <button
            key={ex}
            onClick={() => { setText(ex); onSubmit(ex) }}
            disabled={disabled}
            className="text-xs px-3 py-1 rounded-full bg-purple-50 border border-purple-200 text-purple-600 hover:bg-purple-100 transition-colors"
          >
            {ex} →
          </button>
        ))}
      </div>
    </div>
  )
}
