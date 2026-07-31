'use client'

import React, { useState } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { FiMenu, FiBell, FiUser, FiLogOut, FiX, FiMaximize2, FiMinimize2 } from 'react-icons/fi'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'

interface NavbarProps {
  onMenuClick?: () => void
  onToggleCollapse?: () => void
  isCollapsed?: boolean
}

const Navbar = ({ onMenuClick, onToggleCollapse, isCollapsed = false }: NavbarProps) => {
  const { user, logout } = useAuth()
  const router = useRouter()
  const [showNotifications, setShowNotifications] = useState(false)
  const [showUserMenu, setShowUserMenu] = useState(false)

  const handleLogout = async () => {
    await logout()
    toast.success('Logged out successfully')
    router.push('/login')
  }

  const toggleNotifications = () => {
    setShowNotifications(!showNotifications)
    if (showUserMenu) setShowUserMenu(false)
  }

  const toggleUserMenu = () => {
    setShowUserMenu(!showUserMenu)
    if (showNotifications) setShowNotifications(false)
  }

  // ✅ Handle collapse toggle
  const handleToggleCollapse = () => {
    if (onToggleCollapse) {
      onToggleCollapse()
    }
  }

  return (
    <header className="bg-white border-b border-slate-200 px-3 sm:px-4 py-2.5 sm:py-3 lg:px-6 sticky top-0 z-30">
      <div className="flex items-center justify-between">
        {/* Left - Menu Toggle & Collapse */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 hover:bg-slate-100 rounded-xl transition-all duration-200 active:scale-95"
            aria-label="Toggle menu"
          >
            <FiMenu className="w-5 h-5 text-slate-600" />
          </button>
          
          {/* ✅ Collapse Toggle (Desktop) - Fixed */}
          <button
            onClick={handleToggleCollapse}
            className="hidden lg:flex p-2 hover:bg-slate-100 rounded-xl transition-all duration-200 active:scale-95"
            aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {isCollapsed ? (
              <FiMaximize2 className="w-4 h-4 text-slate-500" />
            ) : (
              <FiMinimize2 className="w-4 h-4 text-slate-500" />
            )}
          </button>
          
          <span className="text-sm font-medium text-slate-600 lg:hidden">
            Doctor Tracker
          </span>
        </div>

        {/* Center - Title (Desktop) */}
        <div className="hidden lg:block">
          <h1 className="text-lg font-semibold text-slate-800">Dashboard</h1>
        </div>

        {/* Right - Actions */}
        <div className="flex items-center gap-1 sm:gap-2">
          {/* Notification Button */}
          <div className="relative">
            <button
              onClick={toggleNotifications}
              className="p-2 hover:bg-slate-100 rounded-xl transition-all duration-200 active:scale-95 relative"
              aria-label="Notifications"
            >
              <FiBell className="w-5 h-5 text-slate-500" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
            </button>

            {/* Notification Dropdown */}
            {showNotifications && (
              <div className="absolute right-0 mt-2 w-72 sm:w-80 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="px-4 py-2 border-b border-slate-100">
                  <h3 className="font-semibold text-slate-800">Notifications</h3>
                </div>
                <div className="max-h-64 overflow-y-auto">
                  <div className="px-4 py-3 hover:bg-slate-50 transition-colors cursor-pointer">
                    <p className="text-sm text-slate-600">🔔 No new notifications</p>
                  </div>
                </div>
                <div className="px-4 py-2 border-t border-slate-100">
                  <button className="text-xs text-primary-600 hover:text-primary-700 font-medium">
                    View all
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* User Menu */}
          <div className="relative">
            <button
              onClick={toggleUserMenu}
              className="flex items-center gap-2 pl-2 border-l border-slate-200 hover:bg-slate-50 rounded-xl px-2 py-1.5 transition-all duration-200 active:scale-95"
            >
              <div className="hidden sm:flex flex-col items-end">
                <p className="text-xs font-medium text-slate-700">{user?.username}</p>
                <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded-full ${
                  user?.role === 'admin' 
                    ? 'bg-purple-100 text-purple-700' 
                    : 'bg-blue-100 text-blue-700'
                }`}>
                  {user?.role === 'admin' ? 'Admin' : 'User'}
                </span>
              </div>
              <div className="w-8 h-8 bg-gradient-to-r from-slate-200 to-slate-300 rounded-full flex items-center justify-center text-slate-600 font-semibold text-sm">
                {user?.username?.charAt(0).toUpperCase() || 'U'}
              </div>
            </button>

            {/* User Dropdown Menu */}
            {showUserMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="px-4 py-2 border-b border-slate-100">
                  <p className="text-sm font-semibold text-slate-800">{user?.username}</p>
                  <p className="text-xs text-slate-500">{user?.email}</p>
                </div>
                <div className="py-1">
                  <button className="w-full text-left px-4 py-2 text-sm text-slate-600 hover:bg-slate-50 transition-colors flex items-center gap-2">
                    <FiUser className="w-4 h-4" />
                    Profile
                  </button>
                  <button className="w-full text-left px-4 py-2 text-sm text-slate-600 hover:bg-slate-50 transition-colors flex items-center gap-2">
                    <FiUser className="w-4 h-4" />
                    Settings
                  </button>
                </div>
                <div className="border-t border-slate-100 py-1">
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors flex items-center gap-2"
                  >
                    <FiLogOut className="w-4 h-4" />
                    Logout
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Logout Button (Mobile only) */}
          <button
            onClick={handleLogout}
            className="lg:hidden p-2 hover:bg-red-50 text-red-500 rounded-xl transition-all duration-200 active:scale-95"
            aria-label="Logout"
          >
            <FiLogOut className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  )
}

export default Navbar