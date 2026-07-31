'use client'

import React, { useEffect, useState, useCallback, useMemo } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { useRouter } from 'next/navigation'
import Charts from '@/components/dashboard/Charts'
import RecentActivity from '@/components/dashboard/RecentActivity'
import StatsCard from '@/components/dashboard/StatsCard'
import { DashboardStats } from '@/types'
import {
    FiUsers,
    FiUserPlus,
    FiActivity,
    FiCalendar,
    FiShield,
    FiLock,
    FiFileText,
    FiTrendingUp,
    FiBarChart2,
    FiEye,
    FiEdit,
    FiTrash2,
    FiPlusCircle,
    FiChevronRight,
    FiClock,
    FiHeart,
    FiRefreshCw,
} from 'react-icons/fi'
import toast from 'react-hot-toast'

// ============================================
// CONSTANTS
// ============================================
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'

const STAT_CARDS = {
    doctors: {
        title: 'Total Doctors',
        icon: FiUserPlus,
        color: 'from-blue-500 to-blue-600',
        iconBg: 'bg-blue-100 text-blue-600',
        subtitle: 'Active Doctors',
    },
    patients: {
        title: 'Total Patients',
        icon: FiUsers,
        color: 'from-emerald-500 to-emerald-600',
        iconBg: 'bg-emerald-100 text-emerald-600',
        subtitle: 'Registered Patients',
    },
    specializations: {
        title: 'Specializations',
        icon: FiActivity,
        color: 'from-purple-500 to-purple-600',
        iconBg: 'bg-purple-100 text-purple-600',
        subtitle: 'Total Specializations',
    },
    growth: {
        title: 'Monthly Growth',
        icon: FiCalendar,
        color: 'from-orange-500 to-orange-600',
        iconBg: 'bg-orange-100 text-orange-600',
        subtitle: 'New Patients This Month',
    },
}

const ADMIN_STATS = {
    admins: {
        title: 'Admin Users',
        icon: FiShield,
        color: 'from-red-500 to-red-600',
        iconBg: 'bg-red-100 text-red-600',
        subtitle: 'Administrators',
    },
    users: {
        title: 'Regular Users',
        icon: FiLock,
        color: 'from-indigo-500 to-indigo-600',
        iconBg: 'bg-indigo-100 text-indigo-600',
        subtitle: 'Standard Users',
    },
    avgPatients: {
        title: 'Avg Patients/Doctor',
        icon: FiBarChart2,
        color: 'from-teal-500 to-teal-600',
        iconBg: 'bg-teal-100 text-teal-600',
        subtitle: 'Average Per Doctor',
    },
    health: {
        title: 'System Health',
        icon: FiTrendingUp,
        color: 'from-emerald-500 to-emerald-600',
        iconBg: 'bg-emerald-100 text-emerald-600',
        subtitle: 'All Systems Operational',
        value: '100%',
    },
}

const ADMIN_ACTIONS = [
    {
        title: 'Add Doctor',
        icon: FiPlusCircle,
        color: 'from-blue-50 to-blue-100 border-blue-200 hover:border-blue-300',
        href: '/doctors',
        description: 'Create new doctor profile',
    },
    {
        title: 'Manage Patients',
        icon: FiFileText,
        color: 'from-green-50 to-green-100 border-green-200 hover:border-green-300',
        href: '/patients',
        description: 'View and manage patients',
    },
    {
        title: 'Edit Doctors',
        icon: FiEdit,
        color: 'from-purple-50 to-purple-100 border-purple-200 hover:border-purple-300',
        href: '/doctors',
        description: 'Update doctor information',
    },
    {
        title: 'Delete Records',
        icon: FiTrash2,
        color: 'from-red-50 to-red-100 border-red-200 hover:border-red-300',
        href: '/doctors',
        description: 'Remove unwanted records',
    },
]

