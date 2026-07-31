'use client'

import React from 'react'
import Charts from './Charts'
import SpecializationsChart from './SpecializationsChart'

interface SpecializationsSectionProps {
    data: any[]
    isAdmin: boolean
    totalDoctors?: number
}

const SpecializationsSection = ({
    data,
    isAdmin,
    totalDoctors = 0
}: SpecializationsSectionProps) => {

    const specializations = data || []
    const totalSpecializations = specializations.length
    const topSpecializations = specializations.slice(0, 5)

    const colors = [
        { bg: 'bg-blue-100', text: 'text-blue-700', border: 'border-blue-200', dot: '#3B82F6' },
        { bg: 'bg-emerald-100', text: 'text-emerald-700', border: 'border-emerald-200', dot: '#10B981' },
        { bg: 'bg-purple-100', text: 'text-purple-700', border: 'border-purple-200', dot: '#8B5CF6' },
        { bg: 'bg-amber-100', text: 'text-amber-700', border: 'border-amber-200', dot: '#F59E0B' },
        { bg: 'bg-rose-100', text: 'text-rose-700', border: 'border-rose-200', dot: '#EF4444' },
    ]

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 sm:p-6 hover:shadow-md transition-all duration-300">
            {/* Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-4 mb-4">
                <div>
                    <div className="flex items-center gap-2">
                        <span className="text-2xl">🏥</span>
                        <h3 className="text-base sm:text-lg font-semibold text-slate-700">
                            Doctor Specializations
                        </h3>
                    </div>
                    <p className="text-[10px] sm:text-xs text-slate-400 mt-0.5">
                        Distribution across {totalSpecializations} specialties
                    </p>
                </div>
                {isAdmin && (
                    <span className="text-[10px] sm:text-xs bg-purple-100 text-purple-700 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full font-medium">
                        Admin View
                    </span>
                )}
            </div>

            {/* Stats Badges */}
            {totalSpecializations > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                    {topSpecializations.map((spec, index) => (
                        <span
                            key={index}
                            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border ${colors[index % colors.length].bg} ${colors[index % colors.length].text} ${colors[index % colors.length].border}`}
                        >
                            <span
                                className="w-2 h-2 rounded-full"
                                style={{ backgroundColor: colors[index % colors.length].dot }}
                            />
                            {spec._id}: {spec.count}
                        </span>
                    ))}
                    {totalSpecializations > 5 && (
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-600 border border-slate-200">
                            +{totalSpecializations - 5} more
                        </span>
                    )}
                </div>
            )}

            {/* Chart */}
            <div className="h-48 sm:h-56 lg:h-64">
                {totalSpecializations > 0 ? (
                    <Charts data={specializations} type="bar" />
                ) : (
                    <div className="flex flex-col items-center justify-center h-full text-slate-400">
                        <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-3">
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                            </svg>
                        </div>
                        <p className="text-sm font-medium">No specialization data</p>
                        <p className="text-xs mt-1">Add doctors to see distribution</p>
                    </div>
                )}
            </div>

            {/* Footer */}
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
                <div className="flex items-center gap-4">
                    <span>🏷️ {totalSpecializations} specializations</span>
                    <span>👨‍⚕️ {totalDoctors} doctors</span>
                </div>
                <span className="text-primary-500 font-medium">
                    {totalSpecializations > 0 ? 'View all →' : ''}
                </span>
            </div>
        </div>
    )
}

export default SpecializationsSection