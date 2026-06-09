import React from 'react'
import { AppProvider, useApp } from './context/AppContext'
import ProfileSelector from './components/ProfileSelector'
import Dashboard from './components/Dashboard'
import CourseView from './components/CourseView'

function AppRoutes() {
  const { state } = useApp()

  if (!state.loaded) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-slate-400 text-lg">Cargando...</div>
      </div>
    )
  }

  if (state.view === 'profile') return <ProfileSelector />
  if (state.view === 'dashboard') return <Dashboard />
  if (state.view === 'course') return <CourseView />

  return <ProfileSelector />
}

export default function App() {
  return (
    <AppProvider>
      <AppRoutes />
    </AppProvider>
  )
}
