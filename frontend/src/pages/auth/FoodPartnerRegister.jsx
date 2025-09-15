import React from 'react'
import { Link } from 'react-router'
import axios from 'axios'
import { useNavigate } from 'react-router'

const FoodPartnerRegister = () => {
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()

    const businessName = e.target.businessName.value
    const contactName = e.target.contactName.value
    const phone = e.target.phone.value
    const email = e.target.email.value
    const password = e.target.password.value
    const address = e.target.address.value

    axios
      .post(
        'http://localhost:3000/api/auth/food-partner/register',
        {
          name: businessName,
          contactName,
          phone,
          email,
          password,
          address,
        },
        { withCredentials: true }
      )
      .then((response) => {
        console.log(response.data)
        navigate('/create-food') // Redirect to create food page after successful registration
      })
      .catch((error) => {
        console.error('There was an error registering!', error)
      })
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-white text-gray-900 px-4">
      <div
        className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8 border border-gray-200"
        role="region"
        aria-labelledby="partner-register-title"
      >
        <header className="text-center mb-6">
          <h1
            id="partner-register-title"
            className="text-2xl font-semibold tracking-wide text-gray-900"
          >
            Join <span className="font-bold tracking-widest">Mach Bhaat</span>
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Grow your business with our platform.
          </p>
        </header>

        <nav className="text-center text-sm text-gray-600 mb-6">
          <span className="font-medium">Switch:</span>{' '}
          <Link
            to="/user/register"
            className="text-gray-900 font-medium hover:underline"
          >
            User
          </Link>{' '}
          •{' '}
          <Link
            to="/food-partner/register"
            className="text-gray-900 font-medium hover:underline"
          >
            Food partner
          </Link>
        </nav>

        <form className="space-y-5" onSubmit={handleSubmit} noValidate>
          <div className="flex flex-col">
            <label
              htmlFor="businessName"
              className="text-sm font-medium text-gray-700 mb-1"
            >
              Business Name
            </label>
            <input
              id="businessName"
              name="businessName"
              placeholder="Tasty Bites"
              autoComplete="organization"
              className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-gray-800 focus:outline-none text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col">
              <label
                htmlFor="contactName"
                className="text-sm font-medium text-gray-700 mb-1"
              >
                Contact Name
              </label>
              <input
                id="contactName"
                name="contactName"
                placeholder="Jane Doe"
                autoComplete="name"
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-gray-800 focus:outline-none text-sm"
              />
            </div>
            <div className="flex flex-col">
              <label
                htmlFor="phone"
                className="text-sm font-medium text-gray-700 mb-1"
              >
                Phone
              </label>
              <input
                id="phone"
                name="phone"
                placeholder="+1 555 123 4567"
                autoComplete="tel"
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-gray-800 focus:outline-none text-sm"
              />
            </div>
          </div>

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
              placeholder="Create password"
              autoComplete="new-password"
              className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-gray-800 focus:outline-none text-sm"
            />
          </div>

          <div className="flex flex-col">
            <label
              htmlFor="address"
              className="text-sm font-medium text-gray-700 mb-1"
            >
              Address
            </label>
            <input
              id="address"
              name="address"
              placeholder="123 Market Street"
              autoComplete="street-address"
              className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-gray-800 focus:outline-none text-sm"
            />
            <p className="text-xs text-gray-500 mt-1">
              Full address helps customers find you faster.
            </p>
          </div>

          <button
            className="w-full bg-gray-900 text-white py-2 rounded-lg hover:bg-gray-800 transition-colors text-sm font-medium tracking-wide"
            type="submit"
          >
            Create Partner Account
          </button>
        </form>

        <div className="text-center text-sm text-gray-600 mt-6">
          Already a partner?{' '}
          <Link
            to="/food-partner/login"
            className="text-gray-900 font-medium hover:underline"
          >
            Sign in
          </Link>
        </div>
      </div>
    </div>
  )
}

export default FoodPartnerRegister
