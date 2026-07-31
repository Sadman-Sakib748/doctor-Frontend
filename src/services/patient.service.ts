import api from './api'
import { Patient } from '@/types'

interface GetPatientsParams {
  page?: number
  limit?: number
  search?: string
  condition?: string
  gender?: string
  doctorId?: string
  startDate?: string
  endDate?: string
}

// Backend response structure - সরাসরি
export interface PatientsResponse {
  success: boolean
  data: Patient[]  // ← সরাসরি array
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

export const patientService = {
  async getPatients(params: GetPatientsParams = {}) {
    try {
      const queryParams = new URLSearchParams()
      Object.entries(params).forEach(([key, value]) => {
        if (value) queryParams.append(key, value.toString())
      })
      
      console.log('📤 Fetching patients with params:', params)
      
      const response = await api.get<PatientsResponse>(
        `/patients?${queryParams.toString()}`
      )
      
      console.log('📥 Patients response:', response.data)
      
      return response.data
    } catch (error) {
      console.error('❌ Error in getPatients:', error)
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

  async getPatient(id: string) {
    try {
      const response = await api.get<{ success: boolean; data: Patient }>(`/patients/${id}`)
      return response.data
    } catch (error) {
      console.error('❌ Error in getPatient:', error)
      throw error
    }
  },

  async updatePatient(id: string, data: Partial<Patient>) {
    try {
      const response = await api.put<{ success: boolean; data: Patient }>(`/patients/${id}`, data)
      return response.data
    } catch (error) {
      console.error('❌ Error in updatePatient:', error)
      throw error
    }
  },

  async deletePatient(id: string) {
    try {
      const response = await api.delete<{ success: boolean; message: string }>(`/patients/${id}`)
      return response.data
    } catch (error) {
      console.error('❌ Error in deletePatient:', error)
      throw error
    }
  },

  async getStats() {
    try {
      const response = await api.get<{ success: boolean; data: any }>('/patients/stats')
      return response.data
    } catch (error) {
      console.error('❌ Error in getStats:', error)
      throw error
    }
  },
}