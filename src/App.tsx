import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Train, BarChart3, Calendar, TrendingUp, Users, Zap, Leaf, Clock, MapPin, Star, 
  Navigation, AlertTriangle, Bell, Settings, LogOut, Activity, Target, Shield,
  Smartphone, Wifi, Battery, Signal, Home, Search, Menu, X, ChevronRight,
  ArrowUp, ArrowDown, Play, Pause, RefreshCw, Download, Upload, Eye
} from 'lucide-react';
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer, AreaChart, Area, RadialBarChart, RadialBar
} from 'recharts';

interface User {
  role: 'admin' | 'operator' | null;
  name: string;
}

// Fake data for realistic simulation
const hourlyDemandData = [
  { time: '6 AM', passengers: 500, trains: 6, energy: 85, efficiency: 92 },
  { time: '7 AM', passengers: 1200, trains: 10, energy: 78, efficiency: 88 },
  { time: '8 AM', passengers: 1800, trains: 15, energy: 65, efficiency: 82 },
  { time: '9 AM', passengers: 2200, trains: 18, energy: 58, efficiency: 78 },
  { time: '10 AM', passengers: 1400, trains: 12, energy: 72, efficiency: 85 },
  { time: '11 AM', passengers: 800, trains: 8, energy: 88, efficiency: 94 },
  { time: '12 PM', passengers: 950, trains: 9, energy: 82, efficiency: 90 },
  { time: '1 PM', passengers: 1100, trains: 11, energy: 79, efficiency: 87 },
  { time: '2 PM', passengers: 900, trains: 9, energy: 84, efficiency: 91 },
  { time: '3 PM', passengers: 1300, trains: 12, energy: 75, efficiency: 86 },
  { time: '4 PM', passengers: 1600, trains: 14, energy: 68, efficiency: 83 },
  { time: '5 PM', passengers: 2000, trains: 17, energy: 62, efficiency: 79 },
  { time: '6 PM', passengers: 2400, trains: 20, energy: 55, efficiency: 75 },
  { time: '7 PM', passengers: 1900, trains: 16, energy: 66, efficiency: 81 },
  { time: '8 PM', passengers: 1500, trains: 13, energy: 73, efficiency: 85 },
  { time: '9 PM', passengers: 1200, trains: 11, energy: 78, efficiency: 88 }
];

const weeklyComparisonData = [
  { day: 'Mon', aiEfficiency: 92, manualEfficiency: 78, aiCost: 45000, manualCost: 62000 },
  { day: 'Tue', aiEfficiency: 89, manualEfficiency: 75, aiCost: 47000, manualCost: 64000 },
  { day: 'Wed', aiEfficiency: 94, manualEfficiency: 79, aiCost: 43000, manualCost: 61000 },
  { day: 'Thu', aiEfficiency: 91, manualEfficiency: 77, aiCost: 46000, manualCost: 63000 },
  { day: 'Fri', aiEfficiency: 88, manualEfficiency: 74, aiCost: 48000, manualCost: 65000 },
  { day: 'Sat', aiEfficiency: 95, manualEfficiency: 81, aiCost: 42000, manualCost: 59000 },
  { day: 'Sun', aiEfficiency: 96, manualEfficiency: 83, aiCost: 41000, manualCost: 58000 }
];

const energySavingsData = [
  { name: 'Energy Saved', value: 32, color: '#10B981' },
  { name: 'Traditional Usage', value: 68, color: '#E5E7EB' }
];

const stationCrowdData = [
  { station: 'MG Road', crowd: 85, status: 'High', color: '#EF4444' },
  { station: 'Lulu Mall', crowd: 92, status: 'Very High', color: '#DC2626' },
  { station: 'Kaloor', crowd: 65, status: 'Medium', color: '#F59E0B' },
  { station: 'JLN Stadium', crowd: 45, status: 'Low', color: '#10B981' },
  { station: 'Palarivattom', crowd: 78, status: 'High', color: '#EF4444' },
  { station: 'Edapally', crowd: 55, status: 'Medium', color: '#F59E0B' }
];

