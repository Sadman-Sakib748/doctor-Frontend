'use client'

import React, { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'
import Sidebar from '@/components/layout/Sidebar'
import Navbar from '@/components/layout/Navbar'
import { doctorService } from '@/services/doctor.service'
import { FiArrowLeft, FiSave } from 'react-icons/fi'
import toast from 'react-hot-toast'
import Link from 'next/link'

export default function EditDoctorPage() {
    const { id } = useParams()
    const router = useRouter()
    const { user, loading } = useAuth()

    const [loadingData, setLoadingData] = useState(true)
    const [saving, setSaving] = useState(false)
    const [formData, setFormData] = useState({
        name: '',
        specialization: '',
        hospital: '',
        phone: '',
        email: ''
    })

    useEffect(() => {
        if (!loading && !user) {
            router.push('/login')
        }
    }, [user, loading, router])

    useEffect(() => {
        if (user && id) {
            fetchDoctor()
        }
    }, [user, id])

    const fetchDoctor = async () => {
        try {
            const response = await doctorService.getDoctor(id as string)
            if (response.success) {
                setFormData({
                    name: response.data.name,
                    specialization: response.data.specialization,
                    hospital: response.data.hospital,
                    phone: response.data.phone,
                    email: response.data.email
                })
            } else {
                toast.error('Failed to fetch doctor details')
                router.push('/doctors')
            }
        } catch (error) {
            toast.error('Error fetching doctor')
            router.push('/doctors')
        } finally {
            setLoadingData(false)
        }
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setSaving(true)

        try {
            await doctorService.updateDoctor(id as string, formData)
            toast.success('Doctor updated successfully! ✅')
            router.push(`/doctors/${id}`)
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Failed to update doctor')
        } finally {
            setSaving(false)
        }
    }

    if (loading || loadingData) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
            </div>
        )
    }

    if (!user) return null

    return (
        <div className="flex h-screen bg-gray-50">
            <Sidebar />
            <div className="flex-1 flex flex-col overflow-hidden">
                <Navbar />
                <main className="flex-1 overflow-y-auto p-6">
                    <Link
                        href={`/doctors/${id}`}
                        className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors"
                    >
                        <FiArrowLeft className="w-5 h-5" />
                        Back to Doctor Details
                    </Link>

                    <div className="max-w-2xl mx-auto">
                        <div className="bg-white rounded-xl shadow-sm p-8">
                            <h1 className="text-2xl font-bold text-gray-900 mb-6">Edit Doctor</h1>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Full Name *
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        required
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Specialization *
                                    </label>
                                    <input
                                        type="text"
                                        name="specialization"
                                        required
                                        value={formData.specialization}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Hospital *
                                    </label>
                                    <input
                                        type="text"
                                        name="hospital"
                                        required
                                        value={formData.hospital}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Phone *
                                    </label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        required
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Email *
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        required
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                                    />
                                </div>

                                <div className="flex gap-4 pt-4">
                                    <button
                                        type="submit"
                                        disabled={saving}
                                        className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50"
                                    >
                                        {saving ? (
                                            'Saving...'
                                        ) : (
                                            <>
                                                <FiSave className="w-5 h-5" />
                                                Save Changes
                                            </>
                                        )}
                                    </button>
                                    <Link
                                        href={`/doctors/${id}`}
                                        className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-center"
                                    >
                                        Cancel
                                    </Link>
                                </div>
                            </form>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    )
}