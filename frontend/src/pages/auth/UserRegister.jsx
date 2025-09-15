import React from 'react'
import { Link } from 'react-router'
import axios from 'axios'
import { useNavigate } from 'react-router'

const UserRegister = () => {
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()

        const firstName = e.target.firstName.value
        const lastName = e.target.lastName.value
        const email = e.target.email.value
        const password = e.target.password.value

        const response = await axios.post(
            'http://localhost:3000/api/auth/user/register',
            {
                fullName: firstName + ' ' + lastName,
                email,
                password,
            },
            {
                withCredentials: true,
            }
        )

        console.log(response.data)

        navigate('/')
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-white px-4">
            <div
                className="w-full max-w-md bg-gray-50 shadow-lg rounded-2xl p-8"
                role="region"
                aria-labelledby="user-register-title"
            >
                {/* Header */}
                <header className="mb-6 text-center">
                    <h1
                        id="user-register-title"
                        className="text-2xl font-semibold tracking-wide text-gray-900"
                    >
                        Create your account
                    </h1>
                    <p className="text-sm text-gray-600 mt-1">
                        Join <span className="font-bold tracking-widest">Mach Bhaat</span>{' '}
                        to explore and enjoy delicious meals.
                    </p>
                </header>

                {/* Switch Links */}
                <nav className="text-sm text-gray-700 text-center mb-6">
                    <span className="font-medium">Switch:</span>{' '}
                    <Link to="/user/register" className="text-black hover:underline">
                        User
                    </Link>{' '}
                    •{' '}
                    <Link
                        to="/food-partner/register"
                        className="text-black hover:underline"
                    >
                        Food partner
                    </Link>
                </nav>

                {/* Form */}
                <form className="space-y-5" onSubmit={handleSubmit} noValidate>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label
                                htmlFor="firstName"
                                className="block text-sm font-medium text-gray-700 mb-1"
                            >
                                First Name
                            </label>
                            <input
                                id="firstName"
                                name="firstName"
                                placeholder="Jane"
                                autoComplete="given-name"
                                className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-black"
                            />
                        </div>
                        <div>
                            <label
                                htmlFor="lastName"
                                className="block text-sm font-medium text-gray-700 mb-1"
                            >
                                Last Name
                            </label>
                            <input
                                id="lastName"
                                name="lastName"
                                placeholder="Doe"
                                autoComplete="family-name"
                                className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-black"
                            />
                        </div>
                    </div>

                    <div>
                        <label
                            htmlFor="email"
                            className="block text-sm font-medium text-gray-700 mb-1"
                        >
                            Email
                        </label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="you@example.com"
                            autoComplete="email"
                            className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-black"
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="password"
                            className="block text-sm font-medium text-gray-700 mb-1"
                        >
                            Password
                        </label>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            placeholder="••••••••"
                            autoComplete="new-password"
                            className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-black"
                        />
                    </div>

                    <button
                        className="w-full bg-black text-white py-2 rounded-xl shadow hover:bg-gray-800 transition"
                        type="submit"
                    >
                        Sign Up
                    </button>
                </form>

                {/* Footer Action */}
                <div className="text-sm text-center text-gray-700 mt-6">
                    Already have an account?{' '}
                    <Link to="/user/login" className="text-black hover:underline">
                        Sign in
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default UserRegister
