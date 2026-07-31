import React from 'react'
import { Doctor } from '@/types'
import DoctorCard from './DoctorCard'
import LoadingSpinner from '@/components/common/LoadingSpinner'

interface DoctorListProps {
  doctors?: Doctor[]
  loading: boolean
  onEdit: (doctor: Doctor) => void
  onDelete: (id: string) => void
  isAdmin?: boolean
}

const DoctorList = ({
  doctors = [],
  loading,
  onEdit,
  onDelete,
  isAdmin = false
}: DoctorListProps) => {
  if (loading) {
    return <LoadingSpinner />
  }

  if (!Array.isArray(doctors) || doctors.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="flex justify-center mb-4">
          <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center">
            <svg className="w-10 h-10 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
          </div>
        </div>
        <p className="text-slate-500 text-lg font-medium">No doctors found</p>
        <p className="text-slate-400 text-sm mt-1">Try adjusting your search or filters</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {doctors.map((doctor) => (
        <DoctorCard
          key={doctor._id}
          doctor={doctor}
          onEdit={onEdit}
          onDelete={onDelete}
          isAdmin={isAdmin}
        />
      ))}
    </div>
  )
}

export default DoctorList