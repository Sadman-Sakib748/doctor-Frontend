import React from 'react'
import { Patient } from '@/types'
import PatientCard from './PatientCard'
import LoadingSpinner from '@/components/common/LoadingSpinner'

interface PatientListProps {
  patients?: Patient[]
  loading: boolean
  onEdit: (patient: Patient) => void
  onDelete: (id: string) => void
  showDoctor?: boolean
  isAdmin?: boolean  // ✅ ADD THIS
}

const PatientList = ({
  patients = [],
  loading,
  onEdit,
  onDelete,
  showDoctor = true,
  isAdmin = false  // ✅ Default to false
}: PatientListProps) => {
  if (loading) {
    return <LoadingSpinner />
  }

  if (!Array.isArray(patients) || patients.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="flex justify-center mb-4">
          <svg className="w-16 h-16 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
        </div>
        <p className="text-gray-500 text-lg">No patients found</p>
        <p className="text-gray-400 text-sm mt-1">Try adjusting your search or filters</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {patients.map((patient) => (
        <PatientCard
          key={patient._id}
          patient={patient}
          onEdit={onEdit}
          onDelete={onDelete}
          showDoctor={showDoctor}
          isAdmin={isAdmin}  // ✅ Pass isAdmin to each card
        />
      ))}
    </div>
  )
}

export default PatientList