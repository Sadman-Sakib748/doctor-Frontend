import React from 'react'
import { Doctor } from '@/types'
import { FiEdit2, FiTrash2, FiUserPlus, FiUsers, FiMapPin, FiMail, FiPhone } from 'react-icons/fi'
import Link from 'next/link'

interface DoctorCardProps {
  doctor: Doctor
  onEdit: (doctor: Doctor) => void
  onDelete: (id: string) => void
  isAdmin?: boolean
}

const DoctorCard = ({
  doctor,
  onEdit,
  onDelete,
  isAdmin = false
}: DoctorCardProps) => {
  return (
    <div className="group bg-white rounded-2xl shadow-sm border border-slate-100 p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="flex justify-between items-start">
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-semibold text-slate-800 truncate group-hover:text-primary-600 transition-colors">
              {doctor.name}
            </h3>
            <div className="flex flex-wrap gap-2 mt-2">
              <span className="inline-flex items-center px-3 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200">
                {doctor.specialization}
              </span>
              <span className="inline-flex items-center px-3 py-0.5 rounded-full text-xs font-medium bg-slate-50 text-slate-600 border border-slate-200">
                {doctor.hospital}
              </span>
            </div>
          </div>
          
          {/* Patient Count Badge */}
          <div className="flex items-center gap-1.5 bg-primary-50 px-3 py-1.5 rounded-full border border-primary-200 flex-shrink-0 ml-3">
            <FiUsers className="w-3.5 h-3.5 text-primary-500" />
            <span className="text-sm font-semibold text-primary-700">
              {doctor.patients?.length || 0}
            </span>
          </div>
        </div>

        {/* Details */}
        <div className="mt-4 space-y-2 text-sm text-slate-500">
          <div className="flex items-center gap-2">
            <FiMapPin className="w-3.5 h-3.5 flex-shrink-0 text-slate-400" />
            <span className="truncate">{doctor.hospital}</span>
          </div>
          <div className="flex items-center gap-2">
            <FiPhone className="w-3.5 h-3.5 flex-shrink-0 text-slate-400" />
            <span>{doctor.phone}</span>
          </div>
          <div className="flex items-center gap-2">
            <FiMail className="w-3.5 h-3.5 flex-shrink-0 text-slate-400" />
            <span className="truncate">{doctor.email}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-end gap-2">
          <Link
            href={`/doctors/${doctor._id}`}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm text-primary-600 hover:bg-primary-50 rounded-lg transition-colors font-medium"
          >
            <FiUserPlus className="w-4 h-4" />
            View Patients
          </Link>

          {isAdmin && (
            <>
              <button
                onClick={() => onEdit(doctor)}
                className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                title="Edit"
              >
                <FiEdit2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => onDelete(doctor._id)}
                className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                title="Delete"
              >
                <FiTrash2 className="w-4 h-4" />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default DoctorCard