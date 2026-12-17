function Sidebar() {
  const navigationItems = [
    "Overview",
    "Daily Vocabulary",
    "Practice",
    "Grammar Lab",
    "Speaking Practice",
    "Mock Interviews",
    "My Progress",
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
          {navigationItems.map((item, index) => (
            <li key={item}>
              <a
                href={`#section-${index}`}
                aria-current={index === 0 ? "page" : undefined}
                className={`block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  index === 0
                    ? "bg-indigo-50 text-indigo-600"
                    : "text-slate-600 hover:bg-slate-50"
                }`}
              >
                {item}
              </a>
            </li>
          ))}
        </ul>
      </nav>

    </aside>
  )
}

export default Sidebar