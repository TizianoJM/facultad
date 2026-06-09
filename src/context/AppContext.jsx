import React, { createContext, useContext, useReducer, useEffect, useRef } from 'react'

const AppContext = createContext(null)

const defaultProgress = {
  perfiles: {
    p1: { nombre: 'Perfil 1', avatar: 'P1' },
    p2: { nombre: 'Perfil 2', avatar: 'P2' }
  },
  progreso: {
    p1: { algebra: { completados: [] }, analisis: { completados: [] } },
    p2: { algebra: { completados: [] }, analisis: { completados: [] } }
  }
}

const initialState = {
  view: 'profile',
  currentProfileId: null,
  currentSubjectId: null,
  currentLessonId: null,
  sidebarOpen: true,
  loaded: false,
  ...defaultProgress
}

function reducer(state, action) {
  switch (action.type) {
    case 'LOAD_DATA':
      return {
        ...state,
        perfiles: action.payload.perfiles,
        progreso: action.payload.progreso,
        loaded: true
      }

    case 'SELECT_PROFILE':
      return {
        ...state,
        currentProfileId: action.payload,
        view: 'dashboard',
        currentSubjectId: null,
        currentLessonId: null
      }

    case 'SELECT_SUBJECT': {
      return {
        ...state,
        currentSubjectId: action.payload,
        currentLessonId: null,
        view: 'course'
      }
    }

    case 'SELECT_LESSON':
      return { ...state, currentLessonId: action.payload }

    case 'TOGGLE_COMPLETE': {
      const { profileId, subjectId, lessonId } = action.payload
      const prev = state.progreso[profileId][subjectId].completados
      const isCompleted = prev.includes(lessonId)
      const next = isCompleted ? prev.filter(id => id !== lessonId) : [...prev, lessonId]
      return {
        ...state,
        progreso: {
          ...state.progreso,
          [profileId]: {
            ...state.progreso[profileId],
            [subjectId]: { completados: next }
          }
        }
      }
    }

    case 'UPDATE_PROFILE_NAME': {
      const { profileId, nombre } = action.payload
      return {
        ...state,
        perfiles: {
          ...state.perfiles,
          [profileId]: { ...state.perfiles[profileId], nombre }
        }
      }
    }

    case 'BACK_TO_DASHBOARD':
      return { ...state, view: 'dashboard', currentSubjectId: null, currentLessonId: null }

    case 'BACK_TO_PROFILES':
      return { ...state, view: 'profile', currentProfileId: null, currentSubjectId: null, currentLessonId: null }

    case 'TOGGLE_SIDEBAR':
      return { ...state, sidebarOpen: !state.sidebarOpen }

    default:
      return state
  }
}

const STORAGE_KEY = 'estudio-am-aga-progress'

function saveToLocal(data) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)) } catch (_) {}
}

function loadFromLocal() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch (_) { return null }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState)
  const saveTimer = useRef(null)
  const isFirstLoad = useRef(true)

  useEffect(() => {
    // Load from localStorage immediately (works offline)
    const local = loadFromLocal()
    if (local) {
      dispatch({ type: 'LOAD_DATA', payload: local })
    }
    // Also try server to sync (overwrites only if server has data)
    fetch('/api/progress')
      .then(r => r.json())
      .then(data => {
        dispatch({ type: 'LOAD_DATA', payload: data })
        saveToLocal(data)
      })
      .catch(() => {
        if (!local) dispatch({ type: 'LOAD_DATA', payload: defaultProgress })
      })
  }, [])

  useEffect(() => {
    if (!state.loaded) return
    if (isFirstLoad.current) { isFirstLoad.current = false; return }

    // Save to localStorage immediately — never fails
    const data = { perfiles: state.perfiles, progreso: state.progreso }
    saveToLocal(data)

    // Also save to server (debounced backup)
    if (saveTimer.current) clearTimeout(saveTimer.current)
    saveTimer.current = setTimeout(() => {
      fetch('/api/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      }).catch(() => {})
    }, 800)

    return () => clearTimeout(saveTimer.current)
  }, [state.progreso, state.perfiles, state.loaded])

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
