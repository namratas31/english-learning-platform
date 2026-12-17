function Navbar() {
  return (
    <header className="flex items-center justify-between bg-white border-b border-slate-200 px-8 py-4">

      {/* Page title */}
      <div>
        <h1 className="text-xl font-semibold text-slate-800">
          Overview
        </h1>

        <p className="text-sm text-slate-500 mt-1">
          Your learning dashboard
        </p>
      </div>

      {/* User profile */}
      <div className="flex items-center gap-3">

        {/* User initials */}
        <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center">
          <span className="text-indigo-600 font-semibold">
            NS
          </span>
        </div>

        {/* User details */}
        <div>
          <p className="text-sm font-semibold text-slate-800">
            Namrata
          </p>

          <p className="text-xs text-slate-500">
            Learner
          </p>
        </div>

      </div>

    </header>
  )
}

export default Navbar