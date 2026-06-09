import React, { useState } from 'react'
import { useApp } from '../context/AppContext'

function ProfileCard({ profileId, profile, onSelect }) {
  const { dispatch } = useApp()
  const [editing, setEditing] = useState(false)
  const [tempName, setTempName] = useState(profile.nombre)

  function saveEdit(e) {
    e.stopPropagation()
    if (tempName.trim()) {
      dispatch({ type: 'UPDATE_PROFILE_NAME', payload: { profileId, nombre: tempName.trim() } })
    }
    setEditing(false)
  }

  const colors = profileId === 'p1'
    ? 'from-cyan-600 to-cyan-800'
    : 'from-violet-600 to-violet-800'

  return (
    <div
      onClick={() => !editing && onSelect(profileId)}
      className="relative flex flex-col items-center gap-5 p-8 rounded-2xl bg-slate-800 border-2 border-transparent hover:border-cyan-400 transition-all duration-200 cursor-pointer group w-52"
    >
      <div className={`w-24 h-24 rounded-full bg-gradient-to-br ${colors} flex items-center justify-center text-2xl font-bold text-white shadow-lg group-hover:scale-105 transition-transform select-none`}>
        {profile.avatar}
      </div>

      {editing ? (
        <div className="flex flex-col items-center gap-2 w-full" onClick={e => e.stopPropagation()}>
          <input
            autoFocus
            value={tempName}
            onChange={e => setTempName(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') saveEdit(e); if (e.key === 'Escape') setEditing(false) }}
            className="w-full text-center bg-slate-700 text-white border border-cyan-400 rounded-lg px-3 py-1 text-sm outline-none"
            maxLength={20}
          />
          <button onClick={saveEdit} className="text-xs text-cyan-400 hover:text-cyan-300">Guardar</button>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-1">
          <span className="text-lg font-semibold text-white">{profile.nombre}</span>
          <button
            onClick={e => { e.stopPropagation(); setEditing(true); setTempName(profile.nombre) }}
            className="text-xs text-slate-500 hover:text-slate-300 transition-colors"
          >
            Editar nombre
          </button>
        </div>
      )}
    </div>
  )
}

export default function ProfileSelector() {
  const { state, dispatch } = useApp()

  const profiles = [
    { id: 'p1', ...state.perfiles.p1 },
    { id: 'p2', ...state.perfiles.p2 }
  ]

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center px-4">
      <div className="text-center mb-14">
        <div className="text-5xl mb-4">📚</div>
        <h1 className="text-4xl font-bold text-white mb-2 tracking-tight">EstudioAM-AGA</h1>
        <p className="text-slate-400 text-lg">Análisis Matemático · Álgebra y Geometría Analítica</p>
      </div>

      <p className="text-slate-400 mb-8 text-sm uppercase tracking-widest">¿Quién estudia hoy?</p>

      <div className="flex gap-8 flex-wrap justify-center">
        {profiles.map(p => (
          <ProfileCard
            key={p.id}
            profileId={p.id}
            profile={p}
            onSelect={id => dispatch({ type: 'SELECT_PROFILE', payload: id })}
          />
        ))}
      </div>
    </div>
  )
}