const USER_ACTIONS = [
    {
        title: 'View Doctors',
        icon: FiUserPlus,
        color: 'from-blue-50 to-blue-100 border-blue-200 hover:border-blue-300',
        href: '/doctors',
        description: 'Browse doctor directory',
    },
    {
        title: 'View Patients',
        icon: FiUsers,
        color: 'from-green-50 to-green-100 border-green-200 hover:border-green-300',
        href: '/patients',
        description: 'Browse patient directory',
    },
    {
        title: 'Read Only',
        icon: FiEye,
        color: 'from-gray-50 to-gray-100 border-gray-200 hover:border-gray-300',
        href: '#',
        description: 'View-only access mode',
    },
]

const ADMIN_TOOLS = [
    {
        title: 'Admin Privileges',
        icon: FiShield,
        color: 'from-purple-50 to-purple-100 border-purple-200',
        iconColor: 'text-purple-700 bg-purple-200',
        items: [
            'Create, Edit, Delete Doctors',
            'Create, Edit, Delete Patients',
            'Manage Doctor-Patient Relationships',
            'Full System Access',
        ],
    },
    {
        title: 'Analytics Access',
        icon: FiBarChart2,
        color: 'from-green-50 to-green-100 border-green-200',
        iconColor: 'text-green-700 bg-green-200',
        items: [
            'View All Statistics',
            'Generate Reports',
            'Track Performance',
            'Monitor Growth',
        ],
    },
    {
        title: 'System Control',
        icon: FiTrendingUp,
        color: 'from-orange-50 to-orange-100 border-orange-200',
        iconColor: 'text-orange-700 bg-orange-200',
        items: [
            'Manage Users',
            'System Configuration',
            'Data Management',
            'Full Control',
        ],
    },
]

// ============================================
// LOADING SKELETON
// ============================================
const LoadingSkeleton = () => (
    <div className="space-y-6 sm:space-y-8 animate-pulse">
        <div className="mb-6 sm:mb-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="w-full sm:w-auto">
                    <div className="h-8 sm:h-10 w-32 sm:w-48 bg-slate-200 rounded-lg"></div>
                    <div className="h-4 sm:h-5 w-48 sm:w-72 bg-slate-200 rounded-lg mt-2"></div>
                </div>
                <div className="h-10 sm:h-12 w-28 sm:w-40 bg-slate-200 rounded-xl"></div>
            </div>
        </div>
        <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-white rounded-xl p-4 sm:p-6 border border-slate-100">
                    <div className="flex items-start justify-between">
                        <div className="flex-1 min-w-0">
                            <div className="h-3 sm:h-4 w-16 sm:w-24 bg-slate-200 rounded"></div>
                            <div className="h-6 sm:h-8 w-12 sm:w-16 bg-slate-200 rounded mt-1 sm:mt-2"></div>
                            <div className="h-2 sm:h-3 w-14 sm:w-20 bg-slate-200 rounded mt-1 sm:mt-2"></div>
                        </div>
                        <div className="h-10 w-10 sm:h-12 sm:w-12 bg-slate-200 rounded-lg flex-shrink-0"></div>
                    </div>
                </div>
            ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            {[...Array(2)].map((_, i) => (
                <div key={i} className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-100">
                    <div className="h-5 sm:h-6 w-28 sm:w-40 bg-slate-200 rounded mb-3 sm:mb-4"></div>
                    <div className="h-48 sm:h-64 bg-slate-100 rounded-lg"></div>
                </div>
            ))}
        </div>
    </div>
)

