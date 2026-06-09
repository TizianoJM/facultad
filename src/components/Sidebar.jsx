import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { getSubjectById } from '../data/curriculum'

function LessonItem({ lesson, isActive, isCompleted, onSelect, onToggle }) {
  const isPdf = lesson.type === 'pdf'

  return (
    <div
      className={`flex items-center gap-3 px-4 py-2.5 cursor-pointer transition-colors group ${
        isActive ? 'bg-cyan-50 border-r-2 border-cyan-500' : 'hover:bg-gray-50'
      }`}
      onClick={() => onSelect(lesson.id)}
    >
      {isPdf ? (
        <svg className="w-4 h-4 text-slate-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ) : (
        <svg className="w-4 h-4 text-slate-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )}

      <span className={`flex-1 text-sm leading-snug ${isActive ? 'text-cyan-700 font-medium' : 'text-slate-700'}`}>
        {lesson.title}
      </span>

      {!isPdf && lesson.duration && lesson.duration !== '00:00' && (
        <span className="text-xs text-slate-400 flex-shrink-0">{lesson.duration}</span>
      )}

      <button
        onClick={e => { e.stopPropagation(); onToggle(lesson.id) }}
        title={isCompleted ? 'Marcar como no completado' : 'Marcar como completado'}
        className={`w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-colors ${
          isCompleted
            ? 'bg-cyan-500 border-cyan-500 text-white'
            : 'border-slate-300 hover:border-cyan-400'
        }`}
      >
        {isCompleted && (
          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        )}
      </button>
    </div>
  )
}

function UnitItem({ unit, completados, currentLessonId, onSelect, onToggle }) {
  const completedCount = unit.lessons.filter(l => completados.includes(l.id)).length
  const isAllDone = completedCount === unit.lessons.length
  const [expanded, setExpanded] = useState(
    unit.lessons.some(l => l.id === currentLessonId) || completedCount === 0
  )

  return (
    <div className="border-b border-gray-100">
      <button
        onClick={() => setExpanded(e => !e)}
        className="w-full flex items-center justify-between px-4 py-3 hover:bg-gray-50 transition-colors"
      >
        <div className="flex-1 text-left">
          <span className={`text-sm font-semibold leading-snug ${isAllDone ? 'text-green-600' : 'text-slate-800'}`}>
            {unit.name}
          </span>
        </div>
        <div className="flex items-center gap-2 ml-3 flex-shrink-0">
          <span className="text-xs text-slate-400">{completedCount}/{unit.lessons.length}</span>
          <svg
            className={`w-4 h-4 text-slate-400 transition-transform ${expanded ? 'rotate-180' : ''}`}
            fill="none" viewBox="0 0 24 24" stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </button>

      {expanded && (
        <div className="bg-white">
          {unit.lessons.map(lesson => (
            <LessonItem
              key={lesson.id}
              lesson={lesson}
              isActive={lesson.id === currentLessonId}
              isCompleted={completados.includes(lesson.id)}
              onSelect={onSelect}
              onToggle={onToggle}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default function Sidebar() {
  const { state, dispatch } = useApp()
  const subject = getSubjectById(state.currentSubjectId)
  const pid = state.currentProfileId
  const completados = state.progreso[pid][state.currentSubjectId].completados

  function handleSelect(lessonId) {
    dispatch({ type: 'SELECT_LESSON', payload: lessonId })
  }

  function handleToggle(lessonId) {
    dispatch({
      type: 'TOGGLE_COMPLETE',
      payload: { profileId: pid, subjectId: state.currentSubjectId, lessonId }
    })
  }

  if (!subject) return null

  return (
    <div className="flex flex-col h-full bg-white border-r border-gray-200">
      <div className="px-4 py-4 bg-header border-b border-white/10">
        <h2 className="text-sm font-semibold text-white/90 uppercase tracking-wider">
          Contenido del curso
        </h2>
      </div>

      <div className="flex-1 overflow-y-auto">
        {subject.units.map(unit => (
          <UnitItem
            key={unit.id}
            unit={unit}
            completados={completados}
            currentLessonId={state.currentLessonId}
            onSelect={handleSelect}
            onToggle={handleToggle}
          />
        ))}
      </div>
    </div>
  )
}
