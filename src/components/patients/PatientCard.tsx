import React from 'react'
import { Patient } from '@/types'
import { FiEdit2, FiTrash2 } from 'react-icons/fi'

interface PatientCardProps {
  patient: Patient
  onEdit: (patient: Patient) => void
  onDelete: (id: string) => void
  showDoctor?: boolean
  isAdmin?: boolean  // ✅ ADD THIS
}

const PatientCard = ({ 
  patient, 
  onEdit, 
  onDelete, 
  showDoctor = true,
  isAdmin = false  // ✅ Default to false
}: PatientCardProps) => {
  const doctorName = typeof patient.doctorId === 'object' ? patient.doctorId.name : 'Unknown'

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900">{patient.name}</h3>
          <div className="mt-2 flex flex-wrap gap-2">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
              {patient.gender}
            </span>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
              {patient.age} years
            </span>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
              {patient.condition}
            </span>
          </div>
          <div className="mt-2 space-y-1 text-sm text-gray-600">
            <p>📞 {patient.phone}</p>
            <p>✉️ {patient.email}</p>
            <p>📍 {patient.address}</p>
            {showDoctor && (
              <p className="text-primary-600">👨‍⚕️ {doctorName}</p>
            )}
          </div>
        </div>
        <div className="flex gap-2">
          {/* ✅ EDIT - Only Admin */}
          {isAdmin && (
            <button
              onClick={() => onEdit(patient)}
              className="p-2 text-gray-600 hover:text-blue-600 transition-colors"
              title="Edit"
            >
              <FiEdit2 className="w-5 h-5" />
            </button>
          )}
          
          {/* ✅ DELETE - Only Admin */}
          {isAdmin && (
            <button
              onClick={() => onDelete(patient._id)}
              className="p-2 text-gray-600 hover:text-red-600 transition-colors"
              title="Delete"
            >
              <FiTrash2 className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default PatientCard