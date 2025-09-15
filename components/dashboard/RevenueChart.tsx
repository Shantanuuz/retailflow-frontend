'use client'

import { useState, useEffect } from 'react'
import { api } from '@/lib/api'
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from 'recharts'
import { TrendingUp } from 'lucide-react'

interface RevenueData {
    month: string
    revenue: number
    orders: number
}

export default function RevenueChart() {
    const [data, setData] = useState<RevenueData[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchRevenueData()
    }, [])

    const fetchRevenueData = async () => {
        try {
            setLoading(true)
            const response = await api.get('/analytics/revenue-trends?months=6')
            setData(response.data)
        } catch (error) {
            console.error('Failed to fetch revenue data:', error)
        } finally {
            setLoading(false)
        }
    }

    const formatMonth = (monthStr: string) => {
        const [year, month] = monthStr.split('-')
        const date = new Date(parseInt(year), parseInt(month) - 1)
        return date.toLocaleDateString('en-US', { month: 'short', year: '2-digit' })
    }

    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        }).format(value)
    }

    return (
        <div className="card">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center">
                    <TrendingUp className="h-5 w-5 text-gray-400 mr-2" />
                    <h3 className="text-lg font-medium text-gray-900">Revenue Trends</h3>
                </div>
                <span className="text-sm text-gray-500">Last 6 months</span>
            </div>

            {loading ? (
                <div className="h-64 flex items-center justify-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
                </div>
            ) : data.length > 0 ? (
                <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={data}>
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
                                contentStyle={{
                                    backgroundColor: 'white',
                                    border: '1px solid #e5e7eb',
                                    borderRadius: '8px',
                                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                                }}
                            />
                            <Line
                                type="monotone"
                                dataKey="revenue"
                                stroke="#10b981"
                                strokeWidth={3}
                                dot={{ fill: '#10b981', strokeWidth: 2, r: 4 }}
                                activeDot={{ r: 6, stroke: '#10b981', strokeWidth: 2 }}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            ) : (
                <div className="h-64 flex items-center justify-center text-gray-500">
                    <div className="text-center">
                        <TrendingUp className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                        <p>No revenue data available</p>
                        <p className="text-sm">Sync your Shopify data to see trends</p>
                    </div>
                </div>
            )}
        </div>
    )
}