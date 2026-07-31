'use client'

import React, { useState, useEffect, useCallback, useMemo } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { useRouter } from 'next/navigation'
import DoctorList from '@/components/doctors/DoctorList'
import DoctorForm from '@/components/doctors/DoctorForm'
import SearchBar from '@/components/common/SearchBar'
import Pagination from '@/components/common/Pagination'
import { doctorService } from '@/services/doctor.service'
import { Doctor } from '@/types'
import { 
  FiPlus, 
  FiFilter, 
  FiX, 
  FiHeart, 
  FiClock,
  FiUserPlus,
  FiUsers,
  FiActivity,
  FiCalendar,
  FiSearch
} from 'react-icons/fi'
import toast from 'react-hot-toast'
import DashboardLayout from '../dashboard/layout'

// ============================================
// LOADING COMPONENT
// ============================================
const LoadingScreen = () => (
  <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50">
    <div className="text-center">
      <div className="relative">
        <div className="animate-spin rounded-full h-16 w-16 border-4 border-primary-200 border-t-primary-600"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <FiHeart className="w-6 h-6 text-primary-500 animate-pulse" />
        </div>
      </div>
      <p className="mt-4 text-slate-600 font-medium">Loading doctors...</p>
    </div>
  </div>
)

// ============================================
// FILTERS COMPONENT
// ============================================
const FilterSection = ({ 
  filters, 
  onFilterChange, 
  onClear, 
  hasFilters 
}: any) => {
  const specializations = [
    'Cardiology', 'Neurology', 'Pediatrics', 'Orthopedics',
    'Dermatology', 'Ophthalmology', 'Gynecology', 'Psychiatry'
  ]

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="relative">
          <FiActivity className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
          <select
            value={filters.specialization}
            onChange={(e) => onFilterChange('specialization', e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-slate-50 text-slate-700 text-sm appearance-none transition-all duration-200"
          >
            <option value="">All Specializations</option>
            {specializations.map((spec) => (
              <option key={spec} value={spec}>{spec}</option>
            ))}
          </select>
        </div>

        <div className="relative">
          <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Filter by hospital..."
            value={filters.hospital}
            onChange={(e) => onFilterChange('hospital', e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-slate-50 text-slate-700 text-sm transition-all duration-200"
          />
        </div>

        <div className="relative">
          <FiCalendar className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
          <input
            type="date"
            value={filters.startDate}
            onChange={(e) => onFilterChange('startDate', e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-slate-50 text-slate-700 text-sm transition-all duration-200"
          />
        </div>

        <div className="relative">
          <FiCalendar className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
          <input
            type="date"
            value={filters.endDate}
            onChange={(e) => onFilterChange('endDate', e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-slate-50 text-slate-700 text-sm transition-all duration-200"
          />
        </div>
      </div>

      {hasFilters && (
        <div className="flex items-center gap-3">
          <button
            onClick={onClear}
            className="inline-flex items-center gap-1.5 text-sm text-primary-600 hover:text-primary-700 font-medium transition-colors"
          >
            <FiX className="w-4 h-4" />
            Clear all filters
          </button>
          <span className="text-xs text-slate-400">|</span>
          <span className="text-xs text-slate-500">
            Showing filtered results
          </span>
        </div>
      )}
    </div>
  )
}

// ============================================
// DOCTORS CONTENT
// ============================================
const DoctorsContent = () => {
  const { user, loading } = useAuth()
  const router = useRouter()
  const [doctors, setDoctors] = useState<Doctor[]>([])
  const [loadingDoctors, setLoadingDoctors] = useState(true)
  const [search, setSearch] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [totalDoctors, setTotalDoctors] = useState(0)
  const [showForm, setShowForm] = useState(false)
  const [editingDoctor, setEditingDoctor] = useState<Doctor | null>(null)

  const [filters, setFilters] = useState({
    specialization: '',
    hospital: '',
    startDate: '',
    endDate: ''
  })

  // Redirect if not authenticated
  useEffect(() => {
    if (!loading && !user) {
      router.push('/login')
    }
  }, [user, loading, router])

  // Fetch doctors
  useEffect(() => {
    if (user) {
      fetchDoctors()
    }
  }, [user, search, currentPage, filters])

  const fetchDoctors = async () => {
    setLoadingDoctors(true)
    try {
      const response = await doctorService.getDoctors({
        page: currentPage,
        limit: 10,
        search: search || undefined,
        specialization: filters.specialization || undefined,
        hospital: filters.hospital || undefined,
        startDate: filters.startDate || undefined,
        endDate: filters.endDate || undefined,
      })

      if (response && response.success) {
        const doctorsData = response.data || []
        setDoctors(doctorsData)
        setTotalPages(response.pagination?.totalPages || 1)
        setTotalDoctors(response.pagination?.total || 0)
      } else {
        setDoctors([])
        setTotalPages(1)
        setTotalDoctors(0)
      }
    } catch (error) {
      console.error('Error fetching doctors:', error)
      toast.error('Failed to fetch doctors')
      setDoctors([])
      setTotalPages(1)
      setTotalDoctors(0)
    } finally {
      setLoadingDoctors(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this doctor?')) return
    try {
      await doctorService.deleteDoctor(id)
      toast.success('Doctor deleted successfully')
      fetchDoctors()
    } catch (error) {
      toast.error('Failed to delete doctor')
    }
  }

  const handleEdit = (doctor: Doctor) => {
    setEditingDoctor(doctor)
    setShowForm(true)
  }

  const handleFormSubmit = async () => {
    setShowForm(false)
    setEditingDoctor(null)
    fetchDoctors()
  }

  const handleFilterChange = (key: string, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }))
    setCurrentPage(1)
  }

  const clearFilters = () => {
    setFilters({
      specialization: '',
      hospital: '',
      startDate: '',
      endDate: ''
    })
    setCurrentPage(1)
  }

  const hasFilters = useMemo(() => {
    return Object.values(filters).some(value => value !== '')
  }, [filters])

  const isAdmin = user?.role === 'admin'

  if (loading) {
    return <LoadingScreen />
  }

  if (!user) return null

  return (
    <>
      {/* ==========================================
      HEADER
      ========================================== */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl lg:text-3xl font-bold text-slate-800">
              Doctors
            </h1>
            <span className="bg-primary-100 text-primary-700 text-xs font-medium px-3 py-1 rounded-full border border-primary-200">
              {totalDoctors} Total
            </span>
          </div>
          <p className="text-slate-500 mt-1 flex items-center gap-2 text-sm">
            <FiClock className="w-4 h-4" />
            Manage all doctors in the system
          </p>
        </div>

        {isAdmin && (
          <button
            onClick={() => setShowForm(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-xl hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 text-sm font-medium"
          >
            <FiPlus className="w-4 h-4" />
            Add Doctor
          </button>
        )}
      </div>

      {/* ==========================================
      SEARCH & FILTERS
      ========================================== */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 mb-6">
        <div className="flex flex-col gap-4">
          <div className="relative">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search doctors by name, specialization, or hospital..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value)
                setCurrentPage(1)
              }}
              className="w-full pl-12 pr-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-slate-50 text-slate-700 transition-all duration-200"
            />
          </div>

          <div className="flex items-center gap-2">
            <FiFilter className="w-4 h-4 text-slate-400" />
            <span className="text-sm font-medium text-slate-600">Filters</span>
            {hasFilters && (
              <span className="text-xs bg-primary-100 text-primary-700 px-2 py-0.5 rounded-full">
                Active
              </span>
            )}
          </div>

          <FilterSection
            filters={filters}
            onFilterChange={handleFilterChange}
            onClear={clearFilters}
            hasFilters={hasFilters}
          />
        </div>
      </div>

      {/* ==========================================
      DOCTOR LIST
      ========================================== */}
      <DoctorList
        doctors={doctors}
        loading={loadingDoctors}
        onEdit={handleEdit}
        onDelete={handleDelete}
        isAdmin={isAdmin}
      />

      {/* ==========================================
      PAGINATION
      ========================================== */}
      {totalPages > 1 && (
        <div className="mt-6">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>
      )}

      {/* ==========================================
      DOCTOR FORM MODAL
      ========================================== */}
      {showForm && (
        <DoctorForm
          doctor={editingDoctor}
          onClose={() => {
            setShowForm(false)
            setEditingDoctor(null)
          }}
          onSubmit={handleFormSubmit}
        />
      )}
    </>
  )
}

// ============================================
// MAIN PAGE - WRAPPED WITH DASHBOARD LAYOUT
// ============================================
const DoctorsPage = () => {
  return (
    <DashboardLayout>
      <DoctorsContent />
    </DashboardLayout>
  )
}

export default DoctorsPage