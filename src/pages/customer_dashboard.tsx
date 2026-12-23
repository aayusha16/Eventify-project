
import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import api from '../api/axios'

interface User {
  id: number
  name: string
  email: string
  roles: string[]
}

interface DashboardLocationState {
  user?: User
  toast?: string
}

type Tab =
  | 'Overview'
  | 'My Tickets'
  | 'Personal Information'
  | 'Account Settings'

function CustomerDashboard() {
  const navigate = useNavigate()
  const location = useLocation()

  // Get the logged-in user's information from login navigation.
  const locationState = location.state as DashboardLocationState | null
  const initialUser = locationState?.user ?? null

  const [user, setUser] = useState<User | null>(initialUser)
  const [activeTab, setActiveTab] = useState<Tab>('Overview')
  const [notifications, setNotifications] = useState(true)
  const [privacy, setPrivacy] = useState(true)
  const [loading, setLoading] = useState(!initialUser)
  const [error, setError] = useState('')

  // Fetch the profile if the page is refreshed and navigation state is lost.
  useEffect(() => {
    if (initialUser) return

    const fetchProfile = async () => {
      try {
        const response = await api.get('/profile')
        const profile = response.data.user ?? response.data
        setUser(profile)
      } catch {
        setError('Unable to load your profile. Please log in again.')
      } finally {
        setLoading(false)
      }
    }

    fetchProfile()
  }, [])

  // Logout using the Rails session endpoint.
  const handleLogout = async () => {
    try {
      await api.delete('/logout')
      navigate('/login', { replace: true })
    } catch {
      setError('Logout failed. Please try again.')
    }
  }

  const menuItems: { name: Tab; icon: string }[] = [
    { name: 'Overview', icon: '▦' },
    { name: 'My Tickets', icon: '▤' },
    { name: 'Personal Information', icon: '♙' },
    { name: 'Account Settings', icon: '⚙' },
  ]

  const firstName = user?.name?.trim().split(' ')[0] || 'Customer'

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f4f0ff]">
        <p className="text-sm font-medium text-purple-700">
          Loading your dashboard...
        </p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#f3f0fb] text-gray-800">

      {/* Top Navigation */}
      <header className="sticky top-0 z-10 border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-[1500px] items-center justify-between px-5 py-4 sm:px-8">

          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-3"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-700 text-lg font-bold text-white">
              E
            </div>
            <span className="text-xl font-bold tracking-tight text-[#192957]">
              Eventify
            </span>
          </button>

          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold text-gray-800">
                {user?.name || 'Customer'}
              </p>
              <p className="text-xs text-gray-500">Customer Account</p>
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-100 font-bold text-purple-700">
              {user?.name?.charAt(0).toUpperCase() || 'C'}
            </div>
          </div>

        </div>
      </header>

      <div className="mx-auto grid max-w-[1500px] grid-cols-1 lg:grid-cols-[260px_1fr]">

        {/* Sidebar */}
        <aside className="border-b border-gray-200 bg-[#192957] px-4 py-6 text-white lg:min-h-[calc(100vh-73px)] lg:border-b-0 lg:px-5">

          <div className="mb-8 px-3">
            <p className="text-[10px] font-semibold uppercase tracking-[2px] text-purple-300">
              Customer Portal
            </p>
            <h2 className="mt-2 text-lg font-bold">
              My Account
            </h2>
          </div>

          <nav className="grid grid-cols-2 gap-2 lg:grid-cols-1">
            {menuItems.map((item) => (
              <button
                key={item.name}
                onClick={() => setActiveTab(item.name)}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium transition ${
                  activeTab === item.name
                    ? 'bg-purple-600 text-white shadow-lg'
                    : 'text-gray-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                {item.name}
              </button>
            ))}
          </nav>

          <div className="mt-8 border-t border-white/10 pt-5">
            <button
              onClick={handleLogout}
              className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-red-300 transition hover:bg-red-500/10 hover:text-red-200"
            >
              <span className="text-lg">⇥</span>
              Logout
            </button>
          </div>

          <div className="mt-10 hidden rounded-xl border border-white/10 bg-white/5 p-4 lg:block">
            <p className="text-sm font-semibold">Enjoying Eventify?</p>
            <p className="mt-2 text-xs leading-5 text-gray-300">
              Discover events, find new experiences and keep your tickets organized.
            </p>
          </div>

        </aside>

        {/* Main Content */}
        <main className="min-w-0 px-4 py-7 sm:px-8 sm:py-9">

          {error && (
            <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              {error}
            </div>
          )}

          {/* OVERVIEW */}
          {activeTab === 'Overview' && (
            <div className="space-y-7">

              <section className="overflow-hidden rounded-2xl bg-gradient-to-r from-[#192957] to-[#49318e] p-6 text-white shadow-lg sm:p-9">
                <p className="text-sm font-medium text-purple-200">
                  CUSTOMER DASHBOARD
                </p>

                <h1 className="mt-3 text-2xl font-bold sm:text-3xl">
                  Welcome back, {firstName}!
                </h1>

                <p className="mt-3 max-w-xl text-sm leading-6 text-purple-100">
                  Your next unforgettable experience starts here.
                  Explore events and keep track of your tickets all in one place.
                </p>

                <button
                  onClick={() => navigate('/')}
                  className="mt-6 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-purple-800 transition hover:bg-purple-100"
                >
                  Explore Events →
                </button>
              </section>

              <section>
                <div className="mb-4">
                  <h2 className="text-lg font-bold text-[#192957]">
                    Your Account
                  </h2>
                  <p className="mt-1 text-sm text-gray-500">
                    A quick look at your Eventify account.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

                  <div className="rounded-2xl border border-purple-100 bg-white p-5 shadow-sm">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-100 text-xl text-purple-700">
                      ♙
                    </div>
                    <h3 className="mt-4 font-semibold text-gray-800">
                      Personal Profile
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-gray-500">
                      Manage your personal account information.
                    </p>
                    <button
                      onClick={() => setActiveTab('Personal Information')}
                      className="mt-4 text-xs font-semibold text-purple-700 hover:text-purple-900"
                    >
                      View Profile →
                    </button>
                  </div>

                  <div className="rounded-2xl border border-purple-100 bg-white p-5 shadow-sm">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-xl text-blue-700">
                      ▤
                    </div>
                    <h3 className="mt-4 font-semibold text-gray-800">
                      My Tickets
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-gray-500">
                      Access your event tickets and booking history.
                    </p>
                    <button
                      onClick={() => setActiveTab('My Tickets')}
                      className="mt-4 text-xs font-semibold text-purple-700 hover:text-purple-900"
                    >
                      View Tickets →
                    </button>
                  </div>

                  <div className="rounded-2xl border border-purple-100 bg-white p-5 shadow-sm">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-xl text-amber-700">
                      ⚙
                    </div>
                    <h3 className="mt-4 font-semibold text-gray-800">
                      Account Settings
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-gray-500">
                      Manage your preferences and account settings.
                    </p>
                    <button
                      onClick={() => setActiveTab('Account Settings')}
                      className="mt-4 text-xs font-semibold text-purple-700 hover:text-purple-900"
                    >
                      Manage Settings →
                    </button>
                  </div>

                </div>
              </section>

              <section className="rounded-2xl border border-purple-100 bg-white p-6 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="font-bold text-[#192957]">
                      Recent Activity
                    </h2>
                    <p className="mt-1 text-xs text-gray-500">
                      Your Eventify account activity.
                    </p>
                  </div>
                  <span className="rounded-full bg-purple-50 px-3 py-1.5 text-xs font-medium text-purple-700">
                    Account Active
                  </span>
                </div>

                <div className="mt-6 flex flex-col items-center justify-center rounded-xl border border-dashed border-purple-200 bg-purple-50/40 px-5 py-10 text-center">
                  <span className="text-3xl text-purple-400">✦</span>
                  <h3 className="mt-3 text-sm font-semibold text-gray-800">
                    Ready for your next event?
                  </h3>
                  <p className="mt-2 max-w-sm text-xs leading-5 text-gray-500">
                    Your booking activity will appear here once you start booking events.
                  </p>
                </div>
              </section>

            </div>
          )}

          {/* MY TICKETS */}
          {activeTab === 'My Tickets' && (
            <section>
              <h1 className="text-2xl font-bold text-[#192957]">
                My Tickets
              </h1>
              <p className="mt-2 text-sm text-gray-500">
                View and manage your event bookings.
              </p>

              <div className="mt-7 flex flex-col items-center justify-center rounded-2xl border border-purple-100 bg-white px-5 py-16 text-center shadow-sm">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-purple-100 text-3xl text-purple-700">
                  ▤
                </div>
                <h2 className="mt-5 text-lg font-bold text-gray-800">
                  No tickets yet
                </h2>
                <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
                  When you book an event, your tickets and booking details will appear here.
                </p>
                <button
                  onClick={() => navigate('/')}
                  className="mt-6 rounded-lg bg-purple-600 px-5 py-3 text-sm font-semibold text-white hover:bg-purple-700"
                >
                  Explore Events
                </button>
              </div>
            </section>
          )}

          {/* PERSONAL INFORMATION */}
          {activeTab === 'Personal Information' && (
            <section>
              <h1 className="text-2xl font-bold text-[#192957]">
                Personal Information
              </h1>
              <p className="mt-2 text-sm text-gray-500">
                Your registered Eventify account details.
              </p>

              <div className="mt-7 rounded-2xl border border-purple-100 bg-white p-6 shadow-sm sm:p-8">
                <div className="mb-7 flex items-center gap-4 border-b border-gray-100 pb-6">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-purple-100 text-2xl font-bold text-purple-700">
                    {user?.name?.charAt(0).toUpperCase() || 'C'}
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-gray-800">
                      {user?.name || 'Customer'}
                    </h2>
                    <span className="mt-1 inline-block rounded-full bg-purple-100 px-3 py-1 text-xs font-medium text-purple-700">
                      Customer
                    </span>
                  </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                      Full Name
                    </p>
                    <p className="mt-2 text-sm font-semibold text-gray-800">
                      {user?.name || 'Not available'}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                      Email Address
                    </p>
                    <p className="mt-2 break-all text-sm font-semibold text-gray-800">
                      {user?.email || 'Not available'}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                      Account ID
                    </p>
                    <p className="mt-2 text-sm font-semibold text-gray-800">
                      {user?.id ?? 'Not available'}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                      Account Role
                    </p>
                    <p className="mt-2 text-sm font-semibold text-gray-800">
                      Customer
                    </p>
                  </div>
                </div>

                <p className="mt-8 rounded-lg bg-purple-50 p-4 text-xs leading-5 text-purple-800">
                  Your profile details are currently displayed from your registered account. Profile editing will be connected to the backend separately.
                </p>
              </div>
            </section>
          )}

          {/* ACCOUNT SETTINGS */}
          {activeTab === 'Account Settings' && (
            <section>
              <h1 className="text-2xl font-bold text-[#192957]">
                Account Settings
              </h1>
              <p className="mt-2 text-sm text-gray-500">
                Manage your account preferences.
              </p>

              <div className="mt-7 divide-y divide-gray-100 rounded-2xl border border-purple-100 bg-white px-6 shadow-sm">

                <div className="flex items-center justify-between gap-4 py-6">
                  <div>
                    <h3 className="text-sm font-semibold text-gray-800">
                      Notifications
                    </h3>
                    <p className="mt-1 text-xs text-gray-500">
                      Enable notification preferences.
                    </p>
                  </div>

                  <button
                    onClick={() => setNotifications(!notifications)}
                    aria-label="Toggle notifications"
                    aria-pressed={notifications}
                    className={`h-6 w-11 rounded-full p-1 transition ${
                      notifications ? 'bg-purple-600' : 'bg-gray-300'
                    }`}
                  >
                    <span
                      className={`block h-4 w-4 rounded-full bg-white transition-transform ${
                        notifications ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between gap-4 py-6">
                  <div>
                    <h3 className="text-sm font-semibold text-gray-800">
                      Privacy Preferences
                    </h3>
                    <p className="mt-1 text-xs text-gray-500">
                      Keep your attended events private.
                    </p>
                  </div>

                  <button
                    onClick={() => setPrivacy(!privacy)}
                    aria-label="Toggle privacy"
                    aria-pressed={privacy}
                    className={`h-6 w-11 rounded-full p-1 transition ${
                      privacy ? 'bg-purple-600' : 'bg-gray-300'
                    }`}
                  >
                    <span
                      className={`block h-4 w-4 rounded-full bg-white transition-transform ${
                        privacy ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 py-6">
                  <div>
                    <h3 className="text-sm font-semibold text-red-600">
                      Logout
                    </h3>
                    <p className="mt-1 text-xs text-gray-500">
                      Sign out of your Eventify account.
                    </p>
                  </div>

                  <button
                    onClick={handleLogout}
                    className="rounded-lg border border-red-200 px-5 py-2.5 text-xs font-semibold text-red-600 transition hover:bg-red-50"
                  >
                    Logout
                  </button>
                </div>

              </div>
            </section>
          )}

        </main>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white px-6 py-5">
        <div className="mx-auto flex max-w-[1500px] flex-col items-center justify-between gap-3 sm:flex-row">
          <p className="text-sm font-bold text-[#192957]">
            Eventify
          </p>
          <p className="text-xs text-gray-400">
            © 2026 Eventify. All rights reserved.
          </p>
        </div>
      </footer>

    </div>
  )
}

export default CustomerDashboard
