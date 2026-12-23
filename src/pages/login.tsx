
import { useState, type FormEvent } from 'react'
import { isAxiosError } from 'axios'
import api from '../api/axios'
import { Link, useNavigate } from 'react-router-dom'

interface User {
  id: number
  name: string
  email: string
  roles: string[]
}

interface LoginResponse {
  user?: User
  id?: number
  name?: string
  email?: string
  roles?: string[]
}

function Login() {
  const navigate = useNavigate()

  const [role, setRole] = useState<'customer' | 'organizer' | 'admin'>('customer')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState<'success' | 'error'>('error')

  const isCustomer = role === 'customer'

  // Handle login
  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    setLoading(true)
    setMessage('')

    const formData = new FormData(e.currentTarget)

    const loginData = {
      email: String(formData.get('email')),
      password: String(formData.get('password')),
    }

    try {
      // Send login request to Rails API
      const response = await api.post<LoginResponse>(
        '/login',
        loginData
      )

      const user = response.data.user ?? response.data

      // Check whether the user has the selected role
      const roles = user.roles ?? []
      console.log('Selected login role:', role)
console.log('Roles returned by backend:', roles)
console.log('Logged-in user:', user)

      if (!roles.includes(role)) {
        // Clear session if user does not have selected role
        try {
          await api.delete('/logout')
        } catch {
          // Ignore logout errors
        }

        if (role === 'organizer') {
          setMessage(
            'Organizer access is not approved for this account yet. Please wait for admin approval.'
          )
        } else {
          setMessage(
            `This account does not have ${role} access.`
          )
        }

        setMessageType('error')
        return
      }

      // Redirect based on account role
     
const dashboard =
  role === 'admin'
    ? '/admin'
    : role === 'organizer'
      ? '/organizer-dashboard'
      : '/customer-dashboard'

navigate(dashboard, {
  state: {
    user,
    toast: `Welcome back, ${user.name}! Login successful.`,
  },
})
    } catch (error) {
      if (isAxiosError(error)) {
        const data = error.response?.data

        const errorMessage =
          data?.error ||
          data?.message ||
          (Array.isArray(data?.errors) ? data.errors.join(', ') : null) ||
          'Login failed. Please check your email and password.'

        setMessage(errorMessage)
      } else {
        setMessage('Something went wrong. Please try again.')
      }

      setMessageType('error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-lavender-soft text-deep-navy p-6 sm:p-10 flex items-center justify-center">

      <main className="w-full max-w-md">

        <div className="bg-white rounded-xl border border-outline-variant shadow-lg p-6 sm:p-8 flex flex-col gap-6">

          {/* ROLE BADGE */}
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-lavender-tint text-on-lavender-tint font-label text-label-sm">
              <span className="material-symbols-outlined text-body-sm">
                {role === 'customer'
                  ? 'person'
                  : role === 'organizer'
                    ? 'business_center'
                    : 'admin_panel_settings'}
              </span>

              {role === 'customer'
                ? 'Customer Login'
                : role === 'organizer'
                  ? 'Organizer Login'
                  : 'Admin Login'}
            </span>
          </div>

          {/* HEADING */}
          <div>
            <h2 className="font-headline text-headline-md text-deep-navy">
              Welcome Back
            </h2>

            <p className="font-body text-body-sm text-on-surface-variant mt-1">
              Log in to continue your Eventify journey.
            </p>
          </div>

          {/* ACCOUNT TYPE SELECTOR */}
          <div className="flex flex-col gap-2">
            <span className="font-label text-label-md text-deep-navy">
              Select Account Type
            </span>

            <div className="grid grid-cols-3 gap-3">

              {/* CUSTOMER BUTTON */}
              <button
                type="button"
                onClick={() => {
                  setRole('customer')
                  setMessage('')
                }}
                aria-pressed={isCustomer}
                className={`flex items-center justify-center gap-2 py-3 px-4 rounded-md border-2 font-label text-label-md transition-colors ${
                  isCustomer
                    ? 'border-vibrant-purple bg-lavender-soft text-deep-navy'
                    : 'border-outline bg-white text-on-surface-variant hover:bg-lavender-soft'
                }`}
              >
                <span className="material-symbols-outlined text-title-md text-vibrant-purple">
                  person
                </span>
                Customer
              </button>

              {/* ORGANIZER BUTTON */}
              <button
                type="button"
                onClick={() => {
                  setRole('organizer')
                  setMessage('')
                }}
                aria-pressed={role === 'organizer'}
                className={`flex items-center justify-center gap-2 py-3 px-4 rounded-md border-2 font-label text-label-md transition-colors ${
                  role === 'organizer'
                    ? 'border-vibrant-purple bg-lavender-soft text-deep-navy'
                    : 'border-outline bg-white text-on-surface-variant hover:bg-lavender-soft'
                }`}
              >
                <span className="material-symbols-outlined text-title-md text-vibrant-purple">
                  business_center
                </span>
                Organizer
              </button>

              {/* ADMIN BUTTON */}
              <button
                type="button"
                onClick={() => {
                  setRole('admin')
                  setMessage('')
                }}
                aria-pressed={role === 'admin'}
                className={`flex items-center justify-center gap-2 py-3 px-4 rounded-md border-2 font-label text-label-md transition-colors ${
                  role === 'admin'
                    ? 'border-vibrant-purple bg-lavender-soft text-deep-navy'
                    : 'border-outline bg-white text-on-surface-variant hover:bg-lavender-soft'
                }`}
              >
                <span className="material-symbols-outlined text-title-md text-vibrant-purple">
                  admin_panel_settings
                </span>
                Admin
              </button>

            </div>
          </div>

          {/* LOGIN FORM */}
          <form
            className="flex flex-col gap-4"
            onSubmit={handleLogin}
          >

            {/* EMAIL */}
            <div>
              <label
                htmlFor="login-email"
                className="block font-label text-label-md text-deep-navy mb-1.5"
              >
                Email Address
              </label>

              <input
                id="login-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@example.com"
                className="w-full rounded border border-outline bg-white text-deep-navy placeholder:text-on-surface-variant/60 font-body text-body-md px-3.5 py-2.5 focus:border-vibrant-purple focus:ring-vibrant-purple"
              />
            </div>

            {/* PASSWORD */}
            <div>
              <label
                htmlFor="login-password"
                className="block font-label text-label-md text-deep-navy mb-1.5"
              >
                Password
              </label>

              <div className="relative">
                <input
                  id="login-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  className="w-full rounded border border-outline bg-white text-deep-navy placeholder:text-on-surface-variant/60 font-body text-body-md pl-3.5 pr-11 py-2.5 focus:border-vibrant-purple focus:ring-vibrant-purple"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute inset-y-0 right-0 px-3 flex items-center text-on-surface-variant hover:text-deep-navy rounded-r"
                >
                  <span className="material-symbols-outlined text-title-md">
                    {showPassword ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>
            </div>

            {/* REMEMBER AND FORGOT PASSWORD */}
            <div className="flex items-center justify-between gap-2 pt-1">
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  name="remember"
                  className="rounded border-outline text-vibrant-purple focus:ring-vibrant-purple"
                />

                <span className="font-body text-body-sm text-on-surface-variant">
                  Remember me
                </span>
              </label>

              <a
                href="#forgot-password"
                className="font-label text-label-md text-vibrant-purple hover:text-vibrant-purple-hover"
              >
                Forgot password?
              </a>
            </div>

            {/* API RESPONSE MESSAGE */}
            {message && (
              <p
                role="alert"
                className={`text-sm ${
                  messageType === 'success'
                    ? 'text-green-700'
                    : 'text-red-600'
                }`}
              >
                {message}
              </p>
            )}

            {/* LOGIN BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-vibrant-purple text-white hover:bg-vibrant-purple-hover active:bg-deep-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vibrant-purple focus-visible:ring-offset-2 transition-colors font-label text-label-lg disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading
                ? 'Logging in...'
                : `Login as ${role.charAt(0).toUpperCase() + role.slice(1)}`}
            </button>

          </form>

          {/* SIGNUP LINKS */}
          <div className="pt-4 border-t border-outline-variant text-center flex flex-col gap-1.5">

            <p className="font-body text-body-sm text-on-surface-variant">
              Don't have an account?

              <Link
                to="/customer-signup"
                className="font-label text-label-md text-vibrant-purple hover:text-vibrant-purple-hover ml-1"
              >
                Sign Up as Customer
              </Link>
            </p>

            <p className="font-body text-body-sm text-on-surface-variant">
              Hosting an event?

              <Link
                to="/organizer-signup"
                className="font-label text-label-md text-deep-navy hover:text-vibrant-purple ml-1"
              >
                Register as Organizer
              </Link>
            </p>

          </div>

        </div>

        <p className="text-center font-body text-body-sm text-on-surface-variant mt-5">
          © 2026 Eventify. All rights reserved.
        </p>

      </main>

    </div>
  )
}

export default Login
