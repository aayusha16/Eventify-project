
import api from '../api/axios'
import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'

interface SignupProps {
  defaultRole: 'customer' | 'organizer'
}

function Signup({ defaultRole }: SignupProps) {
  const navigate = useNavigate()

  const [role, setRole] = useState<'customer' | 'organizer'>(defaultRole)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const isCustomer = role === 'customer'

  // Handle customer and organizer registration
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const formData = new FormData(e.currentTarget)

    const name = formData.get('fullName') as string
    const email = formData.get('email') as string
    const password = formData.get('password') as string
    const confirmPassword = formData.get('confirmPassword') as string

    // Check whether both passwords match
    if (password !== confirmPassword) {
      alert('Passwords do not match!')
      return
    }

    try {
      if (role === 'customer') {
        // Send customer registration request to Rails API
        const response = await api.post('/register', {
          user: {
            name,
            email,
            password,
            password_confirmation: confirmPassword,
          },
        })

        const user = response.data.user ?? response.data

        // Redirect after successful registration
        navigate('/home', {
  state: {
    user,
    toast: `Welcome to Eventify, ${user.name}!`,
  },
})
      } else {
        // Organizer registration will be connected separately
        const organizationName = formData.get('organizationName') as string

        const response = await api.post('/organizer_register', {
          user: {
            name,
            email,
            password,
            password_confirmation: confirmPassword,
          },
          organization: {
            name: organizationName,
          },
        })

        alert(
          response.data.message ||
          'Organizer registration submitted successfully! Please wait for admin approval.'
        )

        navigate('/login')
      }
    } catch (error: any) {
      console.error('Registration error:', error)

      const data = error.response?.data

      let message = 'Registration failed. Please try again.'

      if (typeof data?.error === 'string') {
        message = data.error
      } else if (typeof data?.message === 'string') {
        message = data.message
      } else if (Array.isArray(data?.errors)) {
        message = data.errors.join(', ')
      } else if (data?.errors && typeof data.errors === 'object') {
        message = Object.values(data.errors).flat().join(', ')
      }

      alert(message)
    }
  }

  return (
    <div className="min-h-screen bg-lavender-soft text-deep-navy p-6 sm:p-10 flex items-center justify-center">
      <main className="w-full max-w-md">
        <div className="bg-white rounded-xl border border-outline-variant shadow-lg p-6 sm:p-8 flex flex-col gap-5">

          {/* TOP BAR */}
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-lavender-tint text-on-lavender-tint text-label-sm">
              <span className="material-symbols-outlined text-sm">
                {isCustomer ? 'person' : 'business_center'}
              </span>
              {isCustomer ? 'Customer Sign Up' : 'Organizer Sign Up'}
            </span>

            <button
              type="button"
              onClick={() => setRole(isCustomer ? 'organizer' : 'customer')}
              className="text-xs text-vibrant-purple hover:underline"
            >
              Switch to {isCustomer ? 'Organizer' : 'Customer'}
            </button>
          </div>

          {/* HEADING */}
          <div>
            <h2 className="font-headline text-headline-md text-deep-navy">
              {isCustomer ? 'Create Customer Account' : 'Register Your Organization'}
            </h2>

            <p className="text-label-md text-on-surface-variant mt-1">
              {isCustomer
                ? 'Sign up to discover events and book tickets effortlessly.'
                : 'Apply for an organizer account to host and sell tickets on Eventify.'}
            </p>
          </div>

          {/* ORGANIZER NOTICE */}
          {!isCustomer && (
            <div className="flex items-start gap-2 p-3 rounded-lg bg-lavender-soft text-on-lavender-soft">
              <span className="material-symbols-outlined text-vibrant-purple">
                info
              </span>

              <p className="text-label-sm">
                Organizer registration requires admin approval before your organization can publish events.
              </p>
            </div>
          )}

          {/* SIGNUP FORM */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-3">

            {/* FULL NAME */}
            <div>
              <label htmlFor="fullName" className="block text-label-md font-medium mb-1.5">
                Full Name
              </label>

              <input
                id="fullName"
                name="fullName"
                type="text"
                required
                placeholder="Alex Morgan"
                autoComplete="name"
                className="w-full rounded border border-outline bg-white text-deep-navy placeholder:text-on-surface-variant/60 text-body-sm px-3.5 py-2.5 focus:outline-none focus:border-vibrant-purple focus:ring-1 focus:ring-vibrant-purple"
              />
            </div>

            {/* ORGANIZATION NAME */}
            {!isCustomer && (
              <div>
                <label htmlFor="organizationName" className="block text-label-md font-medium mb-1.5">
                  Organization Name
                </label>

                <input
                  id="organizationName"
                  name="organizationName"
                  type="text"
                  required
                  placeholder="Creative Events Nepal"
                  className="w-full rounded border border-outline bg-white text-deep-navy placeholder:text-on-surface-variant/60 text-body-sm px-3.5 py-2.5 focus:outline-none focus:border-vibrant-purple focus:ring-1 focus:ring-vibrant-purple"
                />
              </div>
            )}

            {/* EMAIL */}
            <div>
              <label htmlFor="email" className="block text-label-md font-medium mb-1.5">
                Email Address
              </label>

              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="alex.morgan@example.com"
                autoComplete="email"
                className="w-full rounded border border-outline bg-white text-deep-navy placeholder:text-on-surface-variant/60 text-body-sm px-3.5 py-2.5 focus:outline-none focus:border-vibrant-purple focus:ring-1 focus:ring-vibrant-purple"
              />
            </div>

            {/* PASSWORD */}
            <div>
              <label htmlFor="password" className="block text-label-md font-medium mb-1.5">
                Password
              </label>

              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={8}
                  placeholder="Create a strong password"
                  autoComplete="new-password"
                  className="w-full rounded border border-outline bg-white text-deep-navy placeholder:text-on-surface-variant/60 text-body-sm pl-3.5 pr-11 py-2.5 focus:outline-none focus:border-vibrant-purple focus:ring-1 focus:ring-vibrant-purple"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 px-3 flex items-center text-on-surface-variant"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  <span className="material-symbols-outlined text-title-md">
                    {showPassword ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>

              <p className="text-xs text-on-surface-variant mt-1">
                Must be at least 8 characters.
              </p>
            </div>

            {/* CONFIRM PASSWORD */}
            <div>
              <label htmlFor="confirmPassword" className="block text-label-md font-medium mb-1.5">
                Confirm Password
              </label>

              <div className="relative">
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  required
                  placeholder="Re-enter your password"
                  autoComplete="new-password"
                  className="w-full rounded border border-outline bg-white text-deep-navy placeholder:text-on-surface-variant/60 text-body-sm pl-3.5 pr-11 py-2.5 focus:outline-none focus:border-vibrant-purple focus:ring-1 focus:ring-vibrant-purple"
                />

                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute inset-y-0 right-0 px-3 flex items-center text-on-surface-variant"
                  aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                >
                  <span className="material-symbols-outlined text-title-md">
                    {showConfirmPassword ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>
            </div>

            {/* SUBMIT BUTTON */}
            <button
              type="submit"
              className="w-full mt-2 px-6 py-3 rounded bg-vibrant-purple text-white hover:bg-vibrant-purple-hover transition-colors font-label text-label-lg"
            >
              {isCustomer ? 'Create Account' : 'Create Organizer Account'}
            </button>
          </form>

          {/* LOGIN LINK */}
          <div className="pt-3 border-t border-outline-variant text-center">
            <p className="text-body-sm text-on-surface-variant">
              Already have an account?

              <Link
                to="/login"
                className="font-medium text-vibrant-purple hover:underline ml-1"
              >
                Log in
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

export default Signup
