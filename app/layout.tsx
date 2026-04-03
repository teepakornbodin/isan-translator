import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'เข้าใจภาษาอีสาน - AI Translator',
  description: 'แปลงไฟล์และข้อความเป็นภาษาอีสานด้วย AI',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="th">
      <body className="font-prompt">{children}</body>
    </html>
  )
}
