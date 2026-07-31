'use client'

import React, { createContext, useState, useEffect, ReactNode } from 'react'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'
import { authService } from '@/services/auth.service'
import { User, AuthContextType } from '@/types'

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<User | null>(null)
    const [loading, setLoading] = useState(true)
    const router = useRouter()

    useEffect(() => {
        const initAuth = async () => {
            const token = localStorage.getItem('token')
            if (token) {
                try {
                    const userData = await authService.getMe()
                    setUser(userData)
                } catch (error) {
                    localStorage.removeItem('token')
                    setUser(null)
                }
            }
            setLoading(false)
        }
        initAuth()
    }, [])

    const login = async (email: string, password: string) => {
        try {
            const response = await authService.login(email, password)
            const { user, token } = response.data
            localStorage.setItem('token', token)
            setUser(user)
            toast.success('Login successful!')
            router.push('/dashboard')
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Login failed')
            throw error
        }
    }

    const register = async (username: string, email: string, password: string, role?: string) => {
        try {
            const response = await authService.register(username, email, password, role)
            const { user, token } = response.data
            localStorage.setItem('token', token)
            setUser(user)
            toast.success('Registration successful!')
            router.push('/dashboard')
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Registration failed')
            throw error
        }
    }

    const logout = () => {
        localStorage.removeItem('token')
        setUser(null)
        toast.success('Logged out successfully')
        router.push('/login')
    }

    return (
        <AuthContext.Provider value={{ user, loading, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    )
}

export { AuthContext }