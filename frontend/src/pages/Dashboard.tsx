function Dashboard() {
  const stats = [
    {
      label: "Words Learned",
      value: "128",
      description: "Keep growing your vocabulary",
      color: "bg-indigo-50 text-indigo-700",
    },
    {
      label: "Day Streak",
      value: "5 days",
      description: "Keep your learning streak alive",
      color: "bg-orange-50 text-orange-700",
    },
    {
      label: "Practice Accuracy",
      value: "86%",
      description: "Great work! Keep improving",
      color: "bg-emerald-50 text-emerald-700",
    },
  ]

  return (
    <main className="p-8 space-y-8">

      {/* Welcome section */}
      <section>
        <h2 className="text-2xl font-bold text-slate-800">
          Good evening, Namrata! 👋
        </h2>

        <p className="mt-2 text-slate-500">
          Ready to make progress with your English today?
        </p>
      </section>

      {/* Statistics section */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-white border border-slate-200 rounded-xl p-6"
          >
            <p className="text-sm text-slate-500">
              {stat.label}
            </p>

            <h3 className={`text-3xl font-bold mt-3 ${stat.color.split(" ")[1]}`}>
              {stat.value}
            </h3>

            <p className="text-xs text-slate-400 mt-2">
              {stat.description}
            </p>
          </div>
        ))}

      </section>

      {/* Word of the day */}
      <section className="bg-white border border-slate-200 rounded-xl p-6">

        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-slate-800">
            Word of the Day
          </h3>

          <span className="text-xs font-medium bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full">
            Daily Vocabulary
          </span>
        </div>

        <div className="mt-6">
          <h2 className="text-3xl font-bold text-indigo-600">
            Meticulous
          </h2>

          <p className="text-sm text-slate-400 mt-1">
            Adjective · /məˈtɪkjələs/
          </p>

          <p className="text-slate-600 mt-4">
            Meaning: Showing great attention to detail;
            being very careful and precise.
          </p>

          <div className="bg-slate-50 rounded-lg p-4 mt-4">
            <p className="text-sm text-slate-500">
              Example sentence
            </p>

            <p className="text-slate-700 mt-1 italic">
              "She is meticulous about her work."
            </p>
          </div>
        </div>

      </section>

      {/* Quick actions */}
      <section>
        <h3 className="text-lg font-semibold text-slate-800 mb-4">
          Continue Learning
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <h4 className="font-semibold text-slate-800">
              Vocabulary Practice
            </h4>

            <p className="text-sm text-slate-500 mt-2">
              Test your knowledge with interactive exercises.
            </p>

            <button className="mt-5 text-sm font-medium text-indigo-600 hover:text-indigo-800">
              Start practicing →
            </button>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <h4 className="font-semibold text-slate-800">
              AI Speaking Practice
            </h4>

            <p className="text-sm text-slate-500 mt-2">
              Improve your fluency through AI conversations.
            </p>

            <button className="mt-5 text-sm font-medium text-indigo-600 hover:text-indigo-800">
              Start speaking →
            </button>
          </div>

        </div>
      </section>

    </main>
  )
}

export default Dashboard
