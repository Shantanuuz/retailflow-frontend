'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import Cookies from 'js-cookie'
import { api } from './api'

interface User {
    id: string
    name: string
    email: string
    shopifyDomain: string
}

interface AuthContextType {
    user: User | null
    loading: boolean
    login: (email: string, password: string) => Promise<void>
    register: (data: RegisterData) => Promise<void>
    logout: () => void
}

interface RegisterData {
    name: string
    email: string
    shopifyDomain: string
    password: string
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const token = Cookies.get('token')
        if (token) {
            // Set token in API headers
            api.defaults.headers.common['Authorization'] = `Bearer ${token}`

            // Add timeout to prevent infinite loading
            const timeoutId = setTimeout(() => {
                console.log('API request timeout, clearing loading state')
                setLoading(false)
            }, 3000) // 3 second timeout

            // Fetch user profile
            api.get('/tenants/profile')
                .then(response => {
                    clearTimeout(timeoutId)
                    setUser(response.data)
                })
                .catch((error) => {
                    clearTimeout(timeoutId)
                    console.log('Auth error:', error.message)
                    // Invalid token, remove it
                    Cookies.remove('token')
                    delete api.defaults.headers.common['Authorization']
                })
                .finally(() => {
                    clearTimeout(timeoutId)
                    setLoading(false)
                })
        } else {
            setLoading(false)
        }
    }, [])

    const login = async (email: string, password: string) => {
        const response = await api.post('/auth/login', { email, password })
        const { token, tenant } = response.data

        // Log token for debugging (remove in production)
        console.log('🔑 JWT Token received:', token)
        console.log('👤 User data:', tenant)

        // Store token
        Cookies.set('token', token, { expires: 7 })
        api.defaults.headers.common['Authorization'] = `Bearer ${token}`

        setUser(tenant)
    }

    const register = async (data: RegisterData) => {
        const response = await api.post('/auth/register', data)
        const { token, tenant } = response.data

        // Store token
        Cookies.set('token', token, { expires: 7 })
        api.defaults.headers.common['Authorization'] = `Bearer ${token}`

        setUser(tenant)
    }

    const logout = () => {
        Cookies.remove('token')
        delete api.defaults.headers.common['Authorization']
        setUser(null)
    }

    return (
        <AuthContext.Provider value={{ user, loading, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    const context = useContext(AuthContext)
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider')
    }
    return context
}