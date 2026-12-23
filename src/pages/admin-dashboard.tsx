
import { useEffect, useState } from 'react'
import { isAxiosError } from 'axios'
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

function AdminDashboard() {
  const [requests, setRequests] = useState<OrganizerRequest[]>([])
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')
  const [processingId, setProcessingId] = useState<number | null>(null)

  // Fetch pending organizer requests from Rails
  const fetchRequests = async () => {
    try {
      const response = await api.get('/admin/organizer_requests')

      setRequests(response.data.organizer_requests)
    } catch (error) {
      if (isAxiosError(error)) {
        setMessage(
          error.response?.data?.error ||
          'Unable to load organizer requests.'
        )
      } else {
        setMessage('Something went wrong.')
      }
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchRequests()
  }, [])

  // Approve an organizer request
  const handleApprove = async (id: number) => {
    try {
      setProcessingId(id)
      setMessage('')

      const response = await api.patch(
        `/admin/organizer_requests/${id}/approve`
      )

      setRequests((previousRequests) =>
        previousRequests.filter((request) => request.id !== id)
      )

      setMessage(response.data.message || 'Organizer approved successfully.')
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

  return (
    <div className="min-h-screen bg-lavender-soft px-6 py-10">

      {/* Dashboard Header */}
      <div className="max-w-6xl mx-auto">

        <div className="mb-10">
          <p className="text-purple-600 font-semibold">
            Eventify Administration
          </p>

          <h1 className="text-4xl font-bold text-gray-800 mt-2">
            Admin Dashboard
          </h1>

          <p className="text-gray-500 mt-2">
            Manage organizer registration requests.
          </p>
        </div>

        {/* Pending Requests Summary */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <p className="text-gray-500 text-sm">
            Pending Organizer Requests
          </p>

          <h2 className="text-3xl font-bold text-purple-600 mt-2">
            {requests.length}
          </h2>
        </div>

        {/* Feedback Message */}
        {message && (
          <div className="bg-white rounded-lg p-4 mb-6 text-gray-700">
            {message}
          </div>
        )}

        {/* Organizer Requests */}
        <div className="bg-white rounded-xl shadow-sm p-6">

          <h2 className="text-xl font-bold text-gray-800 mb-6">
            Organizer Requests
          </h2>

          {loading ? (
            <p className="text-gray-500">
              Loading organizer requests...
            </p>
          ) : requests.length === 0 ? (
            <p className="text-gray-500">
              No pending organizer requests.
            </p>
          ) : (
            <div className="space-y-4">

              {requests.map((request) => (
                <div
                  key={request.id}
                  className="border border-gray-200 rounded-lg p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
                >

                  {/* Applicant Details */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800">
                      {request.organization_name}
                    </h3>

                    <p className="text-gray-600 mt-1">
                      Applicant: {request.applicant.name}
                    </p>

                    <p className="text-gray-500 text-sm">
                      {request.applicant.email}
                    </p>

                    <span className="inline-block mt-3 px-3 py-1 rounded-full bg-yellow-100 text-yellow-700 text-xs font-semibold">
                      {request.status}
                    </span>
                  </div>

                  {/* Approve Button */}
                  <button
                    type="button"
                    onClick={() => handleApprove(request.id)}
                    disabled={processingId === request.id}
                    className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg font-semibold disabled:opacity-50"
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
      </div>
    </div>
  )
}

export default AdminDashboard
