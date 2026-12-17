import './App.css'
import Sidebar from './components/Sidebar'
import Navbar from './components/Navbar'

function App() {
  return (
    <div className="flex min-h-screen bg-slate-50">

      {/* Left navigation */}
      <Sidebar />

      {/* Main application area */}
      <div className="flex-1 min-w-0">

        {/* Top navigation */}
        <Navbar />

        {/* Dashboard content */}
        <div className="p-8">
          <h2 className="text-2xl font-bold text-slate-800">
            Welcome back, Namrata!
          </h2>

          <p className="mt-2 text-slate-500">
            Let's continue improving your English today.
          </p>
        </div>

      </div>
    </div>
  )
}

export default App