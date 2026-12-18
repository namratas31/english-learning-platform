import './App.css'

import { Routes, Route, Navigate } from 'react-router-dom'

import Sidebar from './components/Sidebar'
import Navbar from './components/Navbar'
import Practice from './pages/Practice'
import Dashboard from './pages/Dashboard'
import Vocabulary from './pages/Vocabulary'
import Grammar from './pages/Grammar'
import Speaking from './pages/Speaking'
import Interviews from './pages/Interviews'
import Progress from './pages/Progress'

function App() {
  return (
    <div className="flex min-h-screen bg-slate-50">

      {/* Sidebar */}
      <Sidebar />

      {/* Main application area */}
      <div className="flex-1 min-w-0">

        <Navbar />

        {/* Application routes */}
        <Routes>
          <Route
            path="/"
            element={<Navigate to="/dashboard" replace />}
          />

          <Route
            path="/dashboard"
            element={<Dashboard />}
          />

          <Route
            path="/vocabulary"
            element={<Vocabulary />}
          />

          <Route
            path="/practice"
            element={<Practice />}
          />

          <Route
            path="/grammar"
            element={<Grammar />}
          />

          <Route
            path="/speaking"
            element={<Speaking />}
          />

          <Route
            path="/interviews"
            element={<Interviews />}
          />

          <Route
            path="/progress"
            element={<Progress />}
          />
        </Routes>

      </div>
    </div>
  )
}

export default App