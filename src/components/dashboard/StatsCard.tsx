'use client'

import React from 'react'
import { IconType } from 'react-icons'
import { FiTrendingUp, FiTrendingDown } from 'react-icons/fi'

interface StatsCardProps {
  title: string
  value: number | string
  icon: IconType
  color?: string
  trend?: string
  subtitle?: string
  trendValue?: number
  className?: string
}

const StatsCard = ({
  title,
  value,
  icon: Icon,
  color = 'bg-primary-500',
  trend,
  subtitle,
  trendValue,
  className = ''
}: StatsCardProps) => {
  const isPositive = trendValue && trendValue > 0
  const isNegative = trendValue && trendValue < 0

  return (
    <div className={`bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-all duration-200 hover:scale-[1.02] ${className}`}>
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-gray-600 truncate">{title}</p>

          <div className="flex items-baseline gap-2 mt-1">
            <p className="text-2xl font-bold text-gray-900">{value}</p>
            {trendValue && (
              <span className={`text-xs font-medium flex items-center gap-1 ${isPositive ? 'text-green-600' :
                  isNegative ? 'text-red-600' :
                    'text-gray-500'
                }`}>
                {isPositive ? <FiTrendingUp className="w-3 h-3" /> : null}
                {isNegative ? <FiTrendingDown className="w-3 h-3" /> : null}
                {trendValue > 0 ? '+' : ''}{trendValue}%
              </span>
            )}
          </div>

          {subtitle && (
            <p className="text-xs text-gray-500 mt-1 truncate">{subtitle}</p>
          )}

          {trend && !trendValue && (
            <p className="text-sm text-gray-500 mt-1 flex items-center gap-1">
              <span className="inline-block w-2 h-2 bg-green-500 rounded-full"></span>
              {trend}
            </p>
          )}
        </div>

        <div className={`${color} p-3 rounded-lg text-white flex-shrink-0 ml-3`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </div>
  )
}

export default StatsCard