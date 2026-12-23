
import { Link } from 'react-router-dom'

function OrganizerPending() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-lavender-soft text-center px-6">

      <div className="bg-white p-10 rounded-2xl shadow-sm max-w-lg w-full">

        <span className="material-symbols-outlined text-6xl text-purple-600">
          hourglass_top
        </span>

        <h1 className="mt-6 text-3xl font-bold text-gray-800">
          Registration Successful!
        </h1>

        <h2 className="mt-3 text-xl font-semibold text-purple-600">
          Admin Approval Pending
        </h2>

        <p className="mt-4 text-gray-500 leading-relaxed">
          Your organizer registration has been submitted successfully.
          Our admin team will review your application.
          You will be able to access your organizer account once it is approved.
        </p>

        <Link
          to="/login"
          className="inline-block mt-8 bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-lg font-semibold"
        >
          Back to Login
        </Link>

      </div>
    </div>
  )
}

export default OrganizerPending
