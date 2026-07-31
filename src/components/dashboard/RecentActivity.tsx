import React from 'react'
import { DashboardStats } from '@/types'

interface RecentActivityProps {
  stats: DashboardStats | null
}

const RecentActivity = ({ stats }: RecentActivityProps) => {
  if (!stats) {
    return <div className="text-gray-500">No recent activity</div>
  }

  const activities = [
    ...stats.patientsPerDoctor.slice(0, 3).map((doc) => ({
      type: 'doctor',
      message: `${doc.name} has ${doc.patientCount} patients`,
      time: 'Recent',
    })),
    ...stats.specializationStats.slice(0, 3).map((spec) => ({
      type: 'specialization',
      message: `${spec._id}: ${spec.count} doctors`,
      time: 'Recent',
    })),
  ]

  return (
    <div className="space-y-3">
      {activities.length === 0 ? (
        <p className="text-gray-500">No recent activity</p>
      ) : (
        activities.map((activity, index) => (
          <div key={index} className="flex items-center justify-between py-2 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
              <span className="text-gray-700">{activity.message}</span>
            </div>
            <span className="text-xs text-gray-500">{activity.time}</span>
          </div>
        ))
      )}
    </div>
  )
}

export default RecentActivity