// ============================================
// MAIN COMPONENT
// ============================================
const DashboardPage = () => {
    const { user, loading } = useAuth()
    const router = useRouter()
    const [stats, setStats] = useState<DashboardStats | null>(null)
    const [loadingStats, setLoadingStats] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false)

    useEffect(() => {
        if (!loading && !user) {
            router.push('/login')
        }
    }, [user, loading, router])

    useEffect(() => {
        const fetchStats = async () => {
            try {
                setError(null)
                const response = await fetch(`${API_URL}/dashboard`, {
                    headers: {
                        'Authorization': `Bearer ${localStorage.getItem('token')}`,
                    },
                })
                const data = await response.json()
                if (data.success) {
                    setStats(data.data)
                } else {
                    setError(data.message || 'Failed to fetch dashboard stats')
                    toast.error(data.message || 'Failed to fetch dashboard stats')
                }
            } catch (err) {
                setError('Failed to fetch dashboard statistics')
                toast.error('Failed to fetch dashboard statistics')
            } finally {
                setLoadingStats(false)
            }
        }
        if (user) fetchStats()
    }, [user])

    const monthlyGrowth = useMemo(() =>
        stats?.monthlyStats?.[stats.monthlyStats.length - 1]?.count || 0, [stats]
    )

    const avgPatientsPerDoctor = useMemo(() =>
        stats?.totalPatients && stats?.totalDoctors
            ? Math.round(stats.totalPatients / stats.totalDoctors)
            : 0, [stats]
    )

    const statCards = useMemo(() => [
        { ...STAT_CARDS.doctors, value: stats?.totalDoctors || 0, trend: '+12%' },
        { ...STAT_CARDS.patients, value: stats?.totalPatients || 0, trend: '+8%' },
        { ...STAT_CARDS.specializations, value: stats?.specializationStats?.length || 0 },
        { ...STAT_CARDS.growth, value: monthlyGrowth, trend: '+5%' },
    ], [stats, monthlyGrowth])

    const adminStatCards = useMemo(() => [
        { ...ADMIN_STATS.admins, value: 1 },
        { ...ADMIN_STATS.users, value: 1 },
        { ...ADMIN_STATS.avgPatients, value: avgPatientsPerDoctor },
        { ...ADMIN_STATS.health },
    ], [avgPatientsPerDoctor])

    const handleRetry = useCallback(() => {
        setLoadingStats(true)
        setError(null)
        window.location.reload()
    }, [])

    const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen)
    const closeMobileMenu = () => setIsMobileMenuOpen(false)
    const toggleSidebarCollapse = () => setIsSidebarCollapsed(!isSidebarCollapsed)

    if (!loading && !user) return null

    const isAdmin = user?.role === 'admin'
    const isLoading = loading || loadingStats

    return (
        <div className="flex h-screen bg-gradient-to-br from-slate-50 to-slate-100/70 overflow-hidden">
           
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
               
                <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
                    {error && (
                        <div className="mb-6 bg-red-50 border-2 border-red-200 rounded-2xl p-4 sm:p-6 animate-in fade-in slide-in-from-top-2 duration-300">
                            <div className="flex items-start gap-3 sm:gap-4">
                                <div className="p-2 bg-red-100 rounded-xl text-red-600 flex-shrink-0">
                                    <FiHeart className="w-5 h-5 sm:w-6 sm:h-6" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h4 className="font-semibold text-red-800 text-sm sm:text-base">Something went wrong</h4>
                                    <p className="text-sm text-red-600 mt-1 break-words">{error}</p>
                                    <button
                                        onClick={handleRetry}
                                        className="mt-3 inline-flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm"
                                    >
                                        <FiRefreshCw className="w-4 h-4" />
                                        Retry
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {isLoading ? (
                        <LoadingSkeleton />
                    ) : (
                        <>
                            {/* Header */}
                            <header className="mb-6 sm:mb-8">
                                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
                                    <div className="w-full sm:w-auto">
                                        <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
                                            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
                                                Dashboard
                                            </h1>
                                            <span className="bg-primary-100 text-primary-700 text-[10px] sm:text-xs font-medium px-2 sm:px-3 py-0.5 sm:py-1 rounded-full border border-primary-200">
                                                v2.0
                                            </span>
                                        </div>
                                        <p className="text-slate-500 mt-1 flex items-center gap-2 text-xs sm:text-sm flex-wrap">
                                            <FiClock className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                                            <span>Welcome back, <span className="font-semibold text-slate-700">{user?.username}</span></span>
                                            <span className="hidden xs:inline">· Here's your practice overview</span>
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
                                        <div className={`px-3 sm:px-5 py-1.5 sm:py-2.5 rounded-xl text-xs sm:text-sm font-medium shadow-sm transition-all duration-300 hover:shadow-md ${isAdmin ? 'bg-gradient-to-r from-purple-600 to-purple-700 text-white' : 'bg-gradient-to-r from-slate-600 to-slate-700 text-white'}`}>
                                            {isAdmin ? '👑 Administrator' : '👤 Standard User'}
                                        </div>
                                    </div>
                                </div>
                            </header>

                            {/* Stats Cards */}
                            <section className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 mb-6 sm:mb-8">
                                {statCards.map((stat, index) => (
                                    <StatsCard 
                                        key={index} 
                                        {...stat} 
                                        className="hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 bg-white border border-slate-100"
                                    />
                                ))}
                            </section>

                            {/* Admin Stats */}
                            {isAdmin && (
                                <>
                                    <div className="mb-3 sm:mb-4 flex items-center gap-2 sm:gap-3">
                                        <div className="h-1 w-8 sm:w-12 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full"></div>
                                        <h2 className="text-base sm:text-lg font-semibold text-slate-700 flex items-center gap-1 sm:gap-2">
                                            <FiShield className="text-purple-600 text-sm sm:text-base" />
                                            Admin Analytics
                                        </h2>
                                        <span className="text-[10px] sm:text-xs bg-purple-100 text-purple-700 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full font-medium border border-purple-200">
                                            🔒 Exclusive
                                        </span>
                                    </div>
                                    <section className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 mb-6 sm:mb-8">
                                        {adminStatCards.map((stat, index) => (
                                            <StatsCard 
                                                key={`admin-${index}`} 
                                                {...stat} 
                                                className="border-2 border-purple-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 bg-white"
                                            />
                                        ))}
                                    </section>
                                </>
                            )}

                            {/* Charts */}
                            <section className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
                                {/* Monthly Growth Chart */}
                                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 sm:p-6 hover:shadow-md transition-all duration-300">
                                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-4 mb-3 sm:mb-4">
                                        <div>
                                            <h3 className="text-base sm:text-lg font-semibold text-slate-700 flex items-center gap-2">
                                                📈 Monthly Patient Growth
                                            </h3>
                                            <p className="text-[10px] sm:text-xs text-slate-400 mt-0.5">
                                                Last {stats?.monthlyStats?.length || 6} months overview
                                            </p>
                                        </div>
                                        {isAdmin && (
                                            <span className="text-[10px] sm:text-xs bg-purple-100 text-purple-700 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full font-medium">
                                                Admin View
                                            </span>
                                        )}
                                    </div>
                                    <div className="h-48 sm:h-56 lg:h-64">
                                        <Charts data={stats?.monthlyStats || []} type="line" />
                                    </div>
                                    <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
                                        <span>📊 Total: {stats?.totalPatients || 0} patients</span>
                                        <span className="text-emerald-500 font-medium">
                                            ↑ {monthlyGrowth} new this month
                                        </span>
                                    </div>
                                </div>

                                {/* Specializations Chart */}
                                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 sm:p-6 hover:shadow-md transition-all duration-300">
                                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-4 mb-3 sm:mb-4">
                                        <div>
                                            <h3 className="text-base sm:text-lg font-semibold text-slate-700 flex items-center gap-2">
                                                🏥 Doctor Specializations
                                            </h3>
                                            <p className="text-[10px] sm:text-xs text-slate-400 mt-0.5">
                                                Distribution across {stats?.specializationStats?.length || 0} specialties
                                            </p>
                                        </div>
                                        {isAdmin && (
                                            <span className="text-[10px] sm:text-xs bg-purple-100 text-purple-700 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full font-medium">
                                                Admin View
                                            </span>
                                        )}
                                    </div>

                                    {/* Specialization Badges */}
                                    {stats?.specializationStats && stats.specializationStats.length > 0 && (
                                        <div className="flex flex-wrap gap-2 mb-3">
                                            {stats.specializationStats.slice(0, 5).map((spec, index) => {
                                                const colors = [
                                                    'bg-blue-100 text-blue-700 border-blue-200',
                                                    'bg-emerald-100 text-emerald-700 border-emerald-200',
                                                    'bg-purple-100 text-purple-700 border-purple-200',
                                                    'bg-amber-100 text-amber-700 border-amber-200',
                                                    'bg-rose-100 text-rose-700 border-rose-200'
                                                ]
                                                const dots = ['#3B82F6', '#10B981', '#8B5CF6', '#F59E0B', '#EF4444']
                                                return (
                                                    <span 
                                                        key={index} 
                                                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-medium border ${colors[index % colors.length]}`}
                                                    >
                                                        <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: dots[index % dots.length] }} />
                                                        {spec._id}: {spec.count}
                                                    </span>
                                                )
                                            })}
                                            {stats.specializationStats.length > 5 && (
                                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-medium bg-slate-100 text-slate-600 border border-slate-200">
                                                    +{stats.specializationStats.length - 5}
                                                </span>
                                            )}
                                        </div>
                                    )}

                                    <div className="h-48 sm:h-56 lg:h-64">
                                        <Charts data={stats?.specializationStats || []} type="bar" />
                                    </div>
                                    <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
                                        <span>🏷️ {stats?.specializationStats?.length || 0} specializations</span>
                                        <span>👨‍⚕️ {stats?.totalDoctors || 0} doctors</span>
                                    </div>
                                </div>
                            </section>

                            {/* Recent Activity */}
                            <section className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 sm:p-6 mb-6 sm:mb-8 hover:shadow-md transition-all duration-300">
                                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-4 mb-3 sm:mb-4">
                                    <div>
                                        <h3 className="text-base sm:text-lg font-semibold text-slate-700 flex items-center gap-2">
                                            🕐 Recent Activity
                                        </h3>
                                        <p className="text-[10px] sm:text-xs text-slate-400 mt-0.5">Latest updates from your practice</p>
                                    </div>
                                    {isAdmin && (
                                        <span className="text-[10px] sm:text-xs bg-purple-100 text-purple-700 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full font-medium">
                                            Admin View
                                        </span>
                                    )}
                                </div>
                                <RecentActivity stats={stats} />
                            </section>

                            {/* Quick Actions */}
                            <div className="mb-3 sm:mb-4 flex items-center gap-2 sm:gap-3">
                                <div className="h-1 w-8 sm:w-12 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full"></div>
                                <h2 className="text-base sm:text-lg font-semibold text-slate-700 flex items-center gap-1 sm:gap-2">
                                    {isAdmin ? '⚡ Quick Actions' : '📌 Quick Links'}
                                </h2>
                            </div>

                            <section className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
                                {(isAdmin ? ADMIN_ACTIONS : USER_ACTIONS).map((action, index) => (
                                    <a 
                                        key={index} 
                                        href={action.href} 
                                        className={`p-4 sm:p-5 rounded-2xl border-2 bg-gradient-to-br ${action.color} hover:shadow-lg transition-all duration-300 hover:scale-[1.02] group relative overflow-hidden`}
                                    >
                                        <div className="absolute top-0 right-0 w-20 sm:w-24 h-20 sm:h-24 bg-white/20 rounded-full -mr-10 sm:-mr-12 -mt-10 sm:-mt-12"></div>
                                        <div className="relative flex items-start gap-3 sm:gap-4">
                                            <div className="p-2 sm:p-3 rounded-xl bg-white/60 backdrop-blur-sm group-hover:scale-110 transition-transform duration-300 shadow-sm">
                                                <action.icon className="w-4 h-4 sm:w-5 sm:h-5" />
                                            </div>
                                            <div className="min-w-0">
                                                <h4 className="font-semibold text-xs sm:text-sm">{action.title}</h4>
                                                <p className="text-[10px] sm:text-xs opacity-70 mt-0.5 sm:mt-1">{action.description}</p>
                                            </div>
                                        </div>
                                        <FiChevronRight className="absolute bottom-3 sm:bottom-4 right-3 sm:right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-1 text-xs sm:text-sm" />
                                    </a>
                                ))}
                            </section>

                            {/* User View-Only Message */}
                            {!isAdmin && (
                                <div className="bg-gradient-to-r from-blue-50 to-indigo-50/70 border-2 border-blue-200 rounded-2xl p-4 sm:p-6 mb-6 sm:mb-8 hover:shadow-lg transition-all duration-300">
                                    <div className="flex items-start gap-3 sm:gap-5">
                                        <div className="p-2 sm:p-3 bg-blue-100 rounded-xl text-blue-600 flex-shrink-0">
                                            <FiLock className="w-5 h-5 sm:w-6 sm:h-6" />
                                        </div>
                                        <div className="min-w-0">
                                            <h4 className="font-semibold text-blue-800 text-base sm:text-lg flex items-center gap-2 flex-wrap">
                                                👀 View-Only Access
                                                <span className="text-[10px] sm:text-xs bg-blue-200 text-blue-700 px-2 py-0.5 rounded-full">Read Only</span>
                                            </h4>
                                            <p className="text-sm text-blue-700 mt-1 max-w-2xl">
                                                You are viewing the dashboard in read-only mode.
                                            </p>
                                            <p className="text-sm text-blue-600 mt-2 font-medium flex items-center gap-1">
                                                💡 Contact an administrator for full access
                                            </p>
                                            <div className="mt-3 flex flex-wrap gap-2">
                                                {['🔍 View Doctors', '📋 View Patients', '📊 View Stats'].map((tag) => (
                                                    <span key={tag} className="text-[10px] sm:text-xs bg-white/70 text-blue-700 px-2 sm:px-3 py-1 sm:py-1.5 rounded-full shadow-sm">
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Admin Tools */}
                            {isAdmin && (
                                <section className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
                                    {ADMIN_TOOLS.map((tool, index) => (
                                        <div 
                                            key={index} 
                                            className={`bg-gradient-to-br ${tool.color} border-2 rounded-2xl p-4 sm:p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1`}
                                        >
                                            <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                                                <div className={`p-1.5 sm:p-2 rounded-xl ${tool.iconColor}`}>
                                                    <tool.icon className="w-4 h-4 sm:w-5 sm:h-5" />
                                                </div>
                                                <h4 className="font-semibold text-slate-800 text-sm sm:text-base">{tool.title}</h4>
                                            </div>
                                            <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-slate-600">
                                                {tool.items.map((item, i) => (
                                                    <li key={i} className="flex items-center gap-1.5 sm:gap-2">
                                                        <span className="text-green-500 text-xs sm:text-sm">✅</span>
                                                        {item}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    ))}
                                </section>
                            )}

                            {/* Footer */}
                            <footer className="mt-6 sm:mt-10 text-center text-[10px] sm:text-xs text-slate-400 border-t border-slate-200 pt-4 sm:pt-6">
                                <p className="flex items-center justify-center gap-1.5 sm:gap-2 flex-wrap">
                                    <span>Doctor Tracker v2.0</span>
                                    <span className="w-0.5 h-0.5 sm:w-1 sm:h-1 bg-slate-300 rounded-full"></span>
                                    <span className="capitalize">{user?.role} Dashboard</span>
                                    <span className="w-0.5 h-0.5 sm:w-1 sm:h-1 bg-slate-300 rounded-full"></span>
                                    <span>Logged in as <span className="font-medium text-slate-600">{user?.username}</span></span>
                                </p>
                            </footer>
                        </>
                    )}
                </main>
            </div>
        </div>
    )
}

export default DashboardPage