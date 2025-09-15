'use client'

import { useAuth } from '@/lib/auth-context'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import Link from 'next/link'
import { BarChart3, Users, ShoppingCart, TrendingUp } from 'lucide-react'

export default function HomePage() {
    const { user, loading } = useAuth()
    const router = useRouter()

    useEffect(() => {
        if (!loading && user) {
            router.push('/dashboard')
        }
    }, [user, loading, router])

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
            </div>
        )
    }

    if (user) {
        return null // Will redirect to dashboard
    }

    return (
        <div className="min-h-screen cosmic-gradient">
            {/* Header */}
            <header className="glass-card shadow-lg border-0 m-4">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center py-6">
                        <div className="flex items-center">
                            <BarChart3 className="h-8 w-8 text-primary-600" />
                            <span className="ml-2 text-2xl font-bold text-gray-900">RetailFlow</span>
                        </div>
                        <div className="flex space-x-4">
                            <Link href="/auth/login" className="btn-secondary">
                                Login
                            </Link>
                            <Link href="/auth/register" className="btn-primary floating-animation">
                                Get Started
                            </Link>
                        </div>
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="text-center">
                    <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
                        Multi-tenant Shopify
                        <span className="text-primary-600"> Analytics</span>
                    </h1>
                    <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
                        Seamlessly integrate, analyze, and visualize your Shopify store data with
                        enterprise-grade multi-tenant architecture and real-time insights.
                    </p>
                    <div className="flex justify-center space-x-4">
                        <Link href="/auth/register" className="btn-primary text-lg px-8 py-3">
                            Start Free Trial
                        </Link>
                        <Link href="#features" className="btn-secondary text-lg px-8 py-3">
                            Learn More
                        </Link>
                    </div>
                </div>

                {/* Features */}
                <div id="features" className="mt-24 grid md:grid-cols-3 gap-8">
                    <div className="glass-card text-center hover:scale-105 transition-transform duration-300">
                        <Users className="h-12 w-12 text-primary-600 mx-auto mb-4" />
                        <h3 className="text-xl font-semibold mb-2">Customer Analytics</h3>
                        <p className="text-gray-600">
                            Track customer behavior, spending patterns, and lifetime value with detailed insights.
                        </p>
                    </div>
                    <div className="glass-card text-center hover:scale-105 transition-transform duration-300">
                        <ShoppingCart className="h-12 w-12 text-primary-600 mx-auto mb-4" />
                        <h3 className="text-xl font-semibold mb-2">Order Management</h3>
                        <p className="text-gray-600">
                            Monitor orders, revenue trends, and product performance in real-time.
                        </p>
                    </div>
                    <div className="glass-card text-center hover:scale-105 transition-transform duration-300">
                        <TrendingUp className="h-12 w-12 text-primary-600 mx-auto mb-4" />
                        <h3 className="text-xl font-semibold mb-2">Business Intelligence</h3>
                        <p className="text-gray-600">
                            Make data-driven decisions with comprehensive analytics and reporting.
                        </p>
                    </div>
                </div>

                {/* CTA Section */}
                <div className="mt-24 text-center">
                    <div className="glass-card max-w-2xl mx-auto">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">
                            Ready to get started?
                        </h2>
                        <p className="text-gray-600 mb-6">
                            Join thousands of retailers who trust XenoSync for their Shopify analytics needs.
                        </p>
                        <Link href="/auth/register" className="btn-primary text-lg px-8 py-3">
                            Create Your Account
                        </Link>
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-12 mt-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="flex items-center justify-center mb-4">
                        <BarChart3 className="h-6 w-6 text-primary-400" />
                        <span className="ml-2 text-xl font-bold">XenoSync</span>
                    </div>
                    <p className="text-gray-400">
                        Built for the Xeno FDE Internship Assignment 2025
                    </p>
                </div>
            </footer>
        </div>
    )
}