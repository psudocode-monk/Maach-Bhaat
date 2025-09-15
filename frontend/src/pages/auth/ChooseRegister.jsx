import React from 'react'
import { Link } from 'react-router'

const ChooseRegister = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white text-gray-900 px-4">
      <div
        className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8 border border-gray-200"
        role="region"
        aria-labelledby="choose-register-title"
      >
        <header className="text-center mb-6">
          <h1
            id="choose-register-title"
            className="text-2xl font-semibold tracking-wide text-gray-900"
          >
            Register
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Pick how you want to join the platform.
          </p>
        </header>

        <div className="flex flex-col gap-4">
          <Link
            to="/user/register"
            className="w-full bg-gray-900 text-white text-center py-2 rounded-lg hover:bg-gray-800 transition-colors text-sm font-medium tracking-wide"
          >
            Register as normal user
          </Link>
          <Link
            to="/food-partner/register"
            className="w-full bg-white text-gray-900 border border-gray-300 text-center py-2 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium tracking-wide"
          >
            Register as food partner
          </Link>
        </div>

        <div className="text-center text-sm text-gray-600 mt-6">
          Already have an account?{' '}
          <Link
            to="/user/login"
            className="text-gray-900 font-medium hover:underline"
          >
            Sign in
          </Link>
        </div>
      </div>
    </div>
  )
}

export default ChooseRegister
