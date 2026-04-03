'use client'

import { useRef, useState, DragEvent } from 'react'
import { Upload, FileImage, FileVideo, FileAudio, File, X } from 'lucide-react'

interface DropZoneProps {
  onFile: (file: File) => void
  disabled?: boolean
}

function getFileIcon(ext: string) {
  const img = ['png', 'jpg', 'jpeg', 'gif', 'webp', 'svg']
  const vid = ['mp4', 'mov', 'avi', 'mkv', 'webm']
  const aud = ['mp3', 'wav', 'm4a', 'ogg', 'flac']

  if (img.includes(ext)) return <FileImage className="w-8 h-8 text-blue-500" />
  if (vid.includes(ext)) return <FileVideo className="w-8 h-8 text-rose-500" />
  if (aud.includes(ext)) return <FileAudio className="w-8 h-8 text-green-500" />
  return <File className="w-8 h-8 text-purple-500" />
}

export default function DropZone({ onFile, disabled }: DropZoneProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [preview, setPreview] = useState<{ name: string; ext: string; size: string } | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files[0]
    if (file) processFile(file)
  }

  const processFile = (file: File) => {
    const ext = file.name.split('.').pop()?.toLowerCase() || ''
    const size = file.size < 1024 * 1024
      ? `${(file.size / 1024).toFixed(1)} KB`
      : `${(file.size / (1024 * 1024)).toFixed(1)} MB`
    setPreview({ name: file.name, ext, size })
    onFile(file)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) processFile(file)
  }

  const clearPreview = (e: React.MouseEvent) => {
    e.stopPropagation()
    setPreview(null)
    if (inputRef.current) inputRef.current.value = ''
  }

  return (
    <div
      onDrop={handleDrop}
      onDragOver={(e) => { e.preventDefault(); setIsDragging(true) }}
      onDragLeave={() => setIsDragging(false)}
      onClick={() => !disabled && inputRef.current?.click()}
      className={`
        relative w-full rounded-3xl border-2 border-dashed transition-all duration-300 cursor-pointer
        ${isDragging
          ? 'border-purple-500 bg-purple-50 scale-[1.02]'
          : 'border-purple-200 bg-white/60 hover:border-purple-400 hover:bg-purple-50/50'
        }
        ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
      `}
    >
      <input
        ref={inputRef}
        type="file"
        className="hidden"
        onChange={handleChange}
        accept="*/*"
      />

      <div className="flex flex-col items-center justify-center p-8 gap-4">
        {preview ? (
          /* Preview state */
          <div className="flex items-center gap-4 bg-white rounded-2xl px-5 py-4 shadow-sm border border-purple-100 w-full max-w-sm">
            {getFileIcon(preview.ext)}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-700 truncate">{preview.name}</p>
              <p className="text-xs text-gray-400">{preview.ext.toUpperCase()} · {preview.size}</p>
            </div>
            <button
              onClick={clearPreview}
              className="flex-shrink-0 w-6 h-6 rounded-full bg-gray-100 hover:bg-red-100 flex items-center justify-center transition-colors"
            >
              <X className="w-3.5 h-3.5 text-gray-500 hover:text-red-500" />
            </button>
          </div>
        ) : (
          /* Default state */
          <>
            <div className={`w-16 h-16 rounded-2xl bg-purple-100 flex items-center justify-center transition-transform duration-300 ${isDragging ? 'scale-110 bg-purple-200' : ''}`}>
              <Upload className={`w-7 h-7 text-purple-600 transition-transform ${isDragging ? 'translate-y-[-4px]' : ''}`} />
            </div>

            <div className="text-center">
              <p className="text-base font-semibold text-gray-700">
                {isDragging ? 'วางไฟล์ที่นี่เลย!' : 'ลากและวางไฟล์ที่นี่'}
              </p>
              <p className="text-sm text-gray-400 mt-1">หรือคลิกเพื่อเลือกไฟล์</p>
            </div>

            {/* Supported formats */}
            <div className="flex flex-wrap justify-center gap-2 mt-1">
              {['MP4', 'MP3', 'GIF', 'PNG', 'JPG', 'PDF', 'XLSX', 'ZIP', 'และอื่นๆ'].map(fmt => (
                <span key={fmt} className="text-xs text-purple-500 bg-purple-50 px-2.5 py-0.5 rounded-full border border-purple-100">
                  {fmt}
                </span>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Drag overlay glow effect */}
      {isDragging && (
        <div className="absolute inset-0 rounded-3xl bg-purple-400/10 pointer-events-none border-2 border-purple-400 animate-pulse" />
      )}
    </div>
  )
}
