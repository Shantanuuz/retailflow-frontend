'use client'

import { useState, useEffect } from 'react'
import { api } from '@/lib/api'
import { useAuth } from '@/lib/auth-context'
import toast from 'react-hot-toast'
import {
    Database,
    RefreshCw,
    CheckCircle,
    AlertCircle,
    Users,
    ShoppingCart,
    Package,
    Zap,
    Clock,
    ExternalLink
} from 'lucide-react'

interface SyncResult {
    customers: number
    products: number
    orders: number
}

export default function SyncPage() {
    const { user } = useAuth()
    const [accessToken, setAccessToken] = useState('')
    const [isConnected, setIsConnected] = useState(false)
    const [syncing, setSyncing] = useState(false)
    const [connecting, setConnecting] = useState(false)
    const [lastSync, setLastSync] = useState<Date | null>(null)
    const [syncResults, setSyncResults] = useState<SyncResult | null>(null)

    useEffect(() => {
        // Check if already connected (user has access token)
        if (user) {
            // In a real app, you'd check if the user has a valid access token
            // For demo purposes, we'll assume they need to connect
            setIsConnected(false)
        }
    }, [user])

    const handleConnect = async () => {
        if (!accessToken.trim()) {
            toast.error('Please enter your Shopify access token')
            return
        }

        setConnecting(true)
        try {
            const response = await api.post('/shopify/connect', {
                accessToken: accessToken.trim()
            })

            setIsConnected(true)
            toast.success('Shopify store connected successfully!')

            // Auto-sync after connection
            handleSync()
        } catch (error: any) {
            toast.error(error.response?.data?.error || 'Failed to connect to Shopify')
        } finally {
            setConnecting(false)
        }
    }

    const handleSync = async () => {
        setSyncing(true)
        try {
            const response = await api.post('/shopify/sync')
            setSyncResults(response.data.results)
            setLastSync(new Date())
            toast.success('Data sync completed successfully!')
        } catch (error: any) {
            toast.error(error.response?.data?.error || 'Sync failed')
        } finally {
            setSyncing(false)
        }
    }

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div className="md:flex md:items-center md:justify-between">
                <div className="flex-1 min-w-0">
                    <h2 className="text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
                        Shopify Integration
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Connect your Shopify store and sync your data for analytics.
                    </p>
                </div>
            </div>

            {/* Connection Status */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <div className="card">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-lg font-medium text-gray-900">Store Connection</h3>
                            <div className={`flex items-center px-3 py-1 rounded-full text-sm ${isConnected
                                    ? 'bg-green-100 text-green-800'
                                    : 'bg-yellow-100 text-yellow-800'
                                }`}>
                                {isConnected ? (
                                    <>
                                        <CheckCircle className="h-4 w-4 mr-1" />
                                        Connected
                                    </>
                                ) : (
                                    <>
                                        <AlertCircle className="h-4 w-4 mr-1" />
                                        Not Connected
                                    </>
                                )}
                            </div>
                        </div>

                        {!isConnected ? (
                            <div className="space-y-4">
                                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                                    <div className="flex">
                                        <Zap className="h-5 w-5 text-blue-400 mt-0.5" />
                                        <div className="ml-3">
                                            <h4 className="text-sm font-medium text-blue-800">
                                                Connect Your Shopify Store
                                            </h4>
                                            <p className="mt-1 text-sm text-blue-700">
                                                To get started, you'll need to create a private app in your Shopify admin
                                                and generate an access token with the required permissions.
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="accessToken" className="label">
                                        Shopify Access Token
                                    </label>
                                    <input
                                        type="password"
                                        id="accessToken"
                                        value={accessToken}
                                        onChange={(e) => setAccessToken(e.target.value)}
                                        className="input-field"
                                        placeholder="shpat_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
                                    />
                                    <p className="mt-1 text-sm text-gray-500">
                                        Your access token should have read permissions for customers, orders, and products.
                                    </p>
                                </div>

                                <button
                                    onClick={handleConnect}
                                    disabled={connecting || !accessToken.trim()}
                                    className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {connecting ? (
                                        <>
                                            <RefreshCw className="animate-spin h-4 w-4 mr-2" />
                                            Connecting...
                                        </>
                                    ) : (
                                        <>
                                            <Database className="h-4 w-4 mr-2" />
                                            Connect Store
                                        </>
                                    )}
                                </button>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                                    <div className="flex">
                                        <CheckCircle className="h-5 w-5 text-green-400 mt-0.5" />
                                        <div className="ml-3">
                                            <h4 className="text-sm font-medium text-green-800">
                                                Store Connected Successfully
                                            </h4>
                                            <p className="mt-1 text-sm text-green-700">
                                                Your Shopify store "{user?.shopifyDomain}.myshopify.com" is connected
                                                and ready for data synchronization.
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex space-x-4">
                                    <button
                                        onClick={handleSync}
                                        disabled={syncing}
                                        className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {syncing ? (
                                            <>
                                                <RefreshCw className="animate-spin h-4 w-4 mr-2" />
                                                Syncing Data...
                                            </>
                                        ) : (
                                            <>
                                                <RefreshCw className="h-4 w-4 mr-2" />
                                                Sync Now
                                            </>
                                        )}
                                    </button>

                                    <a
                                        href={`https://${user?.shopifyDomain}.myshopify.com/admin`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn-secondary"
                                    >
                                        <ExternalLink className="h-4 w-4 mr-2" />
                                        Open Shopify Admin
                                    </a>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Sync Status */}
                <div className="space-y-6">
                    <div className="card">
                        <h3 className="text-lg font-medium text-gray-900 mb-4">Sync Status</h3>

                        {lastSync ? (
                            <div className="space-y-3">
                                <div className="flex items-center text-sm text-gray-600">
                                    <Clock className="h-4 w-4 mr-2" />
                                    Last sync: {lastSync.toLocaleString()}
                                </div>

                                {syncResults && (
                                    <div className="space-y-2">
                                        <div className="flex items-center justify-between text-sm">
                                            <div className="flex items-center">
                                                <Users className="h-4 w-4 mr-2 text-blue-500" />
                                                Customers
                                            </div>
                                            <span className="font-medium">{syncResults.customers}</span>
                                        </div>
                                        <div className="flex items-center justify-between text-sm">
                                            <div className="flex items-center">
                                                <ShoppingCart className="h-4 w-4 mr-2 text-green-500" />
                                                Orders
                                            </div>
                                            <span className="font-medium">{syncResults.orders}</span>
                                        </div>
                                        <div className="flex items-center justify-between text-sm">
                                            <div className="flex items-center">
                                                <Package className="h-4 w-4 mr-2 text-purple-500" />
                                                Products
                                            </div>
                                            <span className="font-medium">{syncResults.products}</span>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="text-center py-4 text-gray-500">
                                <Database className="h-8 w-8 text-gray-300 mx-auto mb-2" />
                                <p className="text-sm">No sync performed yet</p>
                            </div>
                        )}
                    </div>

                    <div className="card">
                        <h3 className="text-lg font-medium text-gray-900 mb-4">Setup Guide</h3>
                        <div className="space-y-3 text-sm">
                            <div className="flex items-start">
                                <span className="flex-shrink-0 w-6 h-6 bg-primary-600 text-white rounded-full flex items-center justify-center text-xs font-medium mr-3 mt-0.5">
                                    1
                                </span>
                                <p>Go to your Shopify Admin → Apps → App and sales channel settings</p>
                            </div>
                            <div className="flex items-start">
                                <span className="flex-shrink-0 w-6 h-6 bg-primary-600 text-white rounded-full flex items-center justify-center text-xs font-medium mr-3 mt-0.5">
                                    2
                                </span>
                                <p>Create a private app with read permissions for customers, orders, and products</p>
                            </div>
                            <div className="flex items-start">
                                <span className="flex-shrink-0 w-6 h-6 bg-primary-600 text-white rounded-full flex items-center justify-center text-xs font-medium mr-3 mt-0.5">
                                    3
                                </span>
                                <p>Copy the Admin API access token and paste it above</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}