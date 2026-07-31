'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useAuth } from '@/hooks/useAuth'
import { FiMail, FiLock, FiUser, FiShield } from 'react-icons/fi'
import toast from 'react-hot-toast'

const LoginPage = () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const { login } = useAuth()

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!email || !password) {
            toast.error('Please enter email and password')
            return
        }

        setLoading(true)
        try {
            await login(email, password)
        } catch (error) {
            // Error handled in context
        } finally {
            setLoading(false)
        }
    }

    // ✅ Quick login functions
    const loginAsAdmin = async () => {
        setEmail('admin@gmail.com')
        setPassword('admin123')
        setLoading(true)
        try {
            await login('admin@gmail.com', 'admin123')
        } catch (error) {
            // Error handled in context
        } finally {
            setLoading(false)
        }
    }

    const loginAsUser = async () => {
        setEmail('user@gmail.com')
        setPassword('user123')
        setLoading(true)
        try {
            await login('user@gmail.com', 'user123')
        } catch (error) {
            // Error handled in context
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-2xl shadow-2xl transform transition-all hover:scale-[1.01]">
                {/* Header */}
                <div className="text-center">
                    <div className="mx-auto h-16 w-16 bg-primary-100 rounded-full flex items-center justify-center mb-4">
                        <FiShield className="h-8 w-8 text-primary-600" />
                    </div>
                    <h2 className="text-3xl font-extrabold text-gray-900">Doctor Tracker</h2>
                    <p className="mt-2 text-sm text-gray-600">
                        Sign in to manage your doctors and patients
                    </p>
                </div>

                {/* ✅ Quick Login Buttons */}
                <div className="grid grid-cols-2 gap-3">
                    <button
                        onClick={loginAsAdmin}
                        disabled={loading}
                        className="flex items-center justify-center gap-2 px-4 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-all duration-200 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <FiShield className="w-4 h-4" />
                        <span className="text-sm font-medium">Admin Login</span>
                    </button>
                    <button
                        onClick={loginAsUser}
                        disabled={loading}
                        className="flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-200 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <FiUser className="w-4 h-4" />
                        <span className="text-sm font-medium">User Login</span>
                    </button>
                </div>

                <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-gray-300"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                        <span className="px-2 bg-white text-gray-500">Or login with email</span>
                    </div>
                </div>

                {/* Login Form */}
                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    <div className="space-y-4">
                        {/* Email Field */}
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                                Email Address
                            </label>
                            <div className="relative">
                                <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                                <input
                                    id="email"
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="appearance-none block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition duration-150"
                                    placeholder="Enter your email"
                                />
                            </div>
                        </div>

                        {/* Password Field */}
                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                                Password
                            </label>
                            <div className="relative">
                                <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                                <input
                                    id="password"
                                    type="password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="appearance-none block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition duration-150"
                                    placeholder="Enter your password"
                                />
                            </div>
                        </div>

                        {/* Demo Credentials Info */}
                        <div className="bg-gray-50 rounded-lg p-3 text-xs text-gray-500">
                            <p className="font-medium text-gray-700 mb-1">📝 Demo Credentials:</p>
                            <div className="grid grid-cols-2 gap-2">
                                <div>
                                    <span className="text-purple-600 font-medium">Admin:</span>
                                    <br />
                                    <span className="text-gray-600">admin@gmail.com</span>
                                    <br />
                                    <span className="text-gray-600">admin123</span>
                                </div>
                                <div>
                                    <span className="text-blue-600 font-medium">User:</span>
                                    <br />
                                    <span className="text-gray-600">user@gmail.com</span>
                                    <br />
                                    <span className="text-gray-600">user123</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed transition duration-150"
                    >
                        {loading ? (
                            <span className="flex items-center">
                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Signing in...
                            </span>
                        ) : (
                            'Sign in'
                        )}
                    </button>

                    {/* Register Link */}
                    <div className="text-sm text-center">
                        <span className="text-gray-600">Don't have an account? </span>
                        <Link href="/register" className="font-medium text-primary-600 hover:text-primary-500">
                            Sign up
                        </Link>
                    </div>
                </form>

                {/* Footer */}
                <div className="mt-6 text-center">
                    <p className="text-xs text-gray-400">
                        Secure login • JWT Authentication • Role-based Access
                    </p>
                </div>
            </div>
        </div>
    )
}

export default LoginPage