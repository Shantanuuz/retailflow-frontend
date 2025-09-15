'use client'

import { useState, useEffect } from 'react'
import { api } from '@/lib/api'
import toast from 'react-hot-toast'
import {
    Users,
    ShoppingCart,
    Package,
    DollarSign,
    TrendingUp,
    TrendingDown,
    Calendar
} from 'lucide-react'
import MetricCard from '@/components/dashboard/MetricCard'
import OrdersChart from '@/components/dashboard/OrdersChart'
import TopCustomers from '@/components/dashboard/TopCustomers'
import RevenueChart from '@/components/dashboard/RevenueChart'

interface OverviewData {
    totalCustomers: number
    totalOrders: number
    totalProducts: number
    totalRevenue: number
    recentOrders: number
}

export default function DashboardPage() {
    const [overview, setOverview] = useState<OverviewData | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchOverview()
    }, [])

    const fetchOverview = async () => {
        try {
            const response = await api.get('/analytics/overview')
            setOverview(response.data)
        } catch (error: any) {
            toast.error('Failed to fetch overview data')
            console.error('Overview fetch error:', error)
        } finally {
            setLoading(false)
        }
    }

    if (loading) {
        return (
            <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[...Array(4)].map((_, i) => (
                        <div key={i} className="card animate-pulse">
                            <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                            <div className="h-8 bg-gray-200 rounded w-1/2"></div>
                        </div>
                    ))}
                </div>
            </div>
        )
    }

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div className="md:flex md:items-center md:justify-between">
                <div className="flex-1 min-w-0">
                    <h2 className="text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
                        Dashboard Overview
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Welcome back! Here's what's happening with your store.
                    </p>
                </div>
                <div className="mt-4 flex md:mt-0 md:ml-4">
                    <button
                        onClick={fetchOverview}
                        className="btn-secondary"
                    >
                        Refresh Data
                    </button>
                </div>
            </div>

            {/* Metrics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <MetricCard
                    title="Total Customers"
                    value={overview?.totalCustomers || 0}
                    icon={Users}
                    color="blue"
                    change={12}
                    changeType="increase"
                />
                <MetricCard
                    title="Total Orders"
                    value={overview?.totalOrders || 0}
                    icon={ShoppingCart}
                    color="green"
                    change={8}
                    changeType="increase"
                />
                <MetricCard
                    title="Total Products"
                    value={overview?.totalProducts || 0}
                    icon={Package}
                    color="purple"
                    change={3}
                    changeType="increase"
                />
                <MetricCard
                    title="Total Revenue"
                    value={overview?.totalRevenue || 0}
                    icon={DollarSign}
                    color="yellow"
                    change={15}
                    changeType="increase"
                    prefix="$"
                />
            </div>

            {/* Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <div className="card">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-medium text-gray-900">Recent Orders</h3>
                            <Calendar className="h-5 w-5 text-gray-400" />
                        </div>
                        <div className="bg-gray-50 rounded-lg p-4 text-center">
                            <TrendingUp className="h-8 w-8 text-primary-600 mx-auto mb-2" />
                            <p className="text-2xl font-bold text-gray-900">{overview?.recentOrders || 0}</p>
                            <p className="text-sm text-gray-500">Orders in last 30 days</p>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h3>
                    <div className="space-y-3">
                        <button className="w-full btn-primary text-left">
                            Sync Shopify Data
                        </button>
                        <button className="w-full btn-secondary text-left">
                            View Analytics
                        </button>
                        <button className="w-full btn-secondary text-left">
                            Export Reports
                        </button>
                    </div>
                </div>
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <OrdersChart />
                <RevenueChart />
            </div>

            {/* Top Customers */}
            <TopCustomers />
        </div>
    )
}