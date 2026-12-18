import './App.css'
import Sidebar from './components/Sidebar'
import Navbar from './components/Navbar'
import Dashboard from './pages/Dashboard'

function App() {
  return (
    <div className="flex min-h-screen bg-slate-50">

      {/* Left navigation */}
      <Sidebar />

      {/* Main application area */}
      <div className="flex-1 min-w-0">

        <Navbar />

        {/* Dashboard page */}
        <Dashboard />

      </div>
    </div>
  )
}

export default App