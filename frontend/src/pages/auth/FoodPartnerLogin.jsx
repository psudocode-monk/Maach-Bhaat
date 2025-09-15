import React from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router'

const FoodPartnerLogin = () => {
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()

    const email = e.target.email.value
    const password = e.target.password.value

    const response = await axios.post(
      'http://localhost:3000/api/auth/food-partner/login',
      { email, password },
      { withCredentials: true }
    )

    console.log(response.data)

    navigate('/create-food') // Redirect to create food page after login
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-white text-gray-900 px-4">
      <div
        className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8 border border-gray-200"
        role="region"
        aria-labelledby="partner-login-title"
      >
        <header className="text-center mb-6">
          <h1
            id="partner-login-title"
            className="text-2xl font-semibold tracking-wide text-gray-900"
          >
            Welcome back, <span className="font-bold tracking-widest">Partner</span>
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Access your dashboard and manage orders.
          </p>
        </header>

        <form className="space-y-5" onSubmit={handleSubmit} noValidate>
          <div className="flex flex-col">
            <label
              htmlFor="email"
              className="text-sm font-medium text-gray-700 mb-1"
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="business@example.com"
              autoComplete="email"
              className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-gray-800 focus:outline-none text-sm"
            />
          </div>

          <div className="flex flex-col">
            <label
              htmlFor="password"
              className="text-sm font-medium text-gray-700 mb-1"
            >
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="••••••••"
              autoComplete="current-password"
              className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-gray-800 focus:outline-none text-sm"
            />
          </div>

          <button
            className="w-full bg-gray-900 text-white py-2 rounded-lg hover:bg-gray-800 transition-colors text-sm font-medium tracking-wide"
            type="submit"
          >
            Sign In
          </button>
        </form>

        <div className="text-center text-sm text-gray-600 mt-6">
          New partner?{' '}
          <a
            href="/food-partner/register"
            className="text-gray-900 font-medium hover:underline"
          >
            Create an account
          </a>
        </div>
      </div>
    </div>
  )
}

export default FoodPartnerLogin
