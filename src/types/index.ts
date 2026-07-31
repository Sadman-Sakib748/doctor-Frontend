// ============================================
// USER TYPES
// ============================================
export interface User {
  id: string
  username: string
  email: string
  role: 'admin' | 'doctor' | 'patient'  // ✅ FIXED: Added doctor & patient
  createdAt?: string
  updatedAt?: string
}

// ============================================
// DOCTOR TYPES
// ============================================
export interface Doctor {
  _id: string
  name: string
  specialization: string
  hospital: string
  phone: string
  email: string
  patients: Patient[]
  createdAt: string
  updatedAt: string
}

// ============================================
// PATIENT TYPES
// ============================================
export interface Patient {
  _id: string
  name: string
  age: number
  gender: 'male' | 'female' | 'other'
  condition: string
  phone: string
  email: string
  address: string
  doctorId: Doctor | string
  createdAt: string
  updatedAt: string
}

// ============================================
// DASHBOARD TYPES
// ============================================
export interface DashboardStats {
  totalDoctors: number
  totalPatients: number
  patientsPerDoctor: {
    name: string
    specialization: string
    patientCount: number
  }[]
  monthlyStats: {
    _id: { year: number; month: number }
    count: number
  }[]
  specializationStats: {
    _id: string
    count: number
  }[]
}

// ============================================
// PAGINATION TYPES
// ============================================
export interface PaginationResponse<T> {
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

// ============================================
// AUTH TYPES
// ============================================
export interface AuthResponse {
  user: User
  token: string
}

export interface AuthContextType {
  user: User | null
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (username: string, email: string, password: string, role?: string) => Promise<void>
  logout: () => void
}

// ============================================
// API RESPONSE TYPES
// ============================================
export interface ApiResponse<T = any> {
  success: boolean
  message: string
  data: T
  error?: string
  pagination?: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

// ============================================
// ROLE HELPER TYPES
// ============================================
export type UserRole = 'admin' | 'doctor' | 'patient'

export const ROLE_LABELS: Record<UserRole, string> = {
  admin: '👑 Administrator',
  doctor: '👨‍⚕️ Doctor',
  patient: '👤 Patient'
}

export const ROLE_COLORS: Record<UserRole, string> = {
  admin: 'bg-purple-100 text-purple-800',
  doctor: 'bg-blue-100 text-blue-800',
  patient: 'bg-green-100 text-green-800'
}

// ✅ Helper function to check if user has specific role
export const hasRole = (user: User | null, role: UserRole): boolean => {
  return user?.role === role
}

// ✅ Helper function to check if user is admin
export const isAdmin = (user: User | null): boolean => {
  return user?.role === 'admin'
}

// ✅ Helper function to check if user is doctor
export const isDoctor = (user: User | null): boolean => {
  return user?.role === 'doctor'
}

// ✅ Helper function to check if user is patient
export const isPatient = (user: User | null): boolean => {
  return user?.role === 'patient'
}

// ✅ Helper function to get role label
export const getRoleLabel = (role: UserRole): string => {
  return ROLE_LABELS[role] || role
}

// ✅ Helper function to get role color
export const getRoleColor = (role: UserRole): string => {
  return ROLE_COLORS[role] || 'bg-gray-100 text-gray-800'
}