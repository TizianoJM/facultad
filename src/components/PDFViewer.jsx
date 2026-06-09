import React from 'react'

export default function PDFViewer({ lesson }) {
  if (!lesson) return null

  if (!lesson.hasPdf) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-slate-900 gap-4">
        <div className="text-6xl">📄</div>
        <p className="text-white text-xl font-semibold">Material PDF</p>
        <p className="text-slate-400 text-sm text-center max-w-xs">
          Colocá el archivo PDF en{' '}
          <code className="text-cyan-400 bg-slate-800 px-1.5 py-0.5 rounded text-xs">
            public{lesson.pdfPath}
          </code>{' '}
          y activá <code className="text-cyan-400 bg-slate-800 px-1.5 py-0.5 rounded text-xs">hasPdf: true</code> en curriculum.js
        </p>
      </div>
    )
  }

  return (
    <div className="w-full h-full">
      <iframe
        key={lesson.pdfPath}
        className="w-full h-full border-0"
        src={lesson.pdfPath}
        title={lesson.title}
        type="application/pdf"
      />
    </div>
  )
}
