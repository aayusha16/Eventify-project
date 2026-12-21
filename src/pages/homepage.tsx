
import { useLocation } from 'react-router-dom'

function Home() {
  const location = useLocation()

  const user = location.state?.user
  const userName = user?.name || 'there'

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-lavender-soft text-center px-6">
      <p className="text-lg font-semibold text-purple-600">
        Welcome to Eventify
      </p>

      <h1 className="mt-4 text-4xl font-bold text-gray-800">
        Hello, {userName}!
      </h1>

      <p className="mt-4 text-gray-500 text-lg">
        Discover exciting events, book your tickets, and create unforgettable memories.
      </p>
    </div>
  )
}

export default Home
