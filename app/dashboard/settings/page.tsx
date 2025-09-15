'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/lib/auth-context'
import { api } from '@/lib/api'
import toast from 'react-hot-toast'
import {
    User,
    Store,
    Settings as SettingsIcon,
    Save,
    Shield,
    Database,
    Bell,
    Palette
} from 'lucide-react'

export default function SettingsPage() {
    const { user } = useAuth()
    const [profile, setProfile] = useState({
        name: '',
        email: '',
        shopifyDomain: ''
    })
    const [loading, setLoading] = useState(false)
    const [saving, setSaving] = useState(false)

    useEffect(() => {
        if (user) {
            setProfile({
                name: user.name || '',
                email: user.email || '',
                shopifyDomain: user.shopifyDomain || ''
            })
        }
    }, [user])

    const handleSave = async () => {
        setSaving(true)
        try {
            await api.put('/tenants/profile', {
                name: profile.name,
                shopifyDomain: profile.shopifyDomain
            })
            toast.success('Profile updated successfully!')
        } catch (error: any) {
            toast.error(error.response?.data?.error || 'Failed to update profile')
        } finally {
            setSaving(false)
        }
    }

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div className="md:flex md:items-center md:justify-between">
                <div className="flex-1 min-w-0">
                    <h2 className="text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
                        Settings
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Manage your account settings and preferences.
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Settings Navigation */}
                <div className="lg:col-span-1">
                    <div className="card">
                        <h3 className="text-lg font-medium text-gray-900 mb-4">Settings Menu</h3>
                        <nav className="space-y-2">
                            <a href="#profile" className="flex items-center px-3 py-2 text-sm font-medium text-primary-700 bg-primary-50 rounded-md">
                                <User className="h-4 w-4 mr-3" />
                                Profile Settings
                            </a>
                            <a href="#store" className="flex items-center px-3 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-md">
                                <Store className="h-4 w-4 mr-3" />
                                Store Configuration
                            </a>
                            <a href="#security" className="flex items-center px-3 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-md">
                                <Shield className="h-4 w-4 mr-3" />
                                Security
                            </a>
                            <a href="#data" className="flex items-center px-3 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-md">
                                <Database className="h-4 w-4 mr-3" />
                                Data Management
                            </a>
                            <a href="#notifications" className="flex items-center px-3 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-md">
                                <Bell className="h-4 w-4 mr-3" />
                                Notifications
                            </a>
                            <a href="#appearance" className="flex items-center px-3 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-md">
                                <Palette className="h-4 w-4 mr-3" />
                                Appearance
                            </a>
                        </nav>
                    </div>
                </div>

                {/* Settings Content */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Profile Settings */}
                    <div id="profile" className="card">
                        <div className="flex items-center mb-6">
                            <User className="h-5 w-5 text-gray-400 mr-2" />
                            <h3 className="text-lg font-medium text-gray-900">Profile Settings</h3>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label htmlFor="name" className="label">
                                    Full Name
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    value={profile.name}
                                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                                    className="input-field"
                                    placeholder="Enter your full name"
                                />
                            </div>

                            <div>
                                <label htmlFor="email" className="label">
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    value={profile.email}
                                    disabled
                                    className="input-field bg-gray-50 cursor-not-allowed"
                                    placeholder="Email cannot be changed"
                                />
                                <p className="mt-1 text-sm text-gray-500">
                                    Email address cannot be modified for security reasons.
                                </p>
                            </div>

                            <div>
                                <label htmlFor="shopifyDomain" className="label">
                                    Shopify Store Domain
                                </label>
                                <div className="flex">
                                    <input
                                        type="text"
                                        id="shopifyDomain"
                                        value={profile.shopifyDomain}
                                        onChange={(e) => setProfile({ ...profile, shopifyDomain: e.target.value })}
                                        className="input-field rounded-r-none"
                                        placeholder="your-store-name"
                                    />
                                    <span className="inline-flex items-center px-3 rounded-r-md border border-l-0 border-gray-300 bg-gray-50 text-gray-500 text-sm">
                                        .myshopify.com
                                    </span>
                                </div>
                            </div>

                            <div className="flex justify-end">
                                <button
                                    onClick={handleSave}
                                    disabled={saving}
                                    className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {saving ? (
                                        <>
                                            <SettingsIcon className="animate-spin h-4 w-4 mr-2" />
                                            Saving...
                                        </>
                                    ) : (
                                        <>
                                            <Save className="h-4 w-4 mr-2" />
                                            Save Changes
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Store Configuration */}
                    <div id="store" className="card">
                        <div className="flex items-center mb-6">
                            <Store className="h-5 w-5 text-gray-400 mr-2" />
                            <h3 className="text-lg font-medium text-gray-900">Store Configuration</h3>
                        </div>

                        <div className="space-y-4">
                            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                                <div className="flex">
                                    <Store className="h-5 w-5 text-blue-400 mt-0.5" />
                                    <div className="ml-3">
                                        <h4 className="text-sm font-medium text-blue-800">
                                            Shopify Integration Status
                                        </h4>
                                        <p className="mt-1 text-sm text-blue-700">
                                            Your store is configured but not yet connected. Go to the Shopify Sync page to connect your store.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="label">Store Name</label>
                                    <input
                                        type="text"
                                        value={profile.name}
                                        disabled
                                        className="input-field bg-gray-50"
                                    />
                                </div>
                                <div>
                                    <label className="label">Store Domain</label>
                                    <input
                                        type="text"
                                        value={`${profile.shopifyDomain}.myshopify.com`}
                                        disabled
                                        className="input-field bg-gray-50"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Security Settings */}
                    <div id="security" className="card">
                        <div className="flex items-center mb-6">
                            <Shield className="h-5 w-5 text-gray-400 mr-2" />
                            <h3 className="text-lg font-medium text-gray-900">Security Settings</h3>
                        </div>

                        <div className="space-y-4">
                            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                                <div className="flex">
                                    <Shield className="h-5 w-5 text-green-400 mt-0.5" />
                                    <div className="ml-3">
                                        <h4 className="text-sm font-medium text-green-800">
                                            Account Security
                                        </h4>
                                        <p className="mt-1 text-sm text-green-700">
                                            Your account is secured with JWT authentication and all data is encrypted.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <div className="flex justify-between items-center py-2">
                                    <div>
                                        <p className="text-sm font-medium text-gray-900">Two-Factor Authentication</p>
                                        <p className="text-sm text-gray-500">Add an extra layer of security to your account</p>
                                    </div>
                                    <button className="btn-secondary text-sm">
                                        Enable 2FA
                                    </button>
                                </div>

                                <div className="flex justify-between items-center py-2">
                                    <div>
                                        <p className="text-sm font-medium text-gray-900">Change Password</p>
                                        <p className="text-sm text-gray-500">Update your account password</p>
                                    </div>
                                    <button className="btn-secondary text-sm">
                                        Change Password
                                    </button>
                                </div>

                                <div className="flex justify-between items-center py-2">
                                    <div>
                                        <p className="text-sm font-medium text-gray-900">Active Sessions</p>
                                        <p className="text-sm text-gray-500">Manage your active login sessions</p>
                                    </div>
                                    <button className="btn-secondary text-sm">
                                        View Sessions
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Data Management */}
                    <div id="data" className="card">
                        <div className="flex items-center mb-6">
                            <Database className="h-5 w-5 text-gray-400 mr-2" />
                            <h3 className="text-lg font-medium text-gray-900">Data Management</h3>
                        </div>

                        <div className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="bg-gray-50 p-4 rounded-lg">
                                    <h4 className="text-sm font-medium text-gray-900 mb-2">Data Sync</h4>
                                    <p className="text-sm text-gray-600 mb-3">
                                        Automatically sync your Shopify data every hour
                                    </p>
                                    <button className="btn-secondary text-sm w-full">
                                        Configure Sync
                                    </button>
                                </div>

                                <div className="bg-gray-50 p-4 rounded-lg">
                                    <h4 className="text-sm font-medium text-gray-900 mb-2">Data Export</h4>
                                    <p className="text-sm text-gray-600 mb-3">
                                        Export your analytics data as CSV or PDF
                                    </p>
                                    <button className="btn-secondary text-sm w-full">
                                        Export Data
                                    </button>
                                </div>
                            </div>

                            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                                <div className="flex">
                                    <Database className="h-5 w-5 text-red-400 mt-0.5" />
                                    <div className="ml-3">
                                        <h4 className="text-sm font-medium text-red-800">
                                            Danger Zone
                                        </h4>
                                        <p className="mt-1 text-sm text-red-700 mb-3">
                                            These actions cannot be undone. Please be careful.
                                        </p>
                                        <div className="space-y-2">
                                            <button className="btn-secondary text-sm text-red-700 border-red-300 hover:bg-red-50">
                                                Clear All Data
                                            </button>
                                            <button className="btn-secondary text-sm text-red-700 border-red-300 hover:bg-red-50 ml-2">
                                                Delete Account
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}