import api from './api'
import { ApiResponse, Doctor, PaginationResponse } from '@/types'

interface GetDoctorsParams {
  page?: number
  limit?: number
  search?: string
  specialization?: string
  hospital?: string
  startDate?: string
  endDate?: string
}

export interface DoctorsResponse {
  success: boolean
  data: Doctor[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

export const doctorService = {
  async createDoctor(data: Partial<Doctor>) {
    try {
      console.log('📤 Creating doctor with data:', data)
      
      const response = await api.post<ApiResponse<Doctor>>('/doctors', data)
      
      console.log('✅ Doctor created:', response.data)
      return response.data
    } catch (error: any) {
      console.error('❌ Create doctor error:', error)
      
      // ✅ Better error handling
      if (error.response) {
        console.error('Response data:', error.response.data)
        console.error('Response status:', error.response.status)
        console.error('Response headers:', error.response.headers)
        
        // Throw with detailed error message
        const errorMessage = error.response.data?.message || 'Failed to create doctor'
        const errors = error.response.data?.errors || []
        throw new Error(JSON.stringify({ message: errorMessage, errors }))
      }
      throw error
    }
  },

  async getDoctors(params: GetDoctorsParams = {}) {
    try {
      const queryParams = new URLSearchParams()
      Object.entries(params).forEach(([key, value]) => {
        if (value) queryParams.append(key, value.toString())
      })
      
      console.log('🔍 Fetching doctors with params:', params)
      
      const response = await api.get<DoctorsResponse>(
        `/doctors?${queryParams.toString()}`
      )
      
      console.log('📦 Doctors response:', response.data)
      
      return response.data
    } catch (error) {
      console.error('❌ Error in getDoctors:', error)
      return {
        success: false,
        data: [],
        pagination: {
          page: 1,
          limit: 10,
          total: 0,
          totalPages: 0,
        },
      }
    }
  },

  async getDoctor(id: string) {
    try {
      console.log('🔍 Fetching doctor:', id)
      const response = await api.get<ApiResponse<Doctor>>(`/doctors/${id}`)
      console.log('📦 getDoctor response:', response.data)
      return response.data
    } catch (error) {
      console.error('❌ Error in getDoctor:', error)
      throw error
    }
  },

  async updateDoctor(id: string, data: Partial<Doctor>) {
    try {
      console.log('📤 Updating doctor:', id, data)
      const response = await api.put<ApiResponse<Doctor>>(`/doctors/${id}`, data)
      console.log('✅ Doctor updated:', response.data)
      return response.data
    } catch (error: any) {
      console.error('❌ Update doctor error:', error)
      if (error.response) {
        const errorMessage = error.response.data?.message || 'Failed to update doctor'
        throw new Error(errorMessage)
      }
      throw error
    }
  },

  async deleteDoctor(id: string) {
    try {
      console.log('🗑️ Deleting doctor:', id)
      const response = await api.delete<ApiResponse<void>>(`/doctors/${id}`)
      console.log('✅ Doctor deleted')
      return response.data
    } catch (error: any) {
      console.error('❌ Delete doctor error:', error)
      if (error.response) {
        const errorMessage = error.response.data?.message || 'Failed to delete doctor'
        throw new Error(errorMessage)
      }
      throw error
    }
  },

  async addPatient(doctorId: string, patientData: any) {
    try {
      console.log('📤 Adding patient to doctor:', doctorId, patientData)
      const response = await api.post<ApiResponse<any>>(
        `/doctors/${doctorId}/patients`,
        patientData
      )
      console.log('✅ Patient added:', response.data)
      return response.data
    } catch (error: any) {
      console.error('❌ Error in addPatient:', error)
      if (error.response) {
        const errorMessage = error.response.data?.message || 'Failed to add patient'
        throw new Error(errorMessage)
      }
      throw error
    }
  },

  async getDoctorPatients(doctorId: string, params: { page?: number; limit?: number; search?: string } = {}) {
    try {
      const queryParams = new URLSearchParams()
      Object.entries(params).forEach(([key, value]) => {
        if (value) queryParams.append(key, value.toString())
      })
      
      console.log('🔍 Fetching doctor patients:', doctorId, params)
      
      const response = await api.get<ApiResponse<PaginationResponse<any>>>(
        `/doctors/${doctorId}/patients?${queryParams.toString()}`
      )
      
      console.log('📦 Doctor patients response:', response.data)
      return response.data
    } catch (error: any) {
      console.error('❌ Error in getDoctorPatients:', error)
      if (error.response) {
        const errorMessage = error.response.data?.message || 'Failed to fetch patients'
        throw new Error(errorMessage)
      }
      throw error
    }
  },

  async removePatient(doctorId: string, patientId: string) {
    try {
      console.log('🗑️ Removing patient:', patientId, 'from doctor:', doctorId)
      const response = await api.delete<ApiResponse<void>>(
        `/doctors/${doctorId}/patients/${patientId}`
      )
      console.log('✅ Patient removed')
      return response.data
    } catch (error: any) {
      console.error('❌ Error in removePatient:', error)
      if (error.response) {
        const errorMessage = error.response.data?.message || 'Failed to remove patient'
        throw new Error(errorMessage)
      }
      throw error
    }
  },
}