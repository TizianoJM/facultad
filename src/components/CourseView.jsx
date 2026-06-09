import React, { useEffect } from 'react'
import { useApp } from '../context/AppContext'
import { getSubjectById, getTotalLessons, getAllLessons } from '../data/curriculum'
import Sidebar from './Sidebar'
import VideoPlayer from './VideoPlayer'
import PDFViewer from './PDFViewer'

function CourseHeader({ subject, profile, totalLessons, completedCount }) {
  const { state, dispatch } = useApp()
  const pct = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0

  return (
    <header className="flex items-center justify-between px-4 py-3 bg-header border-b border-white/10 z-10">
      <div className="flex items-center gap-3">
        <button
          onClick={() => dispatch({ type: 'TOGGLE_SIDEBAR' })}
          className="p-1.5 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors"
          title="Mostrar/ocultar panel"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        <button
          onClick={() => dispatch({ type: 'BACK_TO_DASHBOARD' })}
          className="p-1.5 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors"
          title="Volver al inicio"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <span className="text-white font-semibold text-sm hidden sm:block">
          {subject.name}
        </span>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-cyan-600 flex items-center justify-center text-xs font-bold text-white">
            {profile.avatar}
          </div>
          <span className="text-white/80 text-sm hidden md:block">{profile.nombre}</span>
        </div>

        <div className="text-right">
          <p className="text-white/70 text-xs leading-tight">Tu progreso</p>
          <p className="text-white font-semibold text-sm">
            {completedCount} de {totalLessons}{' '}
            <span className="text-white/60 font-normal">({pct}%)</span>
          </p>
        </div>
      </div>
    </header>
  )
}

export default function CourseView() {
  const { state, dispatch } = useApp()
  const subject = getSubjectById(state.currentSubjectId)
  const profile = state.perfiles[state.currentProfileId]
  const pid = state.currentProfileId
  const completados = state.progreso[pid][state.currentSubjectId].completados
  const totalLessons = getTotalLessons(state.currentSubjectId)
  const allLessons = getAllLessons(state.currentSubjectId)

  const currentLesson = allLessons.find(l => l.id === state.currentLessonId) || null

  useEffect(() => {
    if (!state.currentLessonId && allLessons.length > 0) {
      const firstIncomplete = allLessons.find(l => !completados.includes(l.id))
      dispatch({ type: 'SELECT_LESSON', payload: (firstIncomplete || allLessons[0]).id })
    }
  }, [state.currentSubjectId])

  if (!subject) return null

  return (
    <div className="h-screen flex flex-col bg-slate-950 overflow-hidden">
      <CourseHeader
        subject={subject}
        profile={profile}
        totalLessons={totalLessons}
        completedCount={completados.length}
      />

      <div className="flex flex-1 overflow-hidden">
        {state.sidebarOpen && (
          <div className="w-80 lg:w-96 flex-shrink-0 overflow-hidden">
            <Sidebar />
          </div>
        )}

        <div className="flex-1 overflow-hidden">
          {currentLesson?.type === 'pdf' ? (
            <PDFViewer lesson={currentLesson} />
          ) : (
            <VideoPlayer lesson={currentLesson} />
          )}
        </div>
      </div>
    </div>
  )
}
