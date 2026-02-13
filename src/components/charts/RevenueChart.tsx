import { useEffect, useState } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const generateData = () => {
  const days = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min']
  return days.map((day) => ({
    name: day,
    revenue: Math.floor(Math.random() * 15000000) + 5000000,
    expense: Math.floor(Math.random() * 8000000) + 2000000
  }))
}

export const RevenueChart = () => {
  const [data, setData] = useState(generateData())

  useEffect(() => {
    const interval = setInterval(() => {
      setData(generateData())
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#1E2A3A" />
        <XAxis dataKey="name" stroke="#B0C4DE" />
        <YAxis stroke="#B0C4DE" />
        <Tooltip 
          contentStyle={{ 
            backgroundColor: '#141B2B', 
            border: '1px solid #00F5FF',
            borderRadius: '8px',
            color: '#fff'
          }} 
        />
        <Line 
          type="monotone" 
          dataKey="revenue" 
          stroke="#00F5FF" 
          strokeWidth={2}
          dot={{ fill: '#00F5FF', strokeWidth: 2 }}
          activeDot={{ r: 8 }}
        />
        <Line 
          type="monotone" 
          dataKey="expense" 
          stroke="#FF3E9D" 
          strokeWidth={2}
          dot={{ fill: '#FF3E9D', strokeWidth: 2 }}
        />
      </LineChart>
    </ResponsiveContainer>
  )
}