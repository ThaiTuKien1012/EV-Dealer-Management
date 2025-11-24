import { BarChart as RechartsBarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { motion } from 'framer-motion'

const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6']

export default function BarChart({
  data,
  xKey,
  yKey,
  height = 400,
  colors = COLORS,
  showGrid = true,
  showLegend = false,
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      style={{ height }}
    >
      <ResponsiveContainer width="100%" height="100%">
        <RechartsBarChart data={data}>
          {showGrid && <CartesianGrid strokeDasharray="3 3" stroke="#374151" />}
          <XAxis dataKey={xKey} stroke="#9CA3AF" />
          <YAxis stroke="#9CA3AF" />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1F2937',
              border: '1px solid #374151',
              borderRadius: '8px',
            }}
          />
          {showLegend && <Legend />}
          <Bar
            dataKey={yKey}
            fill={colors[0]}
            radius={[8, 8, 0, 0]}
            animationDuration={1000}
          />
        </RechartsBarChart>
      </ResponsiveContainer>
    </motion.div>
  )
}

