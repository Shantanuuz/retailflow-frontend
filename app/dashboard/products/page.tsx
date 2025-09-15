'use client'

import { useState, useEffect } from 'react'
import { api } from '@/lib/api'
import { Package, DollarSign, TrendingUp, BarChart3 } from 'lucide-react'

interface Product {
    productId: string
    title: string
    totalQuantity: number
    totalRevenue: number
    orderCount: number
}

export default function ProductsPage() {
    const [products, setProducts] = useState<Product[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchProducts()
    }, [])

    const fetchProducts = async () => {
        try {
            const response = await api.get('/analytics/product-performance')
            setProducts(response.data)
        } catch (error) {
            console.error('Failed to fetch products:', error)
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

    if (loading) {
        return (
            <div className="space-y-6">
                <div className="animate-pulse">
                    <div className="h-8 bg-gray-200 rounded w-1/4 mb-4"></div>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                        {[...Array(4)].map((_, i) => (
                            <div key={i} className="card">
                                <div className="h-16 bg-gray-200 rounded"></div>
                            </div>
                        ))}
                    </div>
                    <div className="card">
                        <div className="h-64 bg-gray-200 rounded"></div>
                    </div>
                </div>
            </div>
        )
    }

    const totalProducts = products.length
    const totalRevenue = products.reduce((sum, product) => sum + product.totalRevenue, 0)
    const totalQuantitySold = products.reduce((sum, product) => sum + product.totalQuantity, 0)
    const totalOrders = products.reduce((sum, product) => sum + product.orderCount, 0)

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div className="md:flex md:items-center md:justify-between">
                <div className="flex-1 min-w-0">
                    <h2 className="text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
                        Product Performance
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Analyze your product sales performance and identify top performers.
                    </p>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="card">
                    <div className="flex items-center">
                        <Package className="h-8 w-8 text-blue-500" />
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-500">Total Products</p>
                            <p className="text-2xl font-semibold text-gray-900">{totalProducts}</p>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <div className="flex items-center">
                        <DollarSign className="h-8 w-8 text-green-500" />
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-500">Total Revenue</p>
                            <p className="text-2xl font-semibold text-gray-900">
                                {formatCurrency(totalRevenue)}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <div className="flex items-center">
                        <TrendingUp className="h-8 w-8 text-purple-500" />
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-500">Units Sold</p>
                            <p className="text-2xl font-semibold text-gray-900">{totalQuantitySold}</p>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <div className="flex items-center">
                        <BarChart3 className="h-8 w-8 text-orange-500" />
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-500">Total Orders</p>
                            <p className="text-2xl font-semibold text-gray-900">{totalOrders}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Top Products */}
            <div className="card">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-medium text-gray-900">Product Performance</h3>
                </div>

                {products.length > 0 ? (
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Rank
                                    </th>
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
                                        Avg Order Value
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Performance
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {products.map((product, index) => {
                                    const avgOrderValue = product.totalRevenue / product.orderCount
                                    const performanceScore = (product.totalQuantity / totalQuantitySold) * 100

                                    return (
                                        <tr key={product.productId} className="hover:bg-gray-50">
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="flex items-center">
                                                    <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium ${index === 0 ? 'bg-yellow-100 text-yellow-800' :
                                                            index === 1 ? 'bg-gray-100 text-gray-800' :
                                                                index === 2 ? 'bg-orange-100 text-orange-800' :
                                                                    'bg-blue-100 text-blue-800'
                                                        }`}>
                                                        #{index + 1}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="flex items-center">
                                                    <div className="h-10 w-10 bg-gray-200 rounded-lg flex items-center justify-center">
                                                        <Package className="h-5 w-5 text-gray-500" />
                                                    </div>
                                                    <div className="ml-4">
                                                        <div className="text-sm font-medium text-gray-900">
                                                            {product.title}
                                                        </div>
                                                        <div className="text-sm text-gray-500">
                                                            ID: {product.productId}
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                <div className="flex items-center">
                                                    <span className="font-medium">{product.totalQuantity}</span>
                                                    <span className="ml-2 text-gray-500">units</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                                {formatCurrency(product.totalRevenue)}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                {product.orderCount}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                {formatCurrency(avgOrderValue)}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="flex items-center">
                                                    <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                                                        <div
                                                            className="bg-blue-600 h-2 rounded-full"
                                                            style={{ width: `${Math.min(performanceScore * 2, 100)}%` }}
                                                        ></div>
                                                    </div>
                                                    <span className="text-sm text-gray-600">
                                                        {performanceScore.toFixed(1)}%
                                                    </span>
                                                </div>
                                            </td>
                                        </tr>
                                    )
                                })}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className="text-center py-8 text-gray-500">
                        <Package className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                        <p>No products found</p>
                        <p className="text-sm">Sync your Shopify data to see product performance</p>
                    </div>
                )}
            </div>

            {/* Product Insights */}
            {products.length > 0 && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="card">
                        <h3 className="text-lg font-medium text-gray-900 mb-4">Top Performers</h3>
                        <div className="space-y-4">
                            {products.slice(0, 3).map((product, index) => (
                                <div key={product.productId} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                    <div className="flex items-center">
                                        <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium mr-3 ${index === 0 ? 'bg-yellow-500 text-white' :
                                                index === 1 ? 'bg-gray-500 text-white' :
                                                    'bg-orange-500 text-white'
                                            }`}>
                                            {index + 1}
                                        </span>
                                        <div>
                                            <p className="text-sm font-medium text-gray-900">{product.title}</p>
                                            <p className="text-xs text-gray-500">{product.totalQuantity} units sold</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm font-medium text-gray-900">
                                            {formatCurrency(product.totalRevenue)}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="card">
                        <h3 className="text-lg font-medium text-gray-900 mb-4">Performance Metrics</h3>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600">Average Revenue per Product</span>
                                <span className="text-sm font-medium text-gray-900">
                                    {formatCurrency(totalRevenue / totalProducts)}
                                </span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600">Average Units per Product</span>
                                <span className="text-sm font-medium text-gray-900">
                                    {Math.round(totalQuantitySold / totalProducts)}
                                </span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600">Average Orders per Product</span>
                                <span className="text-sm font-medium text-gray-900">
                                    {Math.round(totalOrders / totalProducts)}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}