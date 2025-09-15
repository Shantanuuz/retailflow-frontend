'use client'

import { useState, useEffect } from 'react'
import { api } from '@/lib/api'
import {
    BarChart,
    Bar,
    LineChart,
    Line,
    PieChart,
    Pie,
    Cell,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Legend
} from 'recharts'
import { TrendingUp, Package, Calendar, Filter } from 'lucide-react'

interface ProductPerformance {
    productId: string
    title: string
    totalQuantity: number
    totalRevenue: number
    orderCount: number
}

export default function AnalyticsPage() {
    const [productData, setProductData] = useState<ProductPerformance[]>([])
    const [revenueData, setRevenueData] = useState([])
    const [ordersData, setOrdersData] = useState([])
    const [loading, setLoading] = useState(true)
    const [dateRange, setDateRange] = useState('30')

    useEffect(() => {
        fetchAnalyticsData()
    }, [dateRange])

    const fetchAnalyticsData = async () => {
        try {
            setLoading(true)

            const [productResponse, revenueResponse, ordersResponse] = await Promise.all([
                api.get('/analytics/product-performance'),
                api.get(`/analytics/revenue-trends?months=6`),
                api.get('/analytics/orders-by-date', {
                    params: {
                        startDate: new Date(Date.now() - parseInt(dateRange) * 24 * 60 * 60 * 1000).toISOString(),
                        endDate: new Date().toISOString()
                    }
                })
            ])

            setProductData(productResponse.data)
            setRevenueData(revenueResponse.data)
            setOrdersData(ordersResponse.data)
        } catch (error) {
            console.error('Failed to fetch analytics data:', error)
        } finally {
            setLoading(false)
        }
    }

    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        }).format(value)
    }

    const formatDate = (dateStr: string) => {
        const date = new Date(dateStr)
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    }

    const formatMonth = (monthStr: string) => {
        const [year, month] = monthStr.split('-')
        const date = new Date(parseInt(year), parseInt(month) - 1)
        return date.toLocaleDateString('en-US', { month: 'short', year: '2-digit' })
    }

    const COLORS = ['#9333ea', '#10b981', '#f59e0b', '#ef4444', '#a855f7', '#7c3aed']

    if (loading) {
        return (
            <div className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {[...Array(4)].map((_, i) => (
                        <div key={i} className="card animate-pulse">
                            <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
                            <div className="h-64 bg-gray-200 rounded"></div>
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
                        Advanced Analytics
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Deep dive into your store's performance with detailed charts and insights.
                    </p>
                </div>
                <div className="mt-4 flex md:mt-0 md:ml-4">
                    <select
                        value={dateRange}
                        onChange={(e) => setDateRange(e.target.value)}
                        className="btn-secondary"
                    >
                        <option value="7">Last 7 days</option>
                        <option value="30">Last 30 days</option>
                        <option value="90">Last 90 days</option>
                    </select>
                </div>
            </div>

            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Revenue Trends */}
                <div className="card">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center">
                            <TrendingUp className="h-5 w-5 text-green-500 mr-2" />
                            <h3 className="text-lg font-medium text-gray-900">Revenue Trends</h3>
                        </div>
                    </div>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={revenueData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                                <XAxis
                                    dataKey="month"
                                    tickFormatter={formatMonth}
                                    stroke="#6b7280"
                                    fontSize={12}
                                />
                                <YAxis
                                    tickFormatter={formatCurrency}
                                    stroke="#6b7280"
                                    fontSize={12}
                                />
                                <Tooltip
                                    labelFormatter={(value) => formatMonth(value as string)}
                                    formatter={(value: number) => [formatCurrency(value), 'Revenue']}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="revenue"
                                    stroke="#10b981"
                                    strokeWidth={3}
                                    dot={{ fill: '#10b981', strokeWidth: 2, r: 4 }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Orders Over Time */}
                <div className="card">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center">
                            <Calendar className="h-5 w-5 text-blue-500 mr-2" />
                            <h3 className="text-lg font-medium text-gray-900">Daily Orders</h3>
                        </div>
                    </div>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={ordersData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                                <XAxis
                                    dataKey="date"
                                    tickFormatter={formatDate}
                                    stroke="#6b7280"
                                    fontSize={12}
                                />
                                <YAxis stroke="#6b7280" fontSize={12} />
                                <Tooltip
                                    labelFormatter={(value) => formatDate(value as string)}
                                    formatter={(value: number) => [`${value} orders`, 'Orders']}
                                />
                                <Bar
                                    dataKey="count"
                                    fill="#3b82f6"
                                    radius={[4, 4, 0, 0]}
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Product Performance */}
                <div className="card">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center">
                            <Package className="h-5 w-5 text-purple-500 mr-2" />
                            <h3 className="text-lg font-medium text-gray-900">Top Products by Quantity</h3>
                        </div>
                    </div>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={productData.slice(0, 8)} layout="horizontal">
                                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                                <XAxis type="number" stroke="#6b7280" fontSize={12} />
                                <YAxis
                                    dataKey="title"
                                    type="category"
                                    width={120}
                                    stroke="#6b7280"
                                    fontSize={10}
                                    tickFormatter={(value) => value.length > 15 ? `${value.slice(0, 15)}...` : value}
                                />
                                <Tooltip
                                    formatter={(value: number, name: string) => [
                                        `${value} units`,
                                        'Quantity Sold'
                                    ]}
                                />
                                <Bar
                                    dataKey="totalQuantity"
                                    fill="#8b5cf6"
                                    radius={[0, 4, 4, 0]}
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Product Revenue Distribution */}
                <div className="card">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center">
                            <Filter className="h-5 w-5 text-yellow-500 mr-2" />
                            <h3 className="text-lg font-medium text-gray-900">Revenue by Product</h3>
                        </div>
                    </div>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={productData.slice(0, 6)}
                                    cx="50%"
                                    cy="50%"
                                    labelLine={false}
                                    label={({ title, percent }) =>
                                        `${title.length > 10 ? title.slice(0, 10) + '...' : title} ${(percent * 100).toFixed(0)}%`
                                    }
                                    outerRadius={80}
                                    fill="#8884d8"
                                    dataKey="totalRevenue"
                                >
                                    {productData.slice(0, 6).map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    formatter={(value: number) => [formatCurrency(value), 'Revenue']}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Product Performance Table */}
            <div className="card">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-medium text-gray-900">Product Performance Details</h3>
                </div>

                {productData.length > 0 ? (
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Product
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Quantity Sold
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Revenue
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Orders
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Avg. Order Value
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {productData.map((product, index) => (
                                    <tr key={product.productId} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm font-medium text-gray-900">
                                                {product.title}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                            {product.totalQuantity.toLocaleString()}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                            {formatCurrency(product.totalRevenue)}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                            {product.orderCount}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                            {formatCurrency(product.totalRevenue / product.orderCount)}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className="text-center py-8 text-gray-500">
                        <Package className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                        <p>No product data available</p>
                        <p className="text-sm">Sync your Shopify data to see product performance</p>
                    </div>
                )}
            </div>
        </div>
    )
}