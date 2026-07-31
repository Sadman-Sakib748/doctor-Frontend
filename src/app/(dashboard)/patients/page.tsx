'use client'

import React, { useState, useEffect } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { useRouter } from 'next/navigation'
import PatientList from '@/components/patients/PatientList'
import PatientForm from '@/components/patients/PatientForm'
import SearchBar from '@/components/common/SearchBar'
import Pagination from '@/components/common/Pagination'
import { patientService } from '@/services/patient.service'
import { Patient } from '@/types'
import { FiSearch, FiFilter, FiX, FiClock, FiUsers } from 'react-icons/fi'
import toast from 'react-hot-toast'
import DashboardLayout from '../dashboard/layout'

// ============================================
// PATIENTS CONTENT
// ============================================
const PatientsContent = () => {
  const { user, loading } = useAuth()
  const router = useRouter()
  const [patients, setPatients] = useState<Patient[]>([])
  const [loadingPatients, setLoadingPatients] = useState(true)
  const [search, setSearch] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [editingPatient, setEditingPatient] = useState<Patient | null>(null)
  const [showForm, setShowForm] = useState(false)

  const [filters, setFilters] = useState({
    condition: '',
    gender: '',
    startDate: '',
    endDate: ''
  })

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login')
    }
  }, [user, loading, router])

  useEffect(() => {
    if (user) {
      fetchPatients()
    }
  }, [user, search, currentPage, filters])

  const fetchPatients = async () => {
    setLoadingPatients(true)
    try {
      const response = await patientService.getPatients({
        page: currentPage,
        limit: 10,
        search: search || undefined,
        condition: filters.condition || undefined,
        gender: filters.gender || undefined,
        startDate: filters.startDate || undefined,
        endDate: filters.endDate || undefined,
      })

      if (response && response.success) {
        const patientsData = response.data || []
        setPatients(patientsData)
        setTotalPages(response.pagination?.totalPages || 1)
      } else {
        setPatients([])
        setTotalPages(1)
      }
    } catch (error) {
      console.error('Error fetching patients:', error)
      toast.error('Failed to fetch patients')
      setPatients([])
      setTotalPages(1)
    } finally {
      setLoadingPatients(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this patient?')) return
    try {
      await patientService.deletePatient(id)
      toast.success('Patient deleted successfully')
      fetchPatients()
    } catch (error) {
      toast.error('Failed to delete patient')
    }
  }

  const handleEdit = (patient: Patient) => {
    setEditingPatient(patient)
    setShowForm(true)
  }

  const handleFormSubmit = async () => {
    setShowForm(false)
    setEditingPatient(null)
    fetchPatients()
  }

  const handleFilterChange = (key: string, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }))
    setCurrentPage(1)
  }

  const clearFilters = () => {
    setFilters({
      condition: '',
      gender: '',
      startDate: '',
      endDate: ''
    })
    setCurrentPage(1)
  }

  const hasFilters = Object.values(filters).some(value => value !== '')

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="text-center">
          <div className="relative">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-primary-200 border-t-primary-600"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <FiUsers className="w-6 h-6 text-primary-500 animate-pulse" />
            </div>
          </div>
          <p className="mt-4 text-slate-600 font-medium">Loading patients...</p>
        </div>
      </div>
    )
  }

  if (!user) return null

  const isAdmin = user?.role === 'admin'

  return (
    <>
      {/* ==========================================
      HEADER
      ========================================== */}
      <div className="mb-6">
        <h1 className="text-2xl lg:text-3xl font-bold text-slate-800">Patients</h1>
        <p className="text-slate-500 mt-1 flex items-center gap-2 text-sm">
          <FiClock className="w-4 h-4" />
          Manage all patients in the system
        </p>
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
              placeholder="Search patients by name, email, or condition..."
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <select
              value={filters.condition}
              onChange={(e) => handleFilterChange('condition', e.target.value)}
              className="px-3 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-slate-50 text-slate-700 text-sm transition-all duration-200"
            >
              <option value="">All Conditions</option>
              <option value="Hypertension">Hypertension</option>
              <option value="Coronary Artery Disease">Coronary Artery Disease</option>
              <option value="Congestive Heart Failure">Congestive Heart Failure</option>
              <option value="Arrhythmia">Arrhythmia</option>
              <option value="Epilepsy">Epilepsy</option>
              <option value="Parkinson's Disease">Parkinson's Disease</option>
              <option value="Multiple Sclerosis">Multiple Sclerosis</option>
              <option value="Migraine">Migraine</option>
              <option value="Alzheimer's Disease">Alzheimer's Disease</option>
              <option value="Childhood Asthma">Childhood Asthma</option>
              <option value="ADHD">ADHD</option>
              <option value="Juvenile Diabetes">Juvenile Diabetes</option>
              <option value="Ear Infection">Ear Infection</option>
              <option value="Allergies">Allergies</option>
              <option value="Hip Replacement">Hip Replacement</option>
              <option value="ACL Tear">ACL Tear</option>
              <option value="Arthritis">Arthritis</option>
              <option value="Fractured Arm">Fractured Arm</option>
              <option value="Osteoporosis">Osteoporosis</option>
              <option value="Eczema">Eczema</option>
              <option value="Psoriasis">Psoriasis</option>
              <option value="Acne Vulgaris">Acne Vulgaris</option>
              <option value="Skin Cancer">Skin Cancer</option>
              <option value="Melanoma">Melanoma</option>
              <option value="Cataracts">Cataracts</option>
              <option value="Glaucoma">Glaucoma</option>
              <option value="Diabetic Retinopathy">Diabetic Retinopathy</option>
              <option value="Myopia">Myopia</option>
              <option value="Astigmatism">Astigmatism</option>
              <option value="Pregnancy">Pregnancy</option>
              <option value="PCOS">PCOS</option>
              <option value="Endometriosis">Endometriosis</option>
              <option value="Menopause">Menopause</option>
              <option value="Fibroids">Fibroids</option>
              <option value="Depression">Depression</option>
              <option value="Anxiety">Anxiety</option>
              <option value="Bipolar Disorder">Bipolar Disorder</option>
              <option value="Schizophrenia">Schizophrenia</option>
              <option value="Dementia">Dementia</option>
            </select>

            <select
              value={filters.gender}
              onChange={(e) => handleFilterChange('gender', e.target.value)}
              className="px-3 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-slate-50 text-slate-700 text-sm transition-all duration-200"
            >
              <option value="">All Genders</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>

            <input
              type="date"
              value={filters.startDate}
              onChange={(e) => handleFilterChange('startDate', e.target.value)}
              className="px-3 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-slate-50 text-slate-700 text-sm transition-all duration-200"
            />

            <input
              type="date"
              value={filters.endDate}
              onChange={(e) => handleFilterChange('endDate', e.target.value)}
              className="px-3 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-slate-50 text-slate-700 text-sm transition-all duration-200"
            />
          </div>

          {hasFilters && (
            <div className="flex items-center gap-3">
              <button
                onClick={clearFilters}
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
      </div>

      {/* ==========================================
      PATIENT LIST
      ========================================== */}
      <PatientList
        patients={patients}
        loading={loadingPatients}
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
      PATIENT FORM MODAL
      ========================================== */}
      {showForm && (
        <PatientForm
          patient={editingPatient}
          onClose={() => {
            setShowForm(false)
            setEditingPatient(null)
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
const PatientsPage = () => {
  return (
    <DashboardLayout>
      <PatientsContent />
    </DashboardLayout>
  )
}

export default PatientsPage