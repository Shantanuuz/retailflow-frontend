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
    ResponsiveContainer,
    BarChart,
    Bar
} from 'recharts'
import { Calendar } from 'lucide-react'

interface OrderData {
    date: string
    count: number
    revenue: number
}

export default function OrdersChart() {
    const [data, setData] = useState<OrderData[]>([])
    const [loading, setLoading] = useState(true)
    const [dateRange, setDateRange] = useState('30') // days

    useEffect(() => {
        fetchOrdersData()
    }, [dateRange])

    const fetchOrdersData = async () => {
        try {
            setLoading(true)
            const endDate = new Date()
            const startDate = new Date()
            startDate.setDate(startDate.getDate() - parseInt(dateRange))

            const response = await api.get('/analytics/orders-by-date', {
                params: {
                    startDate: startDate.toISOString(),
                    endDate: endDate.toISOString()
                }
            })

            setData(response.data)
        } catch (error) {
            console.error('Failed to fetch orders data:', error)
        } finally {
            setLoading(false)
        }
    }

    const formatDate = (dateStr: string) => {
        const date = new Date(dateStr)
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    }

    return (
        <div className="card">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center">
                    <Calendar className="h-5 w-5 text-gray-400 mr-2" />
                    <h3 className="text-lg font-medium text-gray-900">Orders Over Time</h3>
                </div>
                <select
                    value={dateRange}
                    onChange={(e) => setDateRange(e.target.value)}
                    className="text-sm border border-gray-300 rounded-md px-3 py-1 focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                    <option value="7">Last 7 days</option>
                    <option value="30">Last 30 days</option>
                    <option value="90">Last 90 days</option>
                </select>
            </div>

            {loading ? (
                <div className="h-64 flex items-center justify-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
                </div>
            ) : data.length > 0 ? (
                <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={data}>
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
                                formatter={(value: number, name: string) => [
                                    name === 'count' ? `${value} orders` : `$${value.toFixed(2)}`,
                                    name === 'count' ? 'Orders' : 'Revenue'
                                ]}
                                contentStyle={{
                                    backgroundColor: 'white',
                                    border: '1px solid #e5e7eb',
                                    borderRadius: '8px',
                                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                                }}
                            />
                            <Bar
                                dataKey="count"
                                fill="#9333ea"
                                radius={[4, 4, 0, 0]}
                                name="count"
                            />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            ) : (
                <div className="h-64 flex items-center justify-center text-gray-500">
                    <div className="text-center">
                        <Calendar className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                        <p>No order data available</p>
                        <p className="text-sm">Sync your Shopify data to see charts</p>
                    </div>
                </div>
            )}
        </div>
    )
}