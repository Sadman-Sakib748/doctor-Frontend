import React, { useState, useEffect } from 'react'
import { Doctor } from '@/types'
import { FiX, FiAlertCircle } from 'react-icons/fi'
import { doctorService } from '@/services/doctor.service'
import toast from 'react-hot-toast'

interface DoctorFormProps {
  doctor?: Doctor | null
  onClose: () => void
  onSubmit: () => void
}

const DoctorForm = ({ doctor, onClose, onSubmit }: DoctorFormProps) => {
  const [formData, setFormData] = useState({
    name: '',
    specialization: '',
    hospital: '',
    phone: '',
    email: '',
  })
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<{ [key: string]: string }>({})

  useEffect(() => {
    if (doctor) {
      setFormData({
        name: doctor.name || '',
        specialization: doctor.specialization || '',
        hospital: doctor.hospital || '',
        phone: doctor.phone || '',
        email: doctor.email || '',
      })
    }
  }, [doctor])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }))
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  // ✅ Validate form before submission
  const validateForm = () => {
    const newErrors: { [key: string]: string } = {}
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    }
    if (!formData.specialization.trim()) {
      newErrors.specialization = 'Specialization is required'
    }
    if (!formData.hospital.trim()) {
      newErrors.hospital = 'Hospital is required'
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone is required'
    } else if (!/^\+?[\d\s-]{10,}$/.test(formData.phone)) {
      newErrors.phone = 'Invalid phone number (min 10 digits)'
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = 'Invalid email address'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // ✅ Validate before submission
    if (!validateForm()) {
      toast.error('Please fix all errors')
      return
    }
    
    setLoading(true)
    setErrors({})

    try {
      let response
      if (doctor) {
        // Update
        response = await doctorService.updateDoctor(doctor._id, formData)
        if (response.success) {
          toast.success('Doctor updated successfully ✅')
          onSubmit()
        } else {
          toast.error(response.message || 'Failed to update doctor')
        }
      } else {
        // Create
        response = await doctorService.createDoctor(formData)
        if (response.success) {
          toast.success('Doctor created successfully ✅')
          onSubmit()
        } else {
          toast.error(response.message || 'Failed to create doctor')
        }
      }
    } catch (error: any) {
      console.error('Form submission error:', error)
      
      // ✅ Handle validation errors from backend
      let errorMessage = 'Failed to save doctor'
      
      try {
        // Try to parse error as JSON
        const errorData = JSON.parse(error.message)
        if (errorData.errors && Array.isArray(errorData.errors)) {
          // Handle field errors from backend
          const fieldErrors: { [key: string]: string } = {}
          errorData.errors.forEach((err: any) => {
            if (err.field) {
              fieldErrors[err.field] = err.message
            }
          })
          if (Object.keys(fieldErrors).length > 0) {
            setErrors(fieldErrors)
            toast.error('Please fix the highlighted fields')
            return
          }
          errorMessage = errorData.message
        }
      } catch {
        // If not JSON, use the error message directly
        errorMessage = error.message || 'Failed to save doctor'
      }
      
      toast.error(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in duration-300">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-slate-200">
          <h2 className="text-xl font-bold text-slate-800">
            {doctor ? '✏️ Edit Doctor' : '➕ Add Doctor'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-xl transition-colors text-slate-500 hover:text-slate-700"
          >
            <FiX className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              className={`w-full px-4 py-2.5 border ${
                errors.name ? 'border-red-500 ring-2 ring-red-200' : 'border-slate-200'
              } rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all`}
              placeholder="Dr. John Doe"
            />
            {errors.name && (
              <p className="mt-1.5 text-sm text-red-600 flex items-center gap-1">
                <FiAlertCircle className="w-3.5 h-3.5" />
                {errors.name}
              </p>
            )}
          </div>

          {/* Specialization */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Specialization <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="specialization"
              required
              value={formData.specialization}
              onChange={handleChange}
              className={`w-full px-4 py-2.5 border ${
                errors.specialization ? 'border-red-500 ring-2 ring-red-200' : 'border-slate-200'
              } rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all`}
              placeholder="Cardiology"
            />
            {errors.specialization && (
              <p className="mt-1.5 text-sm text-red-600 flex items-center gap-1">
                <FiAlertCircle className="w-3.5 h-3.5" />
                {errors.specialization}
              </p>
            )}
          </div>

          {/* Hospital */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Hospital <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="hospital"
              required
              value={formData.hospital}
              onChange={handleChange}
              className={`w-full px-4 py-2.5 border ${
                errors.hospital ? 'border-red-500 ring-2 ring-red-200' : 'border-slate-200'
              } rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all`}
              placeholder="City General Hospital"
            />
            {errors.hospital && (
              <p className="mt-1.5 text-sm text-red-600 flex items-center gap-1">
                <FiAlertCircle className="w-3.5 h-3.5" />
                {errors.hospital}
              </p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Phone <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              name="phone"
              required
              value={formData.phone}
              onChange={handleChange}
              className={`w-full px-4 py-2.5 border ${
                errors.phone ? 'border-red-500 ring-2 ring-red-200' : 'border-slate-200'
              } rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all`}
              placeholder="+1 555 000 0000"
            />
            {errors.phone && (
              <p className="mt-1.5 text-sm text-red-600 flex items-center gap-1">
                <FiAlertCircle className="w-3.5 h-3.5" />
                {errors.phone}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Email <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              className={`w-full px-4 py-2.5 border ${
                errors.email ? 'border-red-500 ring-2 ring-red-200' : 'border-slate-200'
              } rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all`}
              placeholder="doctor@hospital.com"
            />
            {errors.email && (
              <p className="mt-1.5 text-sm text-red-600 flex items-center gap-1">
                <FiAlertCircle className="w-3.5 h-3.5" />
                {errors.email}
              </p>
            )}
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-4 border-t border-slate-200">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-4 py-2.5 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-xl hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed font-medium text-sm"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Saving...
                </span>
              ) : (
                doctor ? 'Update Doctor' : 'Create Doctor'
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors text-slate-600 text-sm font-medium"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default DoctorForm