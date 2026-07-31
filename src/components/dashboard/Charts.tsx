import React from 'react'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'

interface ChartsProps {
  data: any[]
  type: 'line' | 'bar'
}

const Charts = ({ data, type }: ChartsProps) => {
  if (!data || data.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-gray-500">
        No data available
      </div>
    )
  }

  if (type === 'line') {
    const chartData = data.map((item) => ({
      name: `${item._id.month}/${item._id.year}`,
      patients: item.count,
    }))

    return (
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="patients" stroke="#0284c7" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    )
  }

  // Bar chart
  const chartData = data.map((item) => ({
    name: item._id,
    count: item.count,
  }))

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="count" fill="#0284c7" />
      </BarChart>
    </ResponsiveContainer>
  )
}

export default Charts