import { NavLink, Route, Routes } from 'react-router-dom'
import ChatPage from './pages/ChatPage'
import MemoryPage from './pages/MemoryPage'

function App() {
  return (
    <div className="mx-auto min-h-screen max-w-6xl px-4 py-8 text-slate-900 sm:px-6 lg:px-10">
      <header className="mb-8 rounded-2xl border border-amber-100 bg-white/70 p-4 shadow-glow backdrop-blur-sm sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-sm uppercase tracking-[0.2em] text-orange-500">AI Digital Clone</p>
            <h1 className="font-display text-2xl font-semibold sm:text-3xl">Local-first personality assistant</h1>
          </div>
          <nav className="inline-flex rounded-xl bg-slate-900 p-1 text-sm font-medium text-slate-100">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `rounded-lg px-4 py-2 transition ${isActive ? 'bg-orange-400 text-slate-900' : 'hover:bg-slate-700'}`
              }
            >
              Chat
            </NavLink>
            <NavLink
              to="/memory"
              className={({ isActive }) =>
                `rounded-lg px-4 py-2 transition ${isActive ? 'bg-orange-400 text-slate-900' : 'hover:bg-slate-700'}`
              }
            >
              Memory
            </NavLink>
          </nav>
        </div>
      </header>

      <Routes>
        <Route path="/" element={<ChatPage />} />
        <Route path="/memory" element={<MemoryPage />} />
      </Routes>
    </div>
  )
}

export default App
