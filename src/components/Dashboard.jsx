import React from 'react'
import { useApp } from '../context/AppContext'
import { subjects, getTotalLessons, generatePendingVideosTxt } from '../data/curriculum'

function downloadTxt(subjectId, subjectName) {
  const content = generatePendingVideosTxt(subjectId)
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `videos-pendientes-${subjectId}.txt`
  a.click()
  URL.revokeObjectURL(url)
}

function SubjectCard({ subject }) {
  const { state, dispatch } = useApp()
  const pid = state.currentProfileId
  const total = getTotalLessons(subject.id)
  const completed = state.progreso[pid][subject.id].completados.length
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0

  return (
    <div className="relative flex flex-col rounded-2xl bg-slate-800 border-2 border-transparent hover:border-cyan-400 transition-all duration-200 overflow-hidden group">
      <button
        onClick={() => dispatch({ type: 'SELECT_SUBJECT', payload: subject.id })}
        className="text-left p-7 flex-1"
      >
        <div className="flex items-start justify-between mb-5">
          <span className="text-4xl select-none">{subject.icon}</span>
          <span className="text-sm text-slate-400 bg-slate-700 px-3 py-1 rounded-full">
            {completed} / {total} clases
          </span>
        </div>

        <h3 className="text-xl font-bold text-white mb-1 group-hover:text-cyan-300 transition-colors">
          {subject.name}
        </h3>
        <p className="text-sm text-slate-500 mb-5">{subject.units.length} unidades</p>

        <div className="w-full bg-slate-700 rounded-full h-2.5 mb-2">
          <div
            className="h-2.5 rounded-full transition-all duration-500"
            style={{ width: `${pct}%`, backgroundColor: subject.color }}
          />
        </div>
        <div className="flex justify-between text-xs text-slate-500">
          <span>{pct}% completado</span>
          {pct === 100 && <span className="text-green-400 font-semibold">Completada</span>}
        </div>
      </button>

      <div className="border-t border-slate-700 px-7 py-3">
        <button
          onClick={() => downloadTxt(subject.id, subject.name)}
          className="flex items-center gap-2 text-xs text-slate-400 hover:text-cyan-400 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          Descargar videos pendientes
        </button>
      </div>
    </div>
  )
}

export default function Dashboard() {
  const { state, dispatch } = useApp()
  const profile = state.perfiles[state.currentProfileId]

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      <header className="bg-header px-6 py-4 flex items-center justify-between border-b border-slate-700/50">
        <div className="flex items-center gap-3">
          <span className="text-xl font-bold text-white">EstudioAM-AGA</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-cyan-600 flex items-center justify-center text-xs font-bold text-white">
              {profile.avatar}
            </div>
            <span className="text-slate-200 text-sm font-medium">{profile.nombre}</span>
          </div>
          <button
            onClick={() => dispatch({ type: 'BACK_TO_PROFILES' })}
            className="text-sm text-slate-400 hover:text-white transition-colors border border-slate-600 hover:border-slate-400 px-3 py-1.5 rounded-lg"
          >
            Cambiar perfil
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-3xl mx-auto w-full px-6 py-12">
        <div className="mb-10">
          <h2 className="text-3xl font-bold text-white mb-2">Mis materias</h2>
          <p className="text-slate-500">Seleccioná una materia para estudiar</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {subjects.map(subject => (
            <SubjectCard key={subject.id} subject={subject} />
          ))}
        </div>
      </main>
    </div>
  )
}
