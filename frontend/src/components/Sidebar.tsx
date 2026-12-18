import { NavLink } from 'react-router-dom'

function Sidebar() {

  const navigationItems = [
    { name: "Overview", path: "/dashboard" },
    { name: "Daily Vocabulary", path: "/vocabulary" },
    { name: "Practice", path: "/practice" },
    { name: "Grammar Lab", path: "/grammar" },
    { name: "Speaking Practice", path: "/speaking" },
    { name: "Mock Interviews", path: "/interviews" },
    { name: "My Progress", path: "/progress" },
  ]

  return (
    <aside className="w-64 min-h-screen bg-white border-r border-slate-200 p-6">

      {/* Application branding */}
      <div className="mb-10">
        <h2 className="text-xl font-bold text-indigo-600">
          English Learning
        </h2>

        <p className="text-sm text-slate-500 mt-1">
          Your learning space
        </p>
      </div>

      {/* Navigation menu */}
      <nav>
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">
          Menu
        </p>

        <ul className="space-y-2">
          {navigationItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                end
                className={({ isActive }) =>
                  `block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-indigo-50 text-indigo-600"
                      : "text-slate-600 hover:bg-slate-50"
                  }`
                }
              >
                {item.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

    </aside>
  )
}

export default Sidebar