'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { 
  FiHome, 
  FiUsers, 
  FiUserPlus, 
  FiActivity,
  FiMenu,
  FiX,
  FiLogOut,
  FiUser,
  FiShield,
  FiChevronDown,
  FiChevronUp,
  FiSettings,
  FiHelpCircle,
  FiMaximize2,
  FiMinimize2
} from 'react-icons/fi'
import { useAuth } from '@/hooks/useAuth'
import toast from 'react-hot-toast'

interface SidebarProps {
  isMobileOpen?: boolean
  onMobileClose?: () => void
  isCollapsed?: boolean
  onToggleCollapse?: () => void  // ✅ Renamed for clarity
}

const Sidebar = ({ 
  isMobileOpen = false, 
  onMobileClose,
  isCollapsed = false,
  onToggleCollapse  // ✅ Renamed
}: SidebarProps) => {
  const pathname = usePathname()
  const router = useRouter()
  const { user, logout } = useAuth()
  const [isOpen, setIsOpen] = useState(false)
  const [expandedMenus, setExpandedMenus] = useState<string[]>([])
  const [collapsed, setCollapsed] = useState(isCollapsed)

  // Sync with parent state
  useEffect(() => {
    setIsOpen(isMobileOpen)
  }, [isMobileOpen])

  // ✅ Sync collapsed state from parent
  useEffect(() => {
    setCollapsed(isCollapsed)
  }, [isCollapsed])

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024 && isMobileOpen && onMobileClose) {
        onMobileClose()
      }
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [isMobileOpen, onMobileClose])

  const menuItems = [
    { href: '/dashboard', icon: FiHome, label: 'Dashboard' },
    { href: '/doctors', icon: FiUserPlus, label: 'Doctors' },
    { href: '/patients', icon: FiUsers, label: 'Patients' },
  ]

  const toggleMenu = (menu: string) => {
    setExpandedMenus(prev =>
      prev.includes(menu) 
        ? prev.filter(item => item !== menu)
        : [...prev, menu]
    )
  }

  // ✅ Toggle collapse - call parent function
  const handleToggleCollapse = () => {
    if (onToggleCollapse) {
      onToggleCollapse()
    } else {
      // Fallback: toggle locally if parent function not provided
      setCollapsed(!collapsed)
    }
  }

  const handleLinkClick = () => {
    if (isMobileOpen && onMobileClose) {
      onMobileClose()
    }
    setIsOpen(false)
  }

  const handleLogout = async () => {
    await logout()
    toast.success('Logged out successfully')
    router.push('/login')
    if (isMobileOpen && onMobileClose) {
      onMobileClose()
    }
  }

  const isActive = (href: string) => {
    return pathname === href || pathname?.startsWith(href + '/')
  }

  // Sidebar content
  const SidebarContent = () => (
    <>
      {/* Logo */}
      <div className={`flex items-center justify-between p-4 border-b border-slate-200 transition-all duration-300 ${
        collapsed ? 'px-3' : 'px-4'
      }`}>
        <Link 
          href="/dashboard" 
          className={`flex items-center gap-2 group transition-all duration-300 ${
            collapsed ? 'justify-center w-full' : ''
          }`}
          onClick={handleLinkClick}
        >
          <div className={`w-10 h-10 bg-gradient-to-r from-primary-500 to-primary-600 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-md group-hover:shadow-lg transition-all duration-300 group-hover:scale-105 flex-shrink-0 ${
            collapsed ? 'w-12 h-12 text-xl' : ''
          }`}>
            DT
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <h1 className="text-lg font-bold text-slate-800 truncate">Doctor Tracker</h1>
              <p className="text-[10px] text-slate-400 -mt-0.5">Healthcare Management</p>
            </div>
          )}
        </Link>
        
        {/* Mobile Close Button */}
        {isMobileOpen && (
          <button
            onClick={handleLinkClick}
            className="lg:hidden p-2 hover:bg-slate-100 rounded-lg transition-all duration-200 active:scale-95"
            aria-label="Close menu"
          >
            <FiX className="w-5 h-5 text-slate-500" />
          </button>
        )}
      </div>

      {/* User Info */}
      <div className={`p-4 border-b border-slate-200 transition-all duration-300 ${
        collapsed ? 'px-3' : 'px-4'
      }`}>
        <div className={`flex items-center gap-3 ${collapsed ? 'justify-center' : ''}`}>
          <div className="w-10 h-10 bg-gradient-to-r from-slate-200 to-slate-300 rounded-full flex items-center justify-center text-slate-600 font-semibold text-sm flex-shrink-0">
            {user?.username?.charAt(0).toUpperCase() || 'U'}
          </div>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-slate-800 truncate">{user?.username}</p>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${
                  user?.role === 'admin' 
                    ? 'bg-purple-100 text-purple-700' 
                    : 'bg-blue-100 text-blue-700'
                }`}>
                  {user?.role === 'admin' ? '👑 Admin' : '👤 User'}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className={`flex-1 p-3 space-y-1 overflow-y-auto transition-all duration-300 ${
        collapsed ? 'px-2' : 'px-3'
      }`}>
        {menuItems.map((item) => {
          const Icon = item.icon
          const active = isActive(item.href)
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={handleLinkClick}
              className={`
                flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
                ${active 
                  ? 'bg-gradient-to-r from-primary-50 to-primary-100 text-primary-700 shadow-sm' 
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-800'
                }
                group relative cursor-pointer
                ${collapsed ? 'justify-center px-2' : ''}
              `}
              title={collapsed ? item.label : ''}
            >
              <Icon className={`w-5 h-5 transition-colors duration-200 flex-shrink-0 ${
                active ? 'text-primary-600' : 'text-slate-400 group-hover:text-slate-600'
              }`} />
              {!collapsed && (
                <span className="font-medium text-sm">{item.label}</span>
              )}
              {active && !collapsed && (
                <span className="absolute right-3 w-1.5 h-8 bg-primary-500 rounded-full"></span>
              )}
              {active && collapsed && (
                <span className="absolute right-0 w-1.5 h-8 bg-primary-500 rounded-full"></span>
              )}
            </Link>
          )
        })}

        {/* Settings Menu with Toggle */}
        {!collapsed && (
          <>
            <div className="mt-2">
              <button
                onClick={() => toggleMenu('settings')}
                className={`
                  w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200
                  text-slate-600 hover:bg-slate-50 hover:text-slate-800 group
                `}
              >
                <div className="flex items-center gap-3">
                  <FiSettings className="w-5 h-5 text-slate-400 group-hover:text-slate-600 transition-colors" />
                  <span className="font-medium text-sm">Settings</span>
                </div>
                {expandedMenus.includes('settings') ? (
                  <FiChevronUp className="w-4 h-4 text-slate-400" />
                ) : (
                  <FiChevronDown className="w-4 h-4 text-slate-400" />
                )}
              </button>
              
              {expandedMenus.includes('settings') && (
                <div className="ml-4 pl-4 border-l-2 border-slate-200 space-y-1 mt-1 animate-in slide-in-from-left-2 duration-200">
                  <Link
                    href="/profile"
                    onClick={handleLinkClick}
                    className="flex items-center gap-3 px-4 py-2 rounded-lg text-sm text-slate-600 hover:bg-slate-50 transition-colors"
                  >
                    <FiUser className="w-4 h-4" />
                    Profile
                  </Link>
                  <Link
                    href="/settings"
                    onClick={handleLinkClick}
                    className="flex items-center gap-3 px-4 py-2 rounded-lg text-sm text-slate-600 hover:bg-slate-50 transition-colors"
                  >
                    <FiSettings className="w-4 h-4" />
                    Preferences
                  </Link>
                </div>
              )}
            </div>

            {/* Help Menu with Toggle */}
            <div>
              <button
                onClick={() => toggleMenu('help')}
                className={`
                  w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200
                  text-slate-600 hover:bg-slate-50 hover:text-slate-800 group
                `}
              >
                <div className="flex items-center gap-3">
                  <FiHelpCircle className="w-5 h-5 text-slate-400 group-hover:text-slate-600 transition-colors" />
                  <span className="font-medium text-sm">Help</span>
                </div>
                {expandedMenus.includes('help') ? (
                  <FiChevronUp className="w-4 h-4 text-slate-400" />
                ) : (
                  <FiChevronDown className="w-4 h-4 text-slate-400" />
                )}
              </button>
              
              {expandedMenus.includes('help') && (
                <div className="ml-4 pl-4 border-l-2 border-slate-200 space-y-1 mt-1 animate-in slide-in-from-left-2 duration-200">
                  <Link
                    href="/help"
                    onClick={handleLinkClick}
                    className="flex items-center gap-3 px-4 py-2 rounded-lg text-sm text-slate-600 hover:bg-slate-50 transition-colors"
                  >
                    <FiHelpCircle className="w-4 h-4" />
                    Documentation
                  </Link>
                  <Link
                    href="/support"
                    onClick={handleLinkClick}
                    className="flex items-center gap-3 px-4 py-2 rounded-lg text-sm text-slate-600 hover:bg-slate-50 transition-colors"
                  >
                    <FiUser className="w-4 h-4" />
                    Support
                  </Link>
                </div>
              )}
            </div>
          </>
        )}

        {/* Settings Icon - Collapsed Mode */}
        {collapsed && (
          <div className="mt-2 space-y-1">
            <Link
              href="/profile"
              onClick={handleLinkClick}
              className="flex items-center justify-center px-2 py-3 rounded-xl transition-all duration-200 text-slate-600 hover:bg-slate-50 hover:text-slate-800 group"
              title="Profile"
            >
              <FiUser className="w-5 h-5 text-slate-400 group-hover:text-slate-600 transition-colors" />
            </Link>
            <Link
              href="/settings"
              onClick={handleLinkClick}
              className="flex items-center justify-center px-2 py-3 rounded-xl transition-all duration-200 text-slate-600 hover:bg-slate-50 hover:text-slate-800 group"
              title="Settings"
            >
              <FiSettings className="w-5 h-5 text-slate-400 group-hover:text-slate-600 transition-colors" />
            </Link>
            <Link
              href="/help"
              onClick={handleLinkClick}
              className="flex items-center justify-center px-2 py-3 rounded-xl transition-all duration-200 text-slate-600 hover:bg-slate-50 hover:text-slate-800 group"
              title="Help"
            >
              <FiHelpCircle className="w-5 h-5 text-slate-400 group-hover:text-slate-600 transition-colors" />
            </Link>
          </div>
        )}

        {/* Divider */}
        <div className="my-3 border-t border-slate-200"></div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-red-500 hover:bg-red-50 hover:text-red-600 group active:scale-95 ${
            collapsed ? 'justify-center px-2' : ''
          }`}
          title={collapsed ? 'Logout' : ''}
        >
          <FiLogOut className={`w-5 h-5 text-red-400 group-hover:text-red-500 transition-colors flex-shrink-0 ${
            collapsed ? 'w-6 h-6' : ''
          }`} />
          {!collapsed && (
            <span className="font-medium text-sm">Logout</span>
          )}
        </button>
      </nav>

      {/* ✅ Footer with Toggle Button - Fixed */}
      <div className={`p-4 border-t border-slate-200 transition-all duration-300 ${
        collapsed ? 'px-2' : 'px-4'
      }`}>
        <div className="flex items-center justify-between">
          {!collapsed && (
            <p className="text-[10px] text-slate-400">
              v2.0 • © 2024
            </p>
          )}
          <button
            onClick={handleToggleCollapse}
            className={`p-2 hover:bg-slate-100 rounded-xl transition-all duration-200 active:scale-95 ${
              collapsed ? 'mx-auto' : ''
            }`}
            title={collapsed ? 'Expand' : 'Collapse'}
          >
            {collapsed ? (
              <FiMaximize2 className="w-4 h-4 text-slate-500" />
            ) : (
              <FiMinimize2 className="w-4 h-4 text-slate-500" />
            )}
          </button>
        </div>
      </div>
    </>
  )

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className={`
        hidden lg:flex lg:flex-col bg-white border-r border-slate-200 h-screen sticky top-0 shadow-sm transition-all duration-300
        ${collapsed ? 'lg:w-20' : 'lg:w-64'}
      `}>
        <SidebarContent />
      </aside>

      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden animate-in fade-in duration-200"
          onClick={handleLinkClick}
        />
      )}

      {/* Mobile Sidebar Drawer */}
      <aside className={`
        fixed top-0 left-0 h-full w-72 bg-white z-50 transform transition-transform duration-300 ease-in-out lg:hidden
        ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'}
        shadow-2xl
      `}>
        <SidebarContent />
      </aside>
    </>
  )
}

export default Sidebar