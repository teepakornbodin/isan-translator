# 🌾 Isan Translator — Next.js + Tailwind

แปลภาษาอีสานจากไฟล์ทุกประเภทด้วย AI (Mock Data)

📸 Demo

<p align="center"> <img src="./public/image/demo.png" width="700"/> </p>

## 🚀 เริ่มต้นใช้งาน

```bash
npm install
npm run dev
```

เปิด [http://localhost:3000](http://localhost:3000)

---

## 📁 โครงสร้างโปรเจค

```
isan-translator/
├── app/
│   ├── layout.tsx        # Root layout + Prompt font
│   ├── page.tsx          # หน้าหลัก (Tab: อัปโหลด / YouTube / พิมพ์)
│   └── globals.css       # Tailwind + Custom animations
├── components/
│   ├── DropZone.tsx      # Drag & Drop + File picker
│   ├── YoutubeInput.tsx  # YouTube URL input
│   ├── TextInput.tsx     # Text translate
│   ├── ProcessingAnimation.tsx  # AI loading animation (4-8 วิ)
│   └── ResultCard.tsx    # ผลลัพธ์: คำแปล + ปุ่มฟัง + คำอธิบาย
├── lib/
│   └── mockData.ts       # ← แก้ข้อมูลที่นี่!
└── public/
    └── audio/            # ← วาง .mp3 ไว้ที่นี่
```

---

## 🎵 วิธีเพิ่มไฟล์เสียง

วาง `.mp3` ไว้ใน `public/audio/` และแก้ path ใน `lib/mockData.ts`:

```ts
png: {
  audio: "/audio/png_word.mp3",  // ← ชื่อไฟล์ของคุณ
  ...
}
```

ถ้าไม่มีไฟล์ MP3 ระบบจะใช้ Browser TTS (Text-to-Speech) อัตโนมัติ

---

## 📝 แก้ข้อมูล Mock

เปิด `lib/mockData.ts` แก้ได้เลย:

```ts
export const mockData = {
  png: {
    thai: "รูปภาพ",           // คำไทยกลาง
    isan: "ฮูบ",              // คำอีสาน ← แก้ที่นี่
    phonetic: "[ hûːp ]",    // การถอดเสียง
    audio: "/audio/png_word.mp3",
    description: "คำอธิบาย...",
    tags: ["รูปภาพ", "ภาพถ่าย"],
    fileType: "PNG Image"
  },
  // เพิ่มประเภทไฟล์ใหม่ได้เลย
  myformat: {
    ...
  }
}
```

---

## 🎨 รองรับประเภทไฟล์

| ประเภท  | Extension                 |
| ------- | ------------------------- |
| รูปภาพ  | PNG, JPG, JPEG, GIF, WebP |
| วิดีโอ  | MP4, MOV, AVI             |
| เสียง   | MP3, WAV, M4A             |
| เอกสาร  | PDF, DOC, DOCX, TXT       |
| ตาราง   | XLSX, CSV                 |
| YouTube | URL ลิ้งค์                |
| อื่นๆ   | ZIP และทุกนามสกุล         |

---

## ✨ Features

- ✅ Drag & Drop ไฟล์ทุกชนิด
- ✅ วางลิ้งค์ YouTube
- ✅ พิมพ์ข้อความแปล
- ✅ Animation AI processing 4-8 วินาที
- ✅ ปุ่มฟังเสียง (MP3 หรือ TTS fallback)
- ✅ คำแปล + การถอดเสียง + คำอธิบาย + Tags
- ✅ Prompt font ทั้งระบบ
- ✅ Glassmorphism UI
