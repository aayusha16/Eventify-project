
import { useEffect, useState } from 'react'
import { isAxiosError } from 'axios'
import { useNavigate } from 'react-router-dom'
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts'
import api from '../api/axios'

interface OrganizerRequest {
  id: number
  organization_name: string
  status: string
  applicant: {
    id: number
    name: string
    email: string
  }
}

interface Event {
  id: number
  title: string
  description: string
  venue: string
  start_at: string
  end_at: string
  status: string
  organization_id: number
  created_at?: string
}
interface DashboardStats {
  total_users: number
  total_organizers: number
  total_events: number
  pending_approvals: number
}

// Preview data until we connect the analytics API.
const activityData = [
  { date: 'Nov 20', registrations: 120 },
  { date: 'Nov 25', registrations: 180 },
  { date: 'Nov 30', registrations: 160 },
  { date: 'Dec 05', registrations: 300 },
  { date: 'Dec 10', registrations: 350 },
  { date: 'Dec 15', registrations: 410 },
  { date: 'Dec 20', registrations: 470 },
]

const categories = [
  { name: 'Music & Concerts', percentage: 34 },
  { name: 'Technology', percentage: 24 },
  { name: 'Festivals', percentage: 18 },
  { name: 'Workshops', percentage: 14 },
  { name: 'Sports & Competitions', percentage: 10 },
]

