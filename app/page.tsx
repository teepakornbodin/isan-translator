'use client'

import { useState } from 'react'
import DropZone from '@/components/DropZone'
import YoutubeInput from '@/components/YoutubeInput'
import TextInput from '@/components/TextInput'
import ProcessingAnimation from '@/components/ProcessingAnimation'
import ResultCard from '@/components/ResultCard'
import {
  getTranslationByFile,
  getTranslationByUrl,
  getTranslationByText,
  type TranslationResult
} from '@/lib/mockData'

type Tab = 'upload' | 'youtube' | 'text'
type State = 'idle' | 'processing' | 'result'

export default function Home() {
  const [tab, setTab] = useState<Tab>('upload')
  const [appState, setAppState] = useState<State>('idle')
  const [result, setResult] = useState<TranslationResult | null>(null)
  const [sourceInfo, setSourceInfo] = useState('')
  const [processingType, setProcessingType] = useState('')

  // Simulate AI delay 4–8 seconds
  const simulateProcessing = (res: TranslationResult, info: string) => {
    setProcessingType(res.fileType)
    setAppState('processing')
    const delay = 4000 + Math.random() * 4000
    setTimeout(() => {
      setResult(res)
      setSourceInfo(info)
      setAppState('result')
    }, delay)
  }

  const handleFile = (file: File) => {
    simulateProcessing(getTranslationByFile(file), file.name)
  }

  const handleYoutube = (url: string) => {
    simulateProcessing(getTranslationByUrl(url), url)
  }

  const handleText = (text: string) => {
    simulateProcessing(getTranslationByText(text), `"${text}"`)
  }

  const handleReset = () => {
    setAppState('idle')
    setResult(null)
    setSourceInfo('')
  }

  const tabs: { key: Tab; label: string; icon: string }[] = [
    { key: 'upload', label: 'อัปโหลดไฟล์', icon: '📎' },
    { key: 'youtube', label: 'YouTube', icon: '▶️' },
    { key: 'text', label: 'พิมพ์ข้อความ', icon: '✏️' },
  ]

  return (
    <main className="min-h-screen relative overflow-hidden" style={{ fontFamily: "'Prompt', sans-serif" }}>
      {/* Background gradient blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full opacity-20 blur-3xl"
          style={{ background: 'radial-gradient(circle, #a78bfa, transparent)' }} />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full opacity-20 blur-3xl"
          style={{ background: 'radial-gradient(circle, #818cf8, transparent)' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-10 blur-3xl"
          style={{ background: 'radial-gradient(circle, #c4b5fd, transparent)' }} />
      </div>

      <div className="relative z-10 max-w-2xl mx-auto px-4 py-8">

        {/* ── Header ─────────────────────────────────────────── */}
        <header className="text-center mb-10">
          {/* Brand pill */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-sm border border-purple-100 mb-6">
            <div className="w-6 h-6 rounded-full bg-purple-600 flex items-center justify-center text-xs text-white">AI</div>
            <span className="text-sm font-semibold text-gray-700">Isan Translator</span>
            <span className="text-gray-300">|</span>
            <span className="text-xs text-purple-500">แปลงไฟล์ทุกชนิด</span>
          </div>

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-purple-300 text-purple-600 text-xs font-medium mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse" />
            ✨ แปลภาษาอีสานด้วย AI
          </div>

          {/* Title */}
          <h1 className="text-5xl font-black text-gray-800 leading-tight mb-1">
            เข้าใจภาษา
          </h1>
          <h2 className="text-5xl font-black text-transparent bg-clip-text mb-4"
            style={{ backgroundImage: 'linear-gradient(135deg, #7c3aed, #a78bfa)' }}>
            อีสาน
          </h2>
          <p className="text-gray-500 text-sm max-w-sm mx-auto leading-relaxed">
            อัปโหลดไฟล์ วางลิ้งค์ YouTube หรือพิมพ์ข้อความ<br />
            AI จะแปลคำศัพท์อีสานให้ทันที
          </p>
        </header>

        {/* ── Main content ────────────────────────────────────── */}
        <div className="glass rounded-3xl p-6 shadow-2xl shadow-purple-100/50">

          {appState === 'idle' && (
            <>
              {/* Tabs */}
              <div className="flex gap-1 p-1 bg-gray-100/80 rounded-2xl mb-6">
                {tabs.map(t => (
                  <button
                    key={t.key}
                    onClick={() => setTab(t.key)}
                    className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                      tab === t.key
                        ? 'bg-white text-purple-700 shadow-sm'
                        : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    <span className="text-base">{t.icon}</span>
                    <span className="hidden sm:inline">{t.label}</span>
                  </button>
                ))}
              </div>

              {/* Tab content */}
              <div className="animate-fade-in">
                {tab === 'upload' && (
                  <DropZone onFile={handleFile} />
                )}
                {tab === 'youtube' && (
                  <div className="py-4">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center">
                        <span className="text-xl">▶️</span>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-700">วางลิ้งค์ YouTube</p>
                        <p className="text-xs text-gray-400">ระบบจะดึงข้อมูลและแปลให้อัตโนมัติ</p>
                      </div>
                    </div>
                    <YoutubeInput onSubmit={handleYoutube} />
                  </div>
                )}
                {tab === 'text' && (
                  <div className="py-2">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center">
                        <span className="text-xl">✏️</span>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-700">พิมพ์ข้อความ</p>
                        <p className="text-xs text-gray-400">ภาษาไทยกลาง หรือ ภาษาอีสาน</p>
                      </div>
                    </div>
                    <TextInput onSubmit={handleText} />
                  </div>
                )}
              </div>

              {/* Supported file types legend */}
              {tab === 'upload' && (
                <div className="mt-5 pt-5 border-t border-gray-100">
                  <p className="text-xs text-gray-400 text-center mb-3">รองรับทุกประเภทไฟล์</p>
                  <div className="grid grid-cols-4 gap-2">
                    {[
                      { icon: '🖼️', label: 'รูปภาพ', types: 'PNG · JPG · GIF' },
                      { icon: '🎬', label: 'วิดีโอ', types: 'MP4 · MOV · AVI' },
                      { icon: '🎵', label: 'เสียง', types: 'MP3 · WAV · M4A' },
                      { icon: '📄', label: 'เอกสาร', types: 'PDF · XLSX · ZIP' },
                    ].map(item => (
                      <div key={item.label} className="text-center p-2 rounded-xl bg-gray-50 border border-gray-100">
                        <div className="text-xl mb-1">{item.icon}</div>
                        <p className="text-xs font-medium text-gray-600">{item.label}</p>
                        <p className="text-[10px] text-gray-400 mt-0.5">{item.types}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}

          {appState === 'processing' && (
            <ProcessingAnimation fileType={processingType} />
          )}

          {appState === 'result' && result && (
            <ResultCard
              result={result}
              onReset={handleReset}
              sourceInfo={sourceInfo}
            />
          )}
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-gray-400 mt-8">
          Powered by AI · ภาษาอีสานเพื่อคนอีสาน 🌾
        </p>
      </div>
    </main>
  )
}