function App() {
  const [currentPage, setCurrentPage] = useState<'login' | 'dashboard' | 'simulation' | 'analytics' | 'passenger'>('login');
  const [user, setUser] = useState<User>({ role: null, name: '' });
  const [simulationActive, setSimulationActive] = useState(false);
  const [selectedSimulation, setSelectedSimulation] = useState<string>('');
  const [liveData, setLiveData] = useState(hourlyDemandData);
  const [notifications, setNotifications] = useState(3);

  // Simulate live data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveData(prev => prev.map(item => ({
        ...item,
        passengers: item.passengers + Math.floor(Math.random() * 100 - 50),
        efficiency: Math.max(70, Math.min(100, item.efficiency + Math.floor(Math.random() * 6 - 3)))
      })));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const handleLogin = (role: 'admin' | 'operator', name: string) => {
    setUser({ role, name });
    setCurrentPage('dashboard');
  };

  const handleSimulation = (type: string) => {
    setSelectedSimulation(type);
    setSimulationActive(true);
    
    // Simulate different scenarios
    let multiplier = 1;
    switch(type) {
      case 'festival': multiplier = 1.4; break;
      case 'rain': multiplier = 1.6; break;
      case 'maintenance': multiplier = 0.7; break;
      default: multiplier = 1;
    }
    
    const simulatedData = hourlyDemandData.map(item => ({
      ...item,
      passengers: Math.floor(item.passengers * multiplier),
      trains: Math.ceil(item.trains * multiplier)
    }));
    
    setLiveData(simulatedData);
    
    setTimeout(() => setSimulationActive(false), 4000);
  };

  // Page transition variants
  const pageVariants = {
    initial: { opacity: 0, x: 20 },
    in: { opacity: 1, x: 0 },
    out: { opacity: 0, x: -20 }
  };

  const pageTransition = {
    type: 'tween',
    ease: 'anticipate',
    duration: 0.4
  };

  // Navigation component
  const Navigation = () => (
    <motion.nav 
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="bg-gradient-to-r from-blue-600 via-blue-700 to-emerald-600 shadow-lg"
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <motion.div 
            className="flex items-center space-x-4"
            whileHover={{ scale: 1.02 }}
          >
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-white/20 rounded-xl backdrop-blur-sm">
                <Train className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">MetroMind AI</h1>
                <p className="text-blue-100 text-sm">Kochi Metro Rail Limited</p>
              </div>
            </div>
          </motion.div>

          <div className="hidden md:flex items-center space-x-2">
            {[
              { key: 'dashboard', label: 'Control Center', icon: Activity },
              { key: 'simulation', label: 'Simulation', icon: Target },
              { key: 'analytics', label: 'Analytics', icon: BarChart3 },
              { key: 'passenger', label: 'Passenger App', icon: Smartphone }
            ].map(({ key, label, icon: Icon }) => (
              <motion.button
                key={key}
                onClick={() => setCurrentPage(key as any)}
                className={`px-4 py-2 rounded-lg transition-all flex items-center space-x-2 ${
                  currentPage === key 
                    ? 'bg-white/20 text-white font-medium backdrop-blur-sm' 
                    : 'text-blue-100 hover:text-white hover:bg-white/10'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon className="w-4 h-4" />
                <span>{label}</span>
              </motion.button>
            ))}
          </div>

          <div className="flex items-center space-x-4">
            <motion.div 
              className="relative"
              whileHover={{ scale: 1.1 }}
            >
              <Bell className="w-6 h-6 text-white cursor-pointer" />
              {notifications > 0 && (
                <motion.span 
                  className="absolute -top-2 -right-2 bg-yellow-400 text-blue-900 text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                >
                  {notifications}
                </motion.span>
              )}
            </motion.div>
            
            <div className="flex items-center space-x-3">
              <div className="text-right">
                <p className="text-white font-medium">{user.name}</p>
                <p className="text-blue-100 text-sm capitalize">{user.role}</p>
              </div>
              <motion.button
                onClick={() => { setUser({ role: null, name: '' }); setCurrentPage('login'); }}
                className="p-2 bg-white/20 hover:bg-white/30 text-white rounded-lg transition-all backdrop-blur-sm"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <LogOut className="w-5 h-5" />
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </motion.nav>
  );

  // Login Page
  const LoginPage = () => (
    <motion.div 
      className="min-h-screen bg-gradient-to-br from-blue-50 via-emerald-50 to-yellow-50 flex items-center justify-center p-4"
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={pageTransition}
    >
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
        <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-emerald-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse delay-1000"></div>
        <div className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-yellow-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse delay-2000"></div>
      </div>

      <motion.div 
        className="relative bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl p-8 w-full max-w-md border border-white/20"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <div className="text-center mb-8">
          <motion.div 
            className="flex items-center justify-center mb-6"
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ repeat: Infinity, duration: 4 }}
          >
            <div className="p-4 bg-gradient-to-r from-blue-600 to-emerald-600 rounded-2xl">
              <Train className="w-12 h-12 text-white" />
            </div>
          </motion.div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent mb-2">
            MetroMind AI
          </h1>
          <p className="text-gray-600 text-lg">Intelligent Train Scheduling System</p>
          <p className="text-sm text-gray-500 mt-2">Kochi Metro Rail Limited</p>
        </div>
        
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white/50 backdrop-blur-sm"
              id="nameInput"
            />
          </div>
          
          <div className="space-y-4">
            <p className="text-sm font-medium text-gray-700">Select Role</p>
            <div className="grid grid-cols-2 gap-4">
              <motion.button
                onClick={() => {
                  const name = (document.getElementById('nameInput') as HTMLInputElement).value || 'Admin User';
                  handleLogin('admin', name);
                }}
                className="p-6 border-2 border-blue-200 rounded-xl hover:border-blue-400 hover:bg-blue-50 transition-all group bg-white/50 backdrop-blur-sm"
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
              >
                <Shield className="w-8 h-8 text-blue-600 mx-auto mb-3 group-hover:scale-110 transition-transform" />
                <p className="font-bold text-gray-800 text-lg">Admin</p>
                <p className="text-sm text-gray-500">Full System Access</p>
              </motion.button>
              
              <motion.button
                onClick={() => {
                  const name = (document.getElementById('nameInput') as HTMLInputElement).value || 'Operator User';
                  handleLogin('operator', name);
                }}
                className="p-6 border-2 border-emerald-200 rounded-xl hover:border-emerald-400 hover:bg-emerald-50 transition-all group bg-white/50 backdrop-blur-sm"
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
              >
                <Activity className="w-8 h-8 text-emerald-600 mx-auto mb-3 group-hover:scale-110 transition-transform" />
                <p className="font-bold text-gray-800 text-lg">Operator</p>
                <p className="text-sm text-gray-500">Operations Control</p>
              </motion.button>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-xs text-gray-500">Powered by Advanced AI & Machine Learning</p>
        </div>
      </motion.div>
    </motion.div>
  );

  // Dashboard Page
  const DashboardPage = () => (
    <motion.div 
      className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50"
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={pageTransition}
    >
      <Navigation />
      <div className="max-w-7xl mx-auto p-6">
        {/* Header */}
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h2 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent mb-2">
            AI Control Center
          </h2>
          <p className="text-gray-600 text-lg">Real-time train scheduling and passenger flow optimization</p>
        </motion.div>

        {/* Key Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[
            { 
              title: 'Trains Running', 
              value: '24', 
              change: '+2', 
              icon: Train, 
              color: 'blue',
              gradient: 'from-blue-500 to-blue-600'
            },
            { 
              title: 'Current Load', 
              value: '1,847', 
              change: '+12%', 
              icon: Users, 
              color: 'emerald',
              gradient: 'from-emerald-500 to-emerald-600'
            },
            { 
              title: 'Energy Saved', 
              value: '32%', 
              change: '+5%', 
              icon: Zap, 
              color: 'yellow',
              gradient: 'from-yellow-500 to-yellow-600'
            },
            { 
              title: 'Cost Efficiency', 
              value: '₹2.4L', 
              change: '+18%', 
              icon: TrendingUp, 
              color: 'green',
              gradient: 'from-green-500 to-green-600'
            }
          ].map((metric, index) => (
            <motion.div
              key={index}
              className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-6 border border-white/20 hover:shadow-xl transition-all"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 bg-gradient-to-r ${metric.gradient} rounded-xl`}>
                  <metric.icon className="w-6 h-6 text-white" />
                </div>
                <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium">
                  {metric.change}
                </span>
              </div>
              <p className="text-sm text-gray-600 mb-1">{metric.title}</p>
              <p className="text-3xl font-bold text-gray-800">{metric.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Passenger Demand Chart */}
          <motion.div 
            className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-6 border border-white/20"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-800">AI Passenger Demand Prediction</h3>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-gray-600">Live</span>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={liveData.slice(0, 12)}>
                <defs>
                  <linearGradient id="colorPassengers" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.1}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="time" stroke="#6B7280" />
                <YAxis stroke="#6B7280" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(255, 255, 255, 0.9)', 
                    backdropFilter: 'blur(10px)',
                    border: 'none',
                    borderRadius: '12px',
                    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)'
                  }} 
                />
                <Area 
                  type="monotone" 
                  dataKey="passengers" 
                  stroke="#3B82F6" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorPassengers)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Energy Efficiency Gauge */}
          <motion.div 
            className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-6 border border-white/20"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h3 className="text-xl font-bold text-gray-800 mb-6">Energy Efficiency Today</h3>
            <div className="flex items-center justify-center">
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={energySavingsData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {energySavingsData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-emerald-600">32%</p>
              <p className="text-gray-600">Energy Saved vs Manual</p>
            </div>
          </motion.div>
        </div>

        {/* Live Schedule and Alerts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* AI Generated Schedule */}
          <motion.div 
            className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-6 border border-white/20"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <h3 className="text-xl font-bold text-gray-800 mb-6">AI-Generated Schedule</h3>
            <div className="space-y-3 max-h-80 overflow-y-auto">
              {liveData.slice(0, 8).map((schedule, index) => (
                <motion.div 
                  key={index}
                  className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-blue-50 rounded-xl border border-gray-100"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + index * 0.05 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex items-center space-x-4">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <Train className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <span className="font-bold text-gray-800">{schedule.time}</span>
                      <p className="text-sm text-gray-600">{schedule.passengers} passengers</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-lg font-bold text-blue-600">{schedule.trains}</span>
                    <span className="text-sm text-gray-600">trains</span>
                    <div className={`w-3 h-3 rounded-full ${
                      schedule.passengers > 1800 ? 'bg-red-400' : 
                      schedule.passengers > 1200 ? 'bg-yellow-400' : 'bg-green-400'
                    }`}></div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Live Alerts */}
          <motion.div 
            className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-6 border border-white/20"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
              <AlertTriangle className="w-6 h-6 text-orange-500 mr-2" />
              Live AI Alerts
            </h3>
            <div className="space-y-4">
              {[
                { 
                  type: 'warning', 
                  title: 'High demand expected at 6 PM', 
                  desc: 'MG Road Station - Consider adding 2 extra trains',
                  color: 'orange',
                  icon: '⚠️'
                },
                { 
                  type: 'success', 
                  title: 'Optimal scheduling active', 
                  desc: 'Energy consumption reduced by 15% today',
                  color: 'emerald',
                  icon: '✅'
                },
                { 
                  type: 'info', 
                  title: 'Weather alert: Light rain expected', 
                  desc: 'Passenger surge likely at covered stations',
                  color: 'blue',
                  icon: '🌧️'
                },
                { 
                  type: 'success', 
                  title: 'AI optimization complete', 
                  desc: 'Schedule updated for next 4 hours',
                  color: 'green',
                  icon: '🤖'
                }
              ].map((alert, index) => (
                <motion.div 
                  key={index}
                  className={`p-4 bg-${alert.color}-50 border-l-4 border-${alert.color}-400 rounded-lg`}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex items-start space-x-3">
                    <span className="text-lg">{alert.icon}</span>
                    <div>
                      <p className={`text-sm font-bold text-${alert.color}-800`}>{alert.title}</p>
                      <p className={`text-xs text-${alert.color}-600 mt-1`}>{alert.desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* What-if Simulation */}
        <motion.div 
          className="bg-gradient-to-r from-blue-600 to-emerald-600 rounded-2xl shadow-lg p-6 text-white"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <h3 className="text-2xl font-bold mb-4">What-if AI Simulation</h3>
          <p className="text-blue-100 mb-6">Test different scenarios and see AI predictions in real-time</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {[
              { key: 'festival', label: '🎉 Festival Day', desc: 'Increased passenger load by 40%' },
              { key: 'rain', label: '🌧️ Heavy Rain', desc: 'Weather-based demand surge' },
              { key: 'maintenance', label: '🔧 Track Maintenance', desc: 'Reduced capacity scenario' }
            ].map((sim) => (
              <motion.button
                key={sim.key}
                onClick={() => handleSimulation(sim.key)}
                className="p-4 bg-white/20 backdrop-blur-sm rounded-xl hover:bg-white/30 transition-all text-left"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <p className="font-bold text-lg">{sim.label}</p>
                <p className="text-sm text-blue-100">{sim.desc}</p>
              </motion.button>
            ))}
          </div>

          {simulationActive && (
            <motion.div 
              className="p-6 bg-white/20 backdrop-blur-sm rounded-xl border border-white/20"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <div className="flex items-center space-x-3 mb-4">
                <motion.div 
                  className="w-6 h-6 border-2 border-white border-t-transparent rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                />
                <p className="text-lg font-bold">Running {selectedSimulation} simulation...</p>
              </div>
              <p className="text-blue-100">AI is calculating optimal train schedules and resource allocation...</p>
              <div className="mt-4 bg-white/10 rounded-full h-2">
                <motion.div 
                  className="bg-yellow-400 h-2 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 3 }}
                />
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </motion.div>
  );

  // Simulation Page
  const SimulationPage = () => (
    <motion.div 
      className="min-h-screen bg-gradient-to-br from-gray-50 to-emerald-50"
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={pageTransition}
    >
      <Navigation />
      <div className="max-w-7xl mx-auto p-6">
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2 className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent mb-2">
            Schedule Simulation
          </h2>
          <p className="text-gray-600 text-lg">AI-powered train scheduling for various scenarios</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
          {/* Input Panel */}
          <motion.div 
            className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-6 border border-white/20"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h3 className="text-xl font-bold text-gray-800 mb-6">Simulation Parameters</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                <input
                  type="date"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-white/50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Time Range</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-white/50">
                  <option>Peak Hours (7-9 AM, 5-7 PM)</option>
                  <option>Off-Peak Hours</option>
                  <option>Full Day</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Event Type</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-white/50">
                  <option>Normal Day</option>
                  <option>Festival/Holiday</option>
                  <option>Rain/Weather</option>
                  <option>Sports Event</option>
                  <option>Strike/Disruption</option>
                </select>
              </div>
              <motion.button 
                className="w-full bg-gradient-to-r from-emerald-600 to-blue-600 hover:from-emerald-700 hover:to-blue-700 text-white font-bold py-3 px-4 rounded-lg transition-all"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Generate AI Schedule
              </motion.button>
            </div>
          </motion.div>

          {/* Timeline Visualization */}
          <motion.div 
            className="lg:col-span-3 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-6 border border-white/20"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-xl font-bold text-gray-800 mb-6">AI-Generated Timeline</h3>
            <div className="space-y-4">
              {liveData.slice(0, 8).map((time, index) => (
                <motion.div 
                  key={index}
                  className="flex items-center space-x-4"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.05 }}
                >
                  <div className="w-20 text-sm font-bold text-gray-600">{time.time}</div>
                  <div className="flex-1 bg-gray-200 rounded-full h-8 relative overflow-hidden">
                    <motion.div
                      className={`absolute inset-0 rounded-full ${
                        time.passengers > 1800 ? 'bg-gradient-to-r from-red-400 to-red-500' :
                        time.passengers > 1200 ? 'bg-gradient-to-r from-yellow-400 to-yellow-500' :
                        'bg-gradient-to-r from-green-400 to-green-500'
                      }`}
                      initial={{ width: 0 }}
                      animate={{ width: `${(time.passengers / 2500) * 100}%` }}
                      transition={{ delay: 0.5 + index * 0.1, duration: 1 }}
                    />
                    <div className="absolute inset-0 flex items-center px-3">
                      <div className="flex space-x-1">
                        {Array.from({ length: time.trains }).slice(0, 6).map((_, trainIndex) => (
                          <motion.div
                            key={trainIndex}
                            className="w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-sm"
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.7 + trainIndex * 0.1 }}
                          >
                            <Train className="w-3 h-3 text-gray-600" />
                          </motion.div>
                        ))}
                        {time.trains > 6 && (
                          <div className="w-6 h-6 bg-gray-600 rounded-full flex items-center justify-center text-xs text-white font-bold">
                            +{time.trains - 6}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="w-24 text-right">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      time.passengers > 1800 ? 'bg-red-100 text-red-700' :
                      time.passengers > 1200 ? 'bg-yellow-100 text-yellow-700' :
                      'bg-green-100 text-green-700'
                    }`}>
                      {time.passengers > 1800 ? 'Very High' :
                       time.passengers > 1200 ? 'High' : 'Normal'}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Legend */}
            <div className="mt-8 flex flex-wrap gap-6">
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                <span className="text-sm text-gray-600">Normal Crowd</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
                <span className="text-sm text-gray-600">High Crowd</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-red-500 rounded-full"></div>
                <span className="text-sm text-gray-600">Very High Crowd</span>
              </div>
              <div className="flex items-center space-x-2">
                <Train className="w-4 h-4 text-gray-600" />
                <span className="text-sm text-gray-600">AI-Scheduled Trains</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Results Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[
            { title: 'Crowd Reduction', value: '25%', desc: 'Peak hour crowding reduced', icon: Users, color: 'emerald' },
            { title: 'Wait Time', value: '3.2 min', desc: 'Average waiting time', icon: Clock, color: 'blue' },
            { title: 'Energy Saved', value: '18%', desc: 'Compared to manual scheduling', icon: Leaf, color: 'green' },
            { title: 'Cost Efficiency', value: '₹1.8L', desc: 'Monthly savings projected', icon: TrendingUp, color: 'yellow' }
          ].map((result, index) => (
            <motion.div
              key={index}
              className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-6 border border-white/20"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <div className="flex items-center space-x-4 mb-4">
                <div className={`p-3 bg-${result.color}-100 rounded-xl`}>
                  <result.icon className={`w-6 h-6 text-${result.color}-600`} />
                </div>
                <h4 className="font-bold text-gray-800">{result.title}</h4>
              </div>
              <p className="text-3xl font-bold text-gray-800 mb-2">{result.value}</p>
              <p className="text-sm text-gray-600">{result.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Station Crowd Heatmap */}
        <motion.div 
          className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-6 border border-white/20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <h3 className="text-xl font-bold text-gray-800 mb-6">Station Crowd Heatmap</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {stationCrowdData.map((station, index) => (
              <motion.div
                key={index}
                className="p-4 rounded-xl border-2 transition-all"
                style={{ 
                  borderColor: station.color,
                  backgroundColor: `${station.color}20`
                }}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.9 + index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-bold text-gray-800">{station.station}</h4>
                  <div 
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: station.color }}
                  />
                </div>
                <p className="text-2xl font-bold" style={{ color: station.color }}>
                  {station.crowd}%
                </p>
                <p className="text-sm text-gray-600">{station.status} Crowd</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );

  // Analytics Page
  const AnalyticsPage = () => (
    <motion.div 
      className="min-h-screen bg-gradient-to-br from-gray-50 to-yellow-50"
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={pageTransition}
    >
      <Navigation />
      <div className="max-w-7xl mx-auto p-6">
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2 className="text-4xl font-bold bg-gradient-to-r from-yellow-600 to-blue-600 bg-clip-text text-transparent mb-2">
            Reports & Analytics
          </h2>
          <p className="text-gray-600 text-lg">AI performance insights and efficiency comparisons</p>
        </motion.div>

        {/* Performance Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[
            { title: 'Avg Wait Time', value: '2.8 min', change: '-15%', icon: Clock, color: 'blue' },
            { title: 'Energy Usage', value: '1.2M kWh', change: '-32%', icon: Zap, color: 'green' },
            { title: 'On-time Performance', value: '94%', change: '+18%', icon: TrendingUp, color: 'emerald' },
            { title: 'User Satisfaction', value: '4.8/5', change: '+12%', icon: Star, color: 'yellow' }
          ].map((metric, index) => (
            <motion.div
              key={index}
              className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-6 border border-white/20"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 bg-${metric.color}-100 rounded-xl`}>
                  <metric.icon className={`w-6 h-6 text-${metric.color}-600`} />
                </div>
                <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium">
                  {metric.change}
                </span>
              </div>
              <p className="text-3xl font-bold text-gray-800 mb-1">{metric.value}</p>
              <p className="text-sm text-gray-600">{metric.title}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Weekly Performance Comparison */}
          <motion.div 
            className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-6 border border-white/20"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-xl font-bold text-gray-800 mb-6">AI vs Manual Scheduling</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={weeklyComparisonData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="day" stroke="#6B7280" />
                <YAxis stroke="#6B7280" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(255, 255, 255, 0.9)', 
                    backdropFilter: 'blur(10px)',
                    border: 'none',
                    borderRadius: '12px',
                    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)'
                  }} 
                />
                <Legend />
                <Bar dataKey="aiEfficiency" fill="#3B82F6" name="AI Efficiency %" radius={[4, 4, 0, 0]} />
                <Bar dataKey="manualEfficiency" fill="#9CA3AF" name="Manual Efficiency %" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Cost Savings Breakdown */}
          <motion.div 
            className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-6 border border-white/20"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h3 className="text-xl font-bold text-gray-800 mb-6">Monthly Savings Breakdown</h3>
            <div className="text-center mb-6">
              <motion.p 
                className="text-4xl font-bold text-emerald-600"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.5, type: "spring" }}
              >
                ₹2.4L
              </motion.p>
              <p className="text-gray-600">Total Monthly Savings</p>
            </div>
            <div className="space-y-4">
              {[
                { category: 'Energy Costs', amount: '₹1.5L', percentage: '-32%', color: 'emerald' },
                { category: 'Operational Costs', amount: '₹60K', percentage: '-18%', color: 'blue' },
                { category: 'Maintenance', amount: '₹30K', percentage: '-12%', color: 'yellow' }
              ].map((item, index) => (
                <motion.div 
                  key={index}
                  className="flex justify-between items-center p-4 bg-gray-50 rounded-xl"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-4 h-4 bg-${item.color}-400 rounded-full`}></div>
                    <div>
                      <p className="font-medium text-gray-800">{item.category}</p>
                      <p className="text-sm text-gray-600">{item.amount} saved</p>
                    </div>
                  </div>
                  <p className={`font-bold text-${item.color}-600`}>{item.percentage}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Passenger Satisfaction Gauge */}
        <motion.div 
          className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-6 border border-white/20 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h3 className="text-xl font-bold text-gray-800 mb-6">Passenger Satisfaction Score</h3>
          <div className="flex items-center justify-center">
            <ResponsiveContainer width="100%" height={250}>
              <RadialBarChart cx="50%" cy="50%" innerRadius="60%" outerRadius="90%" data={[{ value: 85 }]}>
                <RadialBar
                  minAngle={15}
                  label={{ position: 'insideStart', fill: '#fff' }}
                  background
                  clockWise
                  dataKey="value"
                  fill="#10B981"
                />
              </RadialBarChart>
            </ResponsiveContainer>
          </div>
          <div className="text-center">
            <p className="text-4xl font-bold text-emerald-600">85%</p>
            <p className="text-gray-600">Happy Passengers</p>
            <p className="text-sm text-gray-500 mt-2">Based on 2,847 survey responses</p>
          </div>
        </motion.div>

        {/* Detailed Performance Table */}
        <motion.div 
          className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-xl font-bold text-gray-800">Detailed Station Performance</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-gray-50 to-blue-50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-700">Station</th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-700">Avg Wait Time</th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-700">Crowd Level</th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-700">Energy Efficiency</th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-700">Satisfaction</th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-700">AI Impact</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {[
                  { station: 'MG Road', wait: '2.5 min', crowd: 'High', efficiency: '92%', satisfaction: '4.7', impact: '+15%' },
                  { station: 'Lulu Mall', wait: '3.1 min', crowd: 'Very High', efficiency: '89%', satisfaction: '4.6', impact: '+22%' },
                  { station: 'Kaloor', wait: '2.8 min', crowd: 'Medium', efficiency: '94%', satisfaction: '4.8', impact: '+18%' },
                  { station: 'JLN Stadium', wait: '2.2 min', crowd: 'Low', efficiency: '96%', satisfaction: '4.9', impact: '+12%' },
                  { station: 'Palarivattom', wait: '2.9 min', crowd: 'Medium', efficiency: '91%', satisfaction: '4.7', impact: '+16%' },
                  { station: 'Edapally', wait: '2.6 min', crowd: 'Medium', efficiency: '93%', satisfaction: '4.8', impact: '+14%' }
                ].map((row, index) => (
                  <motion.tr 
                    key={index}
                    className="hover:bg-blue-50 transition-colors"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + index * 0.05 }}
                  >
                    <td className="px-6 py-4 font-bold text-gray-800">{row.station}</td>
                    <td className="px-6 py-4 text-gray-600">{row.wait}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 text-xs rounded-full font-medium ${
                        row.crowd === 'Very High' ? 'bg-red-100 text-red-700' :
                        row.crowd === 'High' ? 'bg-orange-100 text-orange-700' :
                        row.crowd === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-green-100 text-green-700'
                      }`}>
                        {row.crowd}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-emerald-600 font-bold">{row.efficiency}</td>
                    <td className="px-6 py-4 text-blue-600 font-bold">{row.satisfaction}/5</td>
                    <td className="px-6 py-4 text-green-600 font-bold">{row.impact}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );

  // Passenger App Mockup
  const PassengerApp = () => (
    <motion.div 
      className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50"
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={pageTransition}
    >
      <Navigation />
      <div className="max-w-6xl mx-auto p-6">
        <motion.div 
          className="mb-8 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent mb-2">
            Passenger Mobile App
          </h2>
          <p className="text-gray-600 text-lg">Smart travel companion for metro passengers</p>
        </motion.div>

        {/* Mobile Mockup */}
        <div className="flex justify-center">
          <motion.div 
            className="relative"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            {/* Phone Frame */}
            <div className="bg-gray-900 rounded-[3rem] p-3 shadow-2xl" style={{ width: '375px', height: '812px' }}>
              <div className="bg-white rounded-[2.5rem] h-full overflow-hidden relative">
                {/* Status Bar */}
                <div className="flex justify-between items-center p-4 bg-gradient-to-r from-blue-600 to-emerald-600 text-white">
                  <div className="flex items-center space-x-2">
                    <Train className="w-6 h-6" />
                    <span className="font-bold">MetroMind</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Signal className="w-4 h-4" />
                    <Wifi className="w-4 h-4" />
                    <Battery className="w-4 h-4" />
                    <span className="text-sm">9:41 AM</span>
                  </div>
                </div>

                {/* App Content */}
                <div className="p-4 space-y-4 h-full overflow-y-auto">
                  {/* Current Location */}
                  <motion.div 
                    className="bg-gradient-to-r from-blue-50 to-emerald-50 rounded-2xl p-4 border border-blue-200"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <MapPin className="w-5 h-5 text-blue-600" />
                      </div>
                      <span className="font-bold text-gray-800">Current Station</span>
                    </div>
                    <p className="text-xl font-bold text-blue-600">MG Road Metro Station</p>
                    <p className="text-sm text-gray-600">Platform 1 - Towards Aluva</p>
                  </motion.div>

                  {/* Next Train */}
                  <motion.div 
                    className="bg-white rounded-2xl shadow-lg p-4 border border-gray-100"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <h3 className="font-bold text-gray-800 mb-4">Next Train Arrival</h3>
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <motion.p 
                          className="text-3xl font-bold text-emerald-600"
                          animate={{ scale: [1, 1.1, 1] }}
                          transition={{ repeat: Infinity, duration: 2 }}
                        >
                          2 min
                        </motion.p>
                        <p className="text-sm text-gray-600">To Aluva</p>
                      </div>
                      <div className="text-center">
                        <motion.div 
                          className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center"
                          animate={{ rotate: [0, 360] }}
                          transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
                        >
                          <Train className="w-8 h-8 text-emerald-600" />
                        </motion.div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-2">
                        <motion.div 
                          className="bg-emerald-500 h-2 rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: '75%' }}
                          transition={{ duration: 2 }}
                        />
                      </div>
                      <span className="text-xs text-gray-600">Arriving</span>
                    </div>
                  </motion.div>

                  {/* Crowd Indicator */}
                  <motion.div 
                    className="bg-white rounded-2xl shadow-lg p-4 border border-gray-100"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                  >
                    <h3 className="font-bold text-gray-800 mb-4">Current Crowd Level</h3>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <motion.div 
                          className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center"
                          animate={{ scale: [1, 1.1, 1] }}
                          transition={{ repeat: Infinity, duration: 2 }}
                        >
                          <Users className="w-6 h-6 text-yellow-600" />
                        </motion.div>
                        <div>
                          <p className="font-bold text-yellow-600">Medium</p>
                          <p className="text-sm text-gray-600">60% capacity</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-600">Wait for next train?</p>
                        <p className="text-xs text-emerald-600 font-medium">Lower crowd in 5 min</p>
                      </div>
                    </div>
                  </motion.div>

                  {/* AI Travel Suggestions */}
                  <motion.div 
                    className="bg-white rounded-2xl shadow-lg p-4 border border-gray-100"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                  >
                    <h3 className="font-bold text-gray-800 mb-4">🤖 AI Travel Suggestions</h3>
                    <div className="space-y-3">
                      <motion.div 
                        className="flex items-center space-x-3 p-3 bg-emerald-50 rounded-xl border border-emerald-200"
                        whileHover={{ scale: 1.02 }}
                      >
                        <Clock className="w-5 h-5 text-emerald-600" />
                        <div>
                          <p className="text-sm font-bold text-emerald-700">Best Time to Travel</p>
                          <p className="text-xs text-emerald-600">10:30 AM - Lowest crowd expected</p>
                        </div>
                      </motion.div>
                      <motion.div 
                        className="flex items-center space-x-3 p-3 bg-blue-50 rounded-xl border border-blue-200"
                        whileHover={{ scale: 1.02 }}
                      >
                        <Navigation className="w-5 h-5 text-blue-600" />
                        <div>
                          <p className="text-sm font-bold text-blue-700">Alternative Route</p>
                          <p className="text-xs text-blue-600">Take bus to Kaloor, then metro (15% faster)</p>
                        </div>
                      </motion.div>
                    </div>
                  </motion.div>

                  {/* Reward Points */}
                  <motion.div 
                    className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-4 border border-purple-200"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-bold text-gray-800">Reward Points</h3>
                        <motion.p 
                          className="text-3xl font-bold text-purple-600"
                          animate={{ scale: [1, 1.05, 1] }}
                          transition={{ repeat: Infinity, duration: 3 }}
                        >
                          1,250
                        </motion.p>
                        <p className="text-sm text-gray-600">Travel off-peak for bonus points!</p>
                      </div>
                      <motion.div
                        animate={{ rotate: [0, 10, -10, 0] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                      >
                        <Star className="w-10 h-10 text-purple-600" />
                      </motion.div>
                    </div>
                  </motion.div>

                  {/* Quick Actions */}
                  <div className="grid grid-cols-2 gap-3 pb-4">
                    <motion.button 
                      className="bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-700 hover:to-emerald-700 text-white font-bold py-4 px-4 rounded-xl transition-all"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      🎫 Buy Ticket
                    </motion.button>
                    <motion.button 
                      className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold py-4 px-4 rounded-xl transition-all"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      🗺️ Route Map
                    </motion.button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );

  // Render current page with AnimatePresence for smooth transitions
  if (user.role === null) {
    return (
      <AnimatePresence mode="wait">
        <LoginPage />
      </AnimatePresence>
    );
  }

  return (
    <AnimatePresence mode="wait">
      {currentPage === 'dashboard' && <DashboardPage />}
      {currentPage === 'simulation' && <SimulationPage />}
      {currentPage === 'analytics' && <AnalyticsPage />}
      {currentPage === 'passenger' && <PassengerApp />}
    </AnimatePresence>
  );
}

export default App;