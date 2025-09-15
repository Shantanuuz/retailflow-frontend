'use client'

import { useState, useEffect } from 'react'
import { api } from '@/lib/api'
import { Users, Crown, Mail, ShoppingBag } from 'lucide-react'

interface Customer {
    id: string
    firstName: string | null
    lastName: string | null
    email: string | null
    totalSpent: number
    ordersCount: number
}

export default function TopCustomers() {
    const [customers, setCustomers] = useState<Customer[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchTopCustomers()
    }, [])

    const fetchTopCustomers = async () => {
        try {
            setLoading(true)
            const response = await api.get('/analytics/top-customers?limit=5')
            setCustomers(response.data)
        } catch (error) {
            console.error('Failed to fetch top customers:', error)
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

    const getCustomerName = (customer: Customer) => {
        if (customer.firstName || customer.lastName) {
            return `${customer.firstName || ''} ${customer.lastName || ''}`.trim()
        }
        return customer.email || 'Unknown Customer'
    }

    const getInitials = (customer: Customer) => {
        const name = getCustomerName(customer)
        return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    }

    return (
        <div className="card">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center">
                    <Crown className="h-5 w-5 text-yellow-500 mr-2" />
                    <h3 className="text-lg font-medium text-gray-900">Top Customers</h3>
                </div>
                <span className="text-sm text-gray-500">By total spend</span>
            </div>

            {loading ? (
                <div className="space-y-4">
                    {[...Array(5)].map((_, i) => (
                        <div key={i} className="flex items-center space-x-4 animate-pulse">
                            <div className="h-12 w-12 bg-gray-200 rounded-full"></div>
                            <div className="flex-1">
                                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                                <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                            </div>
                            <div className="h-4 bg-gray-200 rounded w-20"></div>
                        </div>
                    ))}
                </div>
            ) : customers.length > 0 ? (
                <div className="space-y-4">
                    {customers.map((customer, index) => (
                        <div key={customer.id} className="flex items-center space-x-4 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                            <div className="relative">
                                <div className="h-12 w-12 bg-primary-600 rounded-full flex items-center justify-center">
                                    <span className="text-white font-medium text-sm">
                                        {getInitials(customer)}
                                    </span>
                                </div>
                                {index === 0 && (
                                    <Crown className="absolute -top-1 -right-1 h-4 w-4 text-yellow-500" />
                                )}
                            </div>

                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-gray-900 truncate">
                                    {getCustomerName(customer)}
                                </p>
                                <div className="flex items-center space-x-4 text-xs text-gray-500">
                                    {customer.email && (
                                        <div className="flex items-center">
                                            <Mail className="h-3 w-3 mr-1" />
                                            <span className="truncate">{customer.email}</span>
                                        </div>
                                    )}
                                    <div className="flex items-center">
                                        <ShoppingBag className="h-3 w-3 mr-1" />
                                        <span>{customer.ordersCount} orders</span>
                                    </div>
                                </div>
                            </div>

                            <div className="text-right">
                                <p className="text-sm font-semibold text-gray-900">
                                    {formatCurrency(customer.totalSpent)}
                                </p>
                                <p className="text-xs text-gray-500">
                                    #{index + 1}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-8 text-gray-500">
                    <Users className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                    <p>No customer data available</p>
                    <p className="text-sm">Sync your Shopify data to see top customers</p>
                </div>
            )}
        </div>
    )
}