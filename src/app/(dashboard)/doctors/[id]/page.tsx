'use client'

import React, { useState, useEffect, useCallback, useMemo } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'
import Sidebar from '@/components/layout/Sidebar'
import Navbar from '@/components/layout/Navbar'
import PatientList from '@/components/patients/PatientList'
import PatientForm from '@/components/patients/PatientForm'
import { doctorService } from '@/services/doctor.service'
import { Doctor, Patient } from '@/types'
import {
  FiArrowLeft,
  FiUserPlus,
  FiMail,
  FiPhone,
  FiMapPin,
  FiUsers,
  FiEdit2,
  FiTrash2,
  FiCalendar,
  FiClock,
  FiAward,
  FiHeart,
  FiSearch,
  FiChevronLeft,
  FiChevronRight,
  FiPlus,
  FiRefreshCw
} from 'react-icons/fi'
import toast from 'react-hot-toast'
import Link from 'next/link'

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
      <p className="mt-4 text-slate-600 font-medium">Loading doctor details...</p>
    </div>
  </div>
)

// ============================================
// MAIN COMPONENT
// ============================================
const DoctorDetailPage = () => {
  const { id } = useParams()
  const { user, loading } = useAuth()
  const router = useRouter()

  const [doctor, setDoctor] = useState<Doctor | null>(null)
  const [patients, setPatients] = useState<Patient[]>([])
  const [loadingData, setLoadingData] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [showPatientForm, setShowPatientForm] = useState(false)
  const [editingPatient, setEditingPatient] = useState<Patient | null>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [search, setSearch] = useState('')

  // Redirect if not authenticated
  useEffect(() => {
    if (!loading && !user) {
      router.push('/login')
    }
  }, [user, loading, router])

  // Fetch data
  useEffect(() => {
    if (user && id) {
      fetchDoctorDetails()
      fetchPatients()
    }
  }, [user, id, currentPage, search])

  const fetchDoctorDetails = async () => {
    try {
      setError(null)
      console.log('🔍 Fetching doctor with ID:', id)
      
      const response = await doctorService.getDoctor(id as string)
      console.log('📦 Doctor response:', response)
      
      // ✅ Fix: Check response structure properly
      if (response && response.success && response.data) {
        setDoctor(response.data)
        console.log('✅ Doctor set:', response.data.name)
      } else {
        setError('Doctor not found')
        toast.error('Doctor not found')
      }
    } catch (error: any) {
      console.error('❌ Error fetching doctor:', error)
      setError(error?.response?.data?.message || 'Failed to fetch doctor details')
      toast.error('Failed to fetch doctor details')
    }
  }

  const fetchPatients = async () => {
    try {
      const response = await doctorService.getDoctorPatients(id as string, {
        page: currentPage,
        limit: 10,
        search: search || undefined,
      })

      console.log('📦 Patients response:', response)

      // ✅ Fix: Check response structure properly
      if (response && response.success) {
        const patientsData = response.data?.data || response.data || []
        setPatients(patientsData)
        setTotalPages(response.data?.pagination?.totalPages || 1)
        console.log('✅ Patients set:', patientsData.length)
      } else {
        setPatients([])
        setTotalPages(1)
      }
    } catch (error) {
      console.error('❌ Error fetching patients:', error)
      toast.error('Failed to fetch patients')
      setPatients([])
      setTotalPages(1)
    } finally {
      setLoadingData(false)
    }
  }

  const handleAddPatient = () => {
    setEditingPatient(null)
    setShowPatientForm(true)
  }

  const handleEditPatient = (patient: Patient) => {
    setEditingPatient(patient)
    setShowPatientForm(true)
  }

  const handleDeletePatient = async (patientId: string) => {
    if (!confirm('Are you sure you want to delete this patient?')) return

    try {
      await doctorService.removePatient(id as string, patientId)
      toast.success('Patient removed successfully')
      fetchPatients()
      fetchDoctorDetails()
    } catch (error) {
      toast.error('Failed to remove patient')
    }
  }

  const handlePatientFormSubmit = async () => {
    setShowPatientForm(false)
    setEditingPatient(null)
    fetchPatients()
    fetchDoctorDetails()
  }

  const handleDeleteDoctor = async () => {
    if (!confirm('Are you sure you want to delete this doctor and all associated patients?')) return

    try {
      await doctorService.deleteDoctor(id as string)
      toast.success('Doctor deleted successfully')
      router.push('/doctors')
    } catch (error) {
      toast.error('Failed to delete doctor')
    }
  }

  const handleRetry = () => {
    setLoadingData(true)
    setError(null)
    fetchDoctorDetails()
    fetchPatients()
  }

  // Memoized values
  const isAdmin = user?.role === 'admin'
  const patientCount = patients?.length || 0

  // Show loading
  if (loading || loadingData) {
    return <LoadingScreen />
  }

  // Show error state
  if (error || !doctor) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 mx-auto bg-red-100 rounded-full flex items-center justify-center">
            <FiHeart className="w-10 h-10 text-red-500" />
          </div>
          <h3 className="mt-4 text-xl font-semibold text-slate-800">Doctor Not Found</h3>
          <p className="mt-2 text-slate-500">{error || 'The doctor you are looking for does not exist.'}</p>
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={handleRetry}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary-600 text-white rounded-xl hover:bg-primary-700 transition-all duration-300 text-sm font-medium"
            >
              <FiRefreshCw className="w-4 h-4" />
              Retry
            </button>
            <Link 
              href="/doctors" 
              className="inline-flex items-center gap-2 px-5 py-2.5 border border-slate-200 text-slate-600 rounded-xl hover:bg-slate-50 transition-all duration-300 text-sm font-medium"
            >
              <FiArrowLeft className="w-4 h-4" />
              Back to Doctors
            </Link>
          </div>
        </div>
      </div>
    )
  }

  if (!user) return null

  // ============================================
  // RENDER
  // ============================================
  return (
    <div className="flex h-screen bg-gradient-to-br from-slate-50 to-slate-100/70">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />
        <main className="flex-1 overflow-y-auto p-6 lg:p-8">
          
          {/* ==========================================
          BACK BUTTON
          ========================================== */}
          <button
            onClick={() => router.back()}
            className="group flex items-center gap-2 text-slate-500 hover:text-slate-700 mb-6 transition-all duration-300 hover:gap-3"
          >
            <FiArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">Back to Doctors</span>
          </button>

          {/* ==========================================
          DOCTOR PROFILE CARD
          ========================================== */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 lg:p-8 mb-8 hover:shadow-md transition-all duration-300">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
              <div className="flex-1">
                <div className="flex items-center flex-wrap gap-3">
                  <h1 className="text-2xl lg:text-3xl font-bold text-slate-800">
                    {doctor?.name || 'Unknown Doctor'}
                  </h1>
                  <span className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-blue-50 text-blue-700 rounded-full text-sm font-medium border border-blue-200">
                    <FiAward className="w-3.5 h-3.5" />
                    {doctor?.specialization || 'N/A'}
                  </span>
                </div>
                
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-sm">
                  <div className="flex items-center gap-2.5 text-slate-600 bg-slate-50 rounded-lg px-4 py-2.5">
                    <FiMapPin className="w-4 h-4 text-primary-500 flex-shrink-0" />
                    <span className="truncate">{doctor?.hospital || 'N/A'}</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-slate-600 bg-slate-50 rounded-lg px-4 py-2.5">
                    <FiPhone className="w-4 h-4 text-primary-500 flex-shrink-0" />
                    <span>{doctor?.phone || 'N/A'}</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-slate-600 bg-slate-50 rounded-lg px-4 py-2.5">
                    <FiMail className="w-4 h-4 text-primary-500 flex-shrink-0" />
                    <span className="truncate">{doctor?.email || 'N/A'}</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-slate-600 bg-slate-50 rounded-lg px-4 py-2.5">
                    <FiUsers className="w-4 h-4 text-primary-500 flex-shrink-0" />
                    <span className="font-semibold">{patientCount}</span>
                    <span className="text-slate-400">patients</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-slate-600 bg-slate-50 rounded-lg px-4 py-2.5">
                    <FiCalendar className="w-4 h-4 text-primary-500 flex-shrink-0" />
                    <span>
                      Joined {doctor?.createdAt 
                        ? new Date(doctor.createdAt).toLocaleDateString('en-US', { 
                            month: 'short', 
                            day: 'numeric', 
                            year: 'numeric' 
                          })
                        : 'N/A'
                      }
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5 text-slate-600 bg-slate-50 rounded-lg px-4 py-2.5">
                    <FiClock className="w-4 h-4 text-primary-500 flex-shrink-0" />
                    <span>Active Member</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons - Admin Only */}
              {isAdmin && doctor && (
                <div className="flex flex-wrap gap-3 flex-shrink-0">
                  <Link
                    href={`/doctors/${doctor._id}/edit`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 text-sm font-medium"
                  >
                    <FiEdit2 className="w-4 h-4" />
                    Edit Doctor
                  </Link>
                  <button
                    onClick={handleDeleteDoctor}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 text-sm font-medium"
                  >
                    <FiTrash2 className="w-4 h-4" />
                    Delete Doctor
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* ==========================================
          PATIENTS SECTION
          ========================================== */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 lg:p-8 hover:shadow-md transition-all duration-300">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <div>
                <h2 className="text-xl font-semibold text-slate-800 flex items-center gap-2">
                  <FiUsers className="text-primary-500" />
                  Patients
                  <span className="text-sm font-normal text-slate-400 bg-slate-100 px-2.5 py-0.5 rounded-full">
                    {patientCount}
                  </span>
                </h2>
                <p className="text-sm text-slate-500 mt-0.5">Manage patients under this doctor</p>
              </div>

              {isAdmin && (
                <button
                  onClick={handleAddPatient}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-xl hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 text-sm font-medium"
                >
                  <FiUserPlus className="w-4 h-4" />
                  Add Patient
                </button>
              )}
            </div>

            {/* Search Bar */}
            <div className="relative mb-6">
              <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search patients by name, email, or condition..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value)
                  setCurrentPage(1)
                }}
                className="w-full pl-11 pr-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-slate-50 transition-all duration-200"
              />
            </div>

            {/* Patient List */}
            <PatientList
              patients={patients || []}
              loading={false}
              onEdit={handleEditPatient}
              onDelete={handleDeletePatient}
              showDoctor={false}
              isAdmin={isAdmin}
            />

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-3 mt-6 pt-4 border-t border-slate-100">
                <button
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="inline-flex items-center gap-1.5 px-4 py-2 border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all text-sm font-medium text-slate-600"
                >
                  <FiChevronLeft className="w-4 h-4" />
                  Previous
                </button>
                <span className="text-sm text-slate-600 font-medium">
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="inline-flex items-center gap-1.5 px-4 py-2 border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all text-sm font-medium text-slate-600"
                >
                  Next
                  <FiChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Empty State */}
            {(!patients || patients.length === 0) && !loadingData && (
              <div className="text-center py-16">
                <div className="w-20 h-20 mx-auto bg-slate-100 rounded-full flex items-center justify-center mb-4">
                  <FiUsers className="w-10 h-10 text-slate-300" />
                </div>
                <p className="text-slate-500 text-lg font-medium">No patients found</p>
                <p className="text-slate-400 text-sm mt-1">This doctor doesn't have any patients yet</p>
                {isAdmin && (
                  <button
                    onClick={handleAddPatient}
                    className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 bg-primary-600 text-white rounded-xl hover:bg-primary-700 transition-all duration-300 hover:shadow-lg text-sm font-medium"
                  >
                    <FiPlus className="w-4 h-4" />
                    Add First Patient
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Patient Form Modal */}
          {showPatientForm && (
            <PatientForm
              doctorId={id as string}
              patient={editingPatient}
              onClose={() => {
                setShowPatientForm(false)
                setEditingPatient(null)
              }}
              onSubmit={handlePatientFormSubmit}
            />
          )}
        </main>
      </div>
    </div>
  )
}

export default DoctorDetailPage