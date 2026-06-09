import React from 'react'

export default function VideoPlayer({ lesson }) {
  if (!lesson) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-black text-slate-500">
        <p>Seleccioná un video del panel izquierdo</p>
      </div>
    )
  }

  if (!lesson.youtubeId || lesson.youtubeId === 'PENDIENTE' || lesson.youtubeId === null) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-black gap-4">
        <div className="text-6xl">🎬</div>
        <p className="text-white text-xl font-semibold">{lesson.title}</p>
        <p className="text-slate-400 text-sm">Video próximamente disponible</p>
      </div>
    )
  }

  return (
    <div className="w-full h-full bg-black">
      <iframe
        key={lesson.youtubeId}
        className="w-full h-full"
        src={`https://www.youtube-nocookie.com/embed/${lesson.youtubeId}?rel=0&modestbranding=1`}
        title={lesson.title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
    </div>
  )
}
