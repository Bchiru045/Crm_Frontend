import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from 'recharts'
import {
  TrendingUp,
  PhoneCall,
  Target,
  Clock,
  Users,
  DollarSign,
  Bell,
  Calendar,
  Mail,
} from 'lucide-react'

const Dashboard = () => {
  // Sample data - replace with real data
  const kpiData = [
    { title: 'New Leads Today', value: '24', icon: <Users />, trend: '+12%', color: '#00A2C1' },
    { title: 'Open Deals Value', value: '$125K', icon: <DollarSign />, trend: '+8%', color: '#4CAF50' },
    { title: 'Sales Closed', value: '18', icon: <TrendingUp />, trend: '+15%', color: '#2196F3' },
    { title: 'Scheduled Calls', value: '32', icon: <PhoneCall />, trend: '+20%', color: '#9C27B0' },
    { title: 'Conversion Rate', value: '28%', icon: <Target />, trend: '+5%', color: '#FF9800' },
    { title: 'Pending Follow-ups', value: '15', icon: <Clock />, trend: '-10%', color: '#F44336' },
  ]

  const pipelineData = [
    { stage: 'Prospect', count: 45, value: 180000 },
    { stage: 'Qualified', count: 30, value: 150000 },
    { stage: 'Proposal', count: 20, value: 10000 },
    { stage: 'Negotiation', count: 12, value: 80000 },
    { stage: 'Won', count: 8, value: 60000 },
  ]

  const leadSourceData = [
    { name: 'Website', value: 35 },
    { name: 'Ads', value: 25 },
    { name: 'Referrals', value: 20 },
    { name: 'Other', value: 20 },
  ]

  const COLORS = ['#00A2C1', '#4CAF50', '#FF9800', '#F44336']

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  }

  return (
    <motion.div 
      className="p-6 space-y-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* KPI Grid */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        variants={containerVariants}
      >
        <AnimatePresence>
          {kpiData.map((kpi, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-white dark:bg-[#23272F] rounded-xl shadow-lg p-6"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="p-3 rounded-lg" style={{ backgroundColor: `${kpi.color}20` }}>
                    {React.cloneElement(kpi.icon, { className: "w-6 h-6", style: { color: kpi.color } })}
                  </div>
                  <div>
                    <h3 className="text-sm text-gray-500 dark:text-gray-400">{kpi.title}</h3>
                    <p className="text-2xl font-bold">{kpi.value}</p>
                  </div>
                </div>
                <span className={`text-sm ${kpi.trend.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>
                  {kpi.trend}
                </span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Pipeline and Lead Sources */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          variants={itemVariants}
          whileHover={{ scale: 1.01 }}
          className="bg-white dark:bg-[#23272F] rounded-xl shadow-lg p-6"
        >
          <h2 className="text-xl font-bold mb-4">Sales Pipeline</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={pipelineData}>
              <XAxis dataKey="stage" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#00A2C1" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          variants={itemVariants}
          whileHover={{ scale: 1.01 }}
          className="bg-white dark:bg-[#23272F] rounded-xl shadow-lg p-6"
        >
          <h2 className="text-xl font-bold mb-4">Lead Sources</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={leadSourceData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                fill="#8884d8"
                paddingAngle={5}
                dataKey="value"
              >
                {leadSourceData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Recent Activities and Tasks */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          variants={itemVariants}
          whileHover={{ scale: 1.01 }}
          className="bg-white dark:bg-[#23272F] rounded-xl shadow-lg p-6"
        >
          <h2 className="text-xl font-bold mb-4">Recent Activities</h2>
          <div className="space-y-4">
            {/* Activity items */}
            <div className="flex items-center space-x-4 p-3 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors">
              <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
                <PhoneCall className="w-5 h-5 text-blue-500" />
              </div>
              <div>
                <p className="font-medium">Call with John Doe</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">Today at 2:30 PM</p>
              </div>
            </div>
            {/* Add more activity items */}
          </div>
        </motion.div>

        <motion.div
          variants={itemVariants}
          whileHover={{ scale: 1.01 }}
          className="bg-white dark:bg-[#23272F] rounded-xl shadow-lg p-6"
        >
          <h2 className="text-xl font-bold mb-4">Tasks & Reminders</h2>
          <div className="space-y-4">
            {/* Task items */}
            <div className="flex items-center justify-between p-3 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors">
              <div className="flex items-center space-x-4">
                <input type="checkbox" className="rounded border-gray-300 text-blue-500 focus:ring-blue-500" />
                <div>
                  <p className="font-medium">Follow up with Client XYZ</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Due tomorrow</p>
                </div>
              </div>
              <span className="px-2 py-1 text-xs font-medium bg-yellow-100 text-yellow-800 rounded-full">High Priority</span>
            </div>
            {/* Add more task items */}
          </div>
        </motion.div>
      </div>

      {/* Top Performing Reps */}
      <motion.div
        variants={itemVariants}
        whileHover={{ scale: 1.01 }}
        className="bg-white dark:bg-[#23272F] rounded-xl shadow-lg p-6"
      >
        <h2 className="text-xl font-bold mb-4">Top Performing Reps</h2>
        <div className="space-y-4">
          {/* Rep items */}
          <div className="flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
                <Users className="w-6 h-6 text-gray-500" />
              </div>
              <div>
                <p className="font-medium">Sarah Johnson</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">$245,000 in sales</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-lg font-bold text-green-500">32 Deals</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">This month</p>
            </div>
          </div>
          {/* Add more rep items */}
        </div>
      </motion.div>
    </motion.div>
  )
}

export default Dashboard