function AdminDashboard() {

  const navigate = useNavigate()
  const [stats, setStats] = useState<DashboardStats>({
  total_users: 0,
  total_organizers: 0,
  total_events: 0,
  pending_approvals: 0,
})

  const [requests, setRequests] = useState<OrganizerRequest[]>([])
  const [events, setEvents] = useState<Event[]>([])
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')
  const [processingId, setProcessingId] = useState<number | null>(null)
  const [activeSection, setActiveSection] = useState('dashboard')

  // Load pending organizer requests and events from Rails.
  const fetchDashboardData = async () => {
    setLoading(true)
    setMessage('')

    try {
      const [requestResponse, eventResponse, statsResponse] =
  await Promise.all([
    api.get('/admin/organizer_requests'),
    api.get('/admin/events'),
    api.get('/admin/stats'),
  ])

setRequests(requestResponse.data.organizer_requests || [])
setEvents(eventResponse.data.events || [])
setStats(statsResponse.data)

      setRequests(requestResponse.data.organizer_requests || [])
      setEvents(eventResponse.data.events || [])
    } catch (error) {
      if (isAxiosError(error)) {
        if (
          error.response?.status === 401 ||
          error.response?.status === 403
        ) {
          setMessage('You are not authorized to access this dashboard.')
        } else {
          setMessage(
            error.response?.data?.error ||
            'Unable to load dashboard information.'
          )
        }
      } else {
        setMessage('Something went wrong.')
      }
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchDashboardData()
  }, [])

  // Approve an organizer application.
  const handleApproveOrganizer = async (id: number) => {
    try {
      setProcessingId(id)
      setMessage('')

      const response = await api.patch(
        `/admin/organizer_requests/${id}/approve`
      )

      setRequests((previous) =>
        previous.filter((request) => request.id !== id)
      )

      setMessage(
        response.data.message || 'Organizer approved successfully.'
      )
    } catch (error) {
      if (isAxiosError(error)) {
        setMessage(
          error.response?.data?.error ||
          error.response?.data?.errors?.join(', ') ||
          'Unable to approve organizer.'
        )
      } else {
        setMessage('Something went wrong.')
      }
    } finally {
      setProcessingId(null)
    }
  }

  // Approve or reject an event.
  const handleEventAction = async (
    id: number,
    action: 'approve' | 'reject'
  ) => {
    try {
      setProcessingId(id)
      setMessage('')

      const response = await api.patch(
        `/admin/events/${id}/${action}`
      )

      setEvents((previous) =>
        previous.filter((event) => event.id !== id)
      )

      setMessage(
        response.data.message || `Event ${action}d successfully.`
      )
    } catch (error) {
      if (isAxiosError(error)) {
        setMessage(
          error.response?.data?.error ||
          error.response?.data?.errors?.join(', ') ||
          `Unable to ${action} event.`
        )
      } else {
        setMessage('Something went wrong.')
      }
    } finally {
      setProcessingId(null)
    }
  }

  // End the admin session.
  const handleLogout = async () => {
    try {
      await api.delete('/logout')
      navigate('/login')
    } catch {
      setMessage('Unable to logout. Please try again.')
    }
  }

  const formatDate = (date?: string) => {
    if (!date) return 'Date unavailable'

    return new Date(date).toLocaleDateString()
  }

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '▦' },
    { id: 'organizers', label: 'Organizer Requests', icon: '♙' },
    { id: 'events', label: 'Event Approvals', icon: '▣' },
    { id: 'users', label: 'User Management', icon: '♧' },
  ]

  return (
    <div className="min-h-screen bg-[#F4EEFF] flex flex-col md:flex-row">

      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-white border-r border-gray-100 flex flex-col md:min-h-screen">

        {/* Logo */}
        <div className="px-6 py-6 flex items-center gap-3">
          <div className="bg-[#6C4CEB] text-white rounded-lg w-9 h-9 flex items-center justify-center font-bold">
            E
          </div>

          <span className="text-xl font-bold text-[#172554]">
            Eventify
          </span>
        </div>

        {/* Navigation */}
        <nav className="px-4 space-y-2 flex-1">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition ${
                activeSection === item.id
                  ? 'bg-[#6C4CEB] text-white shadow-md'
                  : 'text-gray-600 hover:bg-purple-50 hover:text-purple-700'
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-gray-100">
          <button
            onClick={handleLogout}
            className="w-full text-left px-4 py-3 text-red-500 hover:bg-red-50 rounded-lg text-sm font-medium"
          >
            ↪ Logout
          </button>
        </div>
      </aside>

      {/* Main Dashboard */}
      <main className="flex-1 min-w-0 p-5 md:p-8">

        <div className="max-w-7xl mx-auto">

          {/* Header */}
          <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">

            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl md:text-3xl font-bold text-[#172554]">
                  {activeSection === 'dashboard'
                    ? 'Admin Dashboard'
                    : menuItems.find(
                        (item) => item.id === activeSection
                      )?.label}
                </h1>

                <span className="bg-purple-100 text-purple-700 text-xs px-2 py-1 rounded-full font-semibold">
                  Restricted
                </span>
              </div>

              <p className="text-gray-500 text-sm mt-1">
                Welcome back, Admin!
              </p>
            </div>

            <button
              onClick={fetchDashboardData}
              className="bg-white border border-gray-200 hover:bg-purple-50 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium"
            >
              ↻ Refresh
            </button>
          </header>

          {/* Feedback */}
          {message && (
            <div className="bg-white border border-purple-100 rounded-lg p-4 mb-6 text-sm text-gray-700">
              {message}
            </div>
          )}

          {loading ? (
            <div className="bg-white rounded-xl p-10 text-center text-gray-500">
              Loading dashboard...
            </div>
          ) : (
            <>

              {/* Dashboard Overview */}
              {activeSection === 'dashboard' && (
                <div className="space-y-6">

                  {/* Summary Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">

                    {[
  {
    title: 'Total Registered Users',
    value: stats.total_users,
    icon: '♙',
  },
  {
    title: 'Total Organizers',
    value: stats.total_organizers,
    icon: '▣',
  },
  {
    title: 'Total Events',
    value: stats.total_events,
    icon: '▦',
  },
  {
    title: 'Pending Approvals',
    value: stats.pending_approvals,
    icon: '◷',
  },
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

                  {/* Charts */}
                  <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">

                    {/* Activity Chart */}
                    <div className="xl:col-span-3 bg-white rounded-xl p-6 shadow-sm border border-gray-100">

                      <h2 className="text-lg font-bold text-[#172554]">
                        Platform Activity Overview
                      </h2>

                      <p className="text-gray-500 text-xs mt-1">
                        Preview data – connect to analytics API later.
                      </p>

                      <div className="h-64 mt-6">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={activityData}>
                            <CartesianGrid
                              strokeDasharray="3 3"
                              vertical={false}
                            />

                            <XAxis
                              dataKey="date"
                              tick={{ fontSize: 11 }}
                            />

                            <YAxis
                              tick={{ fontSize: 11 }}
                            />

                            <Tooltip />

                            <Line
                              type="monotone"
                              dataKey="registrations"
                              stroke="#6C4CEB"
                              strokeWidth={3}
                              dot={{ r: 4 }}
                              activeDot={{ r: 6 }}
                            />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    {/* Category Distribution */}
                    <div className="xl:col-span-2 bg-white rounded-xl p-6 shadow-sm border border-gray-100">

                      <h2 className="text-lg font-bold text-[#172554]">
                        Event Categories
                      </h2>

                      <p className="text-gray-500 text-xs mt-1">
                        Example category distribution.
                      </p>

                      <div className="space-y-6 mt-8">
                        {categories.map((category) => (
                          <div key={category.name}>

                            <div className="flex justify-between text-xs mb-2">
                              <span className="font-medium text-gray-700">
                                {category.name}
                              </span>

                              <span className="text-gray-500">
                                {category.percentage}%
                              </span>
                            </div>

                            <div className="w-full bg-purple-50 h-2 rounded-full overflow-hidden">
                              <div
                                className="bg-[#6C4CEB] h-full rounded-full"
                                style={{
                                  width: `${category.percentage}%`,
                                }}
                              />
                            </div>

                          </div>
                        ))}
                      </div>
                    </div>

                  </div>

                  {/* Pending Requests and Events */}
                  <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

                    {/* Organizer Requests */}
                    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">

                      <div className="flex items-center justify-between mb-5">
                        <div>
                          <h2 className="text-lg font-bold text-[#172554]">
                            Pending Organizer Requests
                          </h2>

                          <p className="text-gray-500 text-xs mt-1">
                            {requests.length} applications awaiting verification
                          </p>
                        </div>

                        <button
                          onClick={() => setActiveSection('organizers')}
                          className="text-purple-600 text-xs font-semibold hover:underline"
                        >
                          View all
                        </button>
                      </div>

                      {requests.length === 0 ? (
                        <p className="text-gray-500 text-sm">
                          No pending organizer requests.
                        </p>
                      ) : (
                        <div className="space-y-3">
                          {requests.slice(0, 3).map((request) => (
                            <div
                              key={request.id}
                              className="bg-purple-50 rounded-lg p-4 flex items-center justify-between gap-3"
                            >
                              <div className="min-w-0">
                                <p className="font-semibold text-gray-800 text-sm">
                                  {request.applicant.name}
                                </p>

                                <p className="text-gray-500 text-xs mt-1">
                                  {request.organization_name}
                                </p>
                              </div>

                              <button
                                onClick={() =>
                                  setActiveSection('organizers')
                                }
                                className="bg-[#6C4CEB] text-white px-4 py-2 rounded-lg text-xs font-semibold"
                              >
                                Review
                              </button>
                            </div>
                          ))}
                        </div>
                      )}

                    </div>

                    {/* Pending Events */}
                    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">

                      <div className="flex items-center justify-between mb-5">
                        <div>
                          <h2 className="text-lg font-bold text-[#172554]">
                            Pending Event Approvals
                          </h2>

                          <p className="text-gray-500 text-xs mt-1">
                            {events.length} event submissions awaiting review
                          </p>
                        </div>

                        <button
                          onClick={() => setActiveSection('events')}
                          className="text-purple-600 text-xs font-semibold hover:underline"
                        >
                          View all
                        </button>
                      </div>

                      {events.length === 0 ? (
                        <p className="text-gray-500 text-sm">
                          No pending events.
                        </p>
                      ) : (
                        <div className="space-y-3">
                          {events.slice(0, 3).map((event) => (
                            <div
                              key={event.id}
                              className="bg-purple-50 rounded-lg p-4 flex items-center justify-between gap-3"
                            >
                              <div className="min-w-0">
                                <p className="font-semibold text-gray-800 text-sm">
                                  {event.title}
                                </p>

                                <p className="text-gray-500 text-xs mt-1">
                                  {event.venue}
                                </p>
                              </div>

                              <button
                                onClick={() =>
                                  setActiveSection('events')
                                }
                                className="border border-purple-200 text-purple-700 px-4 py-2 rounded-lg text-xs font-semibold"
                              >
                                View Details
                              </button>
                            </div>
                          ))}
                        </div>
                      )}

                    </div>

                  </div>

                  {/* Recent Pending Activity */}
                  <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">

                    <h2 className="text-lg font-bold text-[#172554]">
                      Recent Pending Activity
                    </h2>

                    <p className="text-gray-500 text-xs mt-1 mb-5">
                      Applications and event submissions awaiting review.
                    </p>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left min-w-[600px]">

                        <thead>
                          <tr className="text-gray-400 text-xs border-b border-gray-100">
                            <th className="py-3 font-semibold">
                              ACTIVITY
                            </th>
                            <th className="py-3 font-semibold">
                              USER / ORGANIZATION
                            </th>
                            <th className="py-3 font-semibold">
                              DATE
                            </th>
                            <th className="py-3 font-semibold">
                              STATUS
                            </th>
                          </tr>
                        </thead>

                        <tbody className="text-sm">
                          {[
                            ...requests.map((request) => ({
                              id: `organizer-${request.id}`,
                              activity: 'New organizer registration',
                              name: `${request.applicant.name} (${request.organization_name})`,
                              date: undefined,
                            })),
                            ...events.map((event) => ({
                              id: `event-${event.id}`,
                              activity: 'New event submitted for approval',
                              name: event.title,
                              date: event.created_at,
                            })),
                          ].map((activity) => (
                            <tr
                              key={activity.id}
                              className="border-b border-gray-50"
                            >
                              <td className="py-4 font-medium text-gray-700">
                                {activity.activity}
                              </td>

                              <td className="py-4 text-gray-500">
                                {activity.name}
                              </td>

                              <td className="py-4 text-gray-500">
                                {formatDate(activity.date)}
                              </td>

                              <td className="py-4">
                                <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs font-semibold">
                                  Pending
                                </span>
                              </td>
                            </tr>
                          ))}

                          {requests.length === 0 && events.length === 0 && (
                            <tr>
                              <td
                                colSpan={4}
                                className="py-6 text-center text-gray-500"
                              >
                                No pending activity.
                              </td>
                            </tr>
                          )}
                        </tbody>

                      </table>
                    </div>
                  </div>

                </div>
              )}

              {/* Organizer Management */}
              {activeSection === 'organizers' && (
                <div className="bg-white rounded-xl p-6 shadow-sm">

                  <h2 className="text-xl font-bold text-[#172554] mb-6">
                    Organizer Requests
                  </h2>

                  {requests.length === 0 ? (
                    <p className="text-gray-500">
                      No pending organizer requests.
                    </p>
                  ) : (
                    <div className="space-y-4">
                      {requests.map((request) => (
                        <div
                          key={request.id}
                          className="border border-gray-200 rounded-xl p-5 flex flex-col md:flex-row md:justify-between md:items-center gap-4"
                        >
                          <div>
                            <h3 className="font-bold text-gray-800">
                              {request.organization_name}
                            </h3>

                            <p className="text-gray-600 text-sm mt-1">
                              {request.applicant.name}
                            </p>

                            <p className="text-gray-500 text-sm">
                              {request.applicant.email}
                            </p>

                            <span className="inline-block mt-3 bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs">
                              {request.status}
                            </span>
                          </div>

                          <button
                            onClick={() =>
                              handleApproveOrganizer(request.id)
                            }
                            disabled={processingId === request.id}
                            className="bg-[#6C4CEB] hover:bg-purple-700 text-white px-6 py-2 rounded-lg disabled:opacity-50"
                          >
                            {processingId === request.id
                              ? 'Approving...'
                              : 'Approve'}
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Event Management */}
              {activeSection === 'events' && (
                <div className="bg-white rounded-xl p-6 shadow-sm">

                  <h2 className="text-xl font-bold text-[#172554] mb-6">
                    Event Approvals
                  </h2>

                  {events.length === 0 ? (
                    <p className="text-gray-500">
                      No pending events.
                    </p>
                  ) : (
                    <div className="space-y-4">
                      {events.map((event) => (
                        <div
                          key={event.id}
                          className="border border-gray-200 rounded-xl p-5"
                        >
                          <h3 className="text-lg font-bold text-gray-800">
                            {event.title}
                          </h3>

                          <p className="text-gray-600 text-sm mt-2">
                            {event.description}
                          </p>

                          <p className="text-gray-500 text-sm mt-2">
                            Venue: {event.venue}
                          </p>

                          <p className="text-gray-500 text-sm mt-1">
                            Start: {formatDate(event.start_at)}
                          </p>

                          <p className="text-gray-500 text-sm mt-1">
                            End: {formatDate(event.end_at)}
                          </p>

                          <div className="flex flex-wrap gap-3 mt-5">

                            <button
                              onClick={() =>
                                handleEventAction(event.id, 'approve')
                              }
                              disabled={processingId === event.id}
                              className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg text-sm disabled:opacity-50"
                            >
                              {processingId === event.id
                                ? 'Processing...'
                                : 'Approve'}
                            </button>

                            <button
                              onClick={() =>
                                handleEventAction(event.id, 'reject')
                              }
                              disabled={processingId === event.id}
                              className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg text-sm disabled:opacity-50"
                            >
                              Reject
                            </button>

                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* User Management */}
              {activeSection === 'users' && (
                <div className="bg-white rounded-xl p-8 shadow-sm">
                  <h2 className="text-xl font-bold text-[#172554]">
                    User Management
                  </h2>

                  <p className="text-gray-500 mt-3">
                    This section will allow admins to view and manage
                    registered customers and organizers.
                  </p>

                  <p className="text-purple-600 text-sm mt-3 font-medium">
                    User management API integration is coming next.
                  </p>
                </div>
              )}

            </>
          )}

        </div>
      </main>
    </div>
  )
}

export default AdminDashboard
