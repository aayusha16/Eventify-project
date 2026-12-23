
import { useNavigate } from 'react-router-dom'

function OrganizerDashboard() {
  const navigate = useNavigate()

  const menuItems = [
    { label: 'Dashboard', icon: '▦' },
    { label: 'My Events', icon: '▣' },
    { label: 'Organization Profile', icon: '♙' },
  ]

  return (
    <div className="min-h-screen bg-[#F4EEFF] flex flex-col md:flex-row">

      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-white border-r border-gray-100 flex flex-col md:min-h-screen">

        <div className="px-6 py-6 flex items-center gap-3">
          <div className="bg-[#6C4CEB] text-white rounded-lg w-9 h-9 flex items-center justify-center font-bold">
            E
          </div>

          <span className="text-xl font-bold text-[#172554]">
            Eventify
          </span>
        </div>

        <nav className="px-4 space-y-2 flex-1">
          {menuItems.map((item) => (
            <button
              key={item.label}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-gray-600 hover:bg-purple-50 hover:text-purple-700"
            >
              <span className="text-lg">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-100">
          <button
            onClick={() => navigate('/login')}
            className="w-full text-left px-4 py-3 text-red-500 hover:bg-red-50 rounded-lg text-sm font-medium"
          >
            ↪ Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 p-5 md:p-8">

        <div className="max-w-7xl mx-auto">

          {/* Header */}
          <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">

            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-[#172554]">
                Organizer Dashboard
              </h1>

              <p className="text-gray-500 text-sm mt-1">
                Welcome back! Manage your events here.
              </p>
            </div>

            <button
              onClick={() => navigate('/create-event')}
              className="bg-[#6C4CEB] hover:bg-purple-700 text-white px-5 py-3 rounded-lg text-sm font-semibold shadow-md"
            >
              + Create New Event
            </button>

          </header>

          {/* Organization Information */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6">

            <p className="text-gray-500 text-sm">
              Your Organization
            </p>

            <h2 className="text-xl font-bold text-[#172554] mt-2">
              Organization Name
            </h2>

            <p className="text-gray-500 text-sm mt-1">
              Manage your organization's events and activities.
            </p>

          </div>

          {/* Statistics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">

            {[
              { title: 'Total Events', value: '0', icon: '▦' },
              { title: 'Approved Events', value: '0', icon: '✓' },
              { title: 'Pending Events', value: '0', icon: '◷' },
              { title: 'Rejected Events', value: '0', icon: '×' },
            ].map((card) => (
              <div
                key={card.title}
                className="bg-white rounded-xl p-5 shadow-sm border border-gray-100"
              >
                <div className="flex items-center justify-between">
                  <p className="text-gray-500 text-sm">
                    {card.title}
                  </p>

                  <span className="bg-purple-50 text-purple-600 rounded-lg p-2 text-lg">
                    {card.icon}
                  </span>
                </div>

                <h2 className="text-3xl font-bold text-[#172554] mt-5">
                  {card.value}
                </h2>
              </div>
            ))}

          </div>

          {/* My Events */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">

              <div>
                <h2 className="text-lg font-bold text-[#172554]">
                  My Events
                </h2>

                <p className="text-gray-500 text-xs mt-1">
                  View and manage your event submissions.
                </p>
              </div>

              <button
                onClick={() => navigate('/create-event')}
                className="text-purple-600 text-sm font-semibold hover:underline"
              >
                + Add Event
              </button>

            </div>

            <div className="text-center py-12">

              <div className="text-5xl mb-4">
                🎟️
              </div>

              <h3 className="font-semibold text-gray-700">
                No events yet
              </h3>

              <p className="text-gray-500 text-sm mt-2">
                Start by creating your first event.
              </p>

              <button
                onClick={() => navigate('/create-event')}
                className="mt-5 bg-[#6C4CEB] hover:bg-purple-700 text-white px-5 py-2.5 rounded-lg text-sm font-semibold"
              >
                Create Your First Event
              </button>

            </div>

          </div>

        </div>
      </main>
    </div>
  )
}

export default OrganizerDashboard
