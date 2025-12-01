import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, Legend 
} from 'recharts';
import { toast } from 'sonner';

// 定义类型
interface TransportData {
  id: string;
  category: string;
  currentTemp: number;
  currentHumidity: number;
  estimatedArrival: string;
  riskLevel: 'low' | 'medium' | 'high';
  vehicleId: string;
  origin: string;
  destination: string;
  status: 'in-transit' | 'delayed' | 'completed' | 'alert';
}

interface AlertData {
  id: string;
  level: 'red' | 'orange' | 'yellow' | 'green';
  message: string;
  timestamp: string;
  vehicleId: string;
  category: string;
}

// 生成模拟数据
const generateMockTransportData = (): TransportData[] => {
  const categories = ['水果', '蔬菜', '海鲜', '生肉', '奶制品', '鲜花', '粮食'];
  const riskLevels: Array<'low' | 'medium' | 'high'> = ['low', 'medium', 'high'];
  const statuses: Array<'in-transit' | 'delayed' | 'completed' | 'alert'> = ['in-transit', 'delayed', 'completed', 'alert'];
  
  return Array.from({ length: 10 }, (_, index) => ({
    id: `trans_${index + 1}`,
    category: categories[Math.floor(Math.random() * categories.length)],
    currentTemp: Math.floor(Math.random() * 20) - 5, // -5°C to 15°C
    currentHumidity: Math.floor(Math.random() * 40) + 60, // 60% to 100%
    estimatedArrival: new Date(Date.now() + Math.random() * 86400000).toISOString(), // Now to 1 day later
    riskLevel: riskLevels[Math.floor(Math.random() * riskLevels.length)],
    vehicleId: `TRK-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
    origin: `出发地${index + 1}`,
    destination: `目的地${index + 1}`,
    status: statuses[Math.floor(Math.random() * statuses.length)]
  }));
};

// 生成模拟报警数据
const generateMockAlertData = (): AlertData[] => {
  const alerts = [
    { level: 'red', message: '高风险：预计40%损耗，建议临时补冷+就近中转' },
    { level: 'orange', message: '中高风险：温度逐步上升，请立即降低车厢温度1°C并检查通风' },
    { level: 'yellow', message: '警告：湿度低于建议值，请检查加湿器工作状态' },
    { level: 'green', message: '安全：按既定参数执行' }
  ];
  
  const categories = ['水果', '蔬菜', '海鲜', '生肉', '奶制品', '鲜花', '粮食'];
  
  return Array.from({ length: 5 }, (_, index) => ({
    id: `alert_${index + 1}`,
    ...alerts[Math.floor(Math.random() * alerts.length)],
    timestamp: new Date(Date.now() - Math.random() * 3600000).toISOString(), // Within the last hour
    vehicleId: `TRK-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
    category: categories[Math.floor(Math.random() * categories.length)]
  }));
};

// 生成图表数据
const generateChartData = (hours: number, min: number, max: number) => {
  return Array.from({ length: hours }, (_, i) => ({
    time: `${i}h`,
    value: min + Math.random() * (max - min)
  }));
};

// 生成统计数据
const generateStatsData = () => {
  return [
    { name: '运输中', value: 15 },
    { name: '已完成', value: 48 },
    { name: '延误', value: 3 },
    { name: '报警', value: 2 }
  ];
};

export default function MonitoringPage() {
  const [transportData, setTransportData] = useState<TransportData[]>([]);
  const [alertData, setAlertData] = useState<AlertData[]>([]);
  const [selectedTransport, setSelectedTransport] = useState<TransportData | null>(null);
  const [tempChartData, setTempChartData] = useState<any[]>([]);
  const [humidityChartData, setHumidityChartData] = useState<any[]>([]);
  const [vibrationChartData, setVibrationChartData] = useState<any[]>([]);
  const [statsData, setStatsData] = useState<any[]>([]);
  const [currentTime, setCurrentTime] = useState(new Date());
  
  // 初始化数据
  useEffect(() => {
    setTransportData(generateMockTransportData());
    setAlertData(generateMockAlertData());
    setTempChartData(generateChartData(24, -2, 8));
    setHumidityChartData(generateChartData(24, 80, 95));
    setVibrationChartData(generateChartData(24, 0, 5));
    setStatsData(generateStatsData());
    
    // 更新时间
    const timeInterval = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);
    
    // 模拟数据更新
    const dataInterval = setInterval(() => {
      setTransportData(prev => 
        prev.map(item => ({
          ...item,
          currentTemp: item.currentTemp + (Math.random() - 0.5) * 2,
          currentHumidity: item.currentHumidity + (Math.random() - 0.5) * 4
        }))
      );
    }, 10000);
    
    return () => {
      clearInterval(timeInterval);
      clearInterval(dataInterval);
    };
  }, []);
  
  // 获取风险等级样式
  const getRiskLevelStyle = (level: string) => {
    switch (level) {
      case 'high':
        return { bg: 'bg-red-100', text: 'text-red-700', border: 'border-red-200' };
      case 'medium':
        return { bg: 'bg-orange-100', text: 'text-orange-700', border: 'border-orange-200' };
      case 'low':
        return { bg: 'bg-green-100', text: 'text-green-700', border: 'border-green-200' };
      default:
        return { bg: 'bg-gray-100', text: 'text-gray-700', border: 'border-gray-200' };
    }
  };
  
  // 获取状态样式
  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'in-transit':
        return { bg: 'bg-blue-100', text: 'text-blue-700', icon: 'fa-truck-moving' };
      case 'delayed':
        return { bg: 'bg-yellow-100', text: 'text-yellow-700', icon: 'fa-clock' };
      case 'completed':
        return { bg: 'bg-green-100', text: 'text-green-700', icon: 'fa-check-circle' };
      case 'alert':
        return { bg: 'bg-red-100', text: 'text-red-700', icon: 'fa-exclamation-triangle' };
      default:
        return { bg: 'bg-gray-100', text: 'text-gray-700', icon: 'fa-question-circle' };
    }
  };
  
  // 获取报警等级样式
  const getAlertLevelStyle = (level: string) => {
    switch (level) {
      case 'red':
        return { bg: 'bg-red-100', border: 'border-red-200', text: 'text-red-700', icon: 'fa-times-circle' };
      case 'orange':
        return { bg: 'bg-orange-100', border: 'border-orange-200', text: 'text-orange-700', icon: 'fa-exclamation-circle' };
      case 'yellow':
        return { bg: 'bg-yellow-100', border: 'border-yellow-200', text: 'text-yellow-700', icon: 'fa-exclamation-triangle' };
      case 'green':
        return { bg: 'bg-green-100', border: 'border-green-200', text: 'text-green-700', icon: 'fa-check-circle' };
      default:
        return { bg: 'bg-gray-100', border: 'border-gray-200', text: 'text-gray-700', icon: 'fa-info-circle' };
    }
  };
  
  // 格式化时间
  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString('zh-CN', {
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  };
  
  // 处理车辆选择
  const handleSelectTransport = (transport: TransportData) => {
    setSelectedTransport(transport);
    
    // 生成新的图表数据
    setTempChartData(generateChartData(24, transport.currentTemp - 3, transport.currentTemp + 3));
    setHumidityChartData(generateChartData(24, transport.currentHumidity - 10, transport.currentHumidity + 10));
    setVibrationChartData(generateChartData(24, 0, 5));
  };
  
  // 处理关闭单车视图
  const handleCloseVehicleView = () => {
    setSelectedTransport(null);
  };
  
  // 处理解除报警
  const handleResolveAlert = (alertId: string) => {
    setAlertData(prev => prev.filter(alert => alert.id !== alertId));
    toast.success('报警已解除');
  };
  
  // 处理发送指令
  const handleSendCommand = (vehicleId: string, command: string) => {
    toast.success(`已向${vehicleId}发送${command}指令`);
  };
  
  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'];
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-blue-950 pt-24 pb-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* 页面标题 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-10"
        >
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2 text-gray-800 dark:text-white">监控与执行中心</h1>
              <p className="text-lg text-gray-600 dark:text-gray-300">实时监控运输状态，及时处理异常情况</p>
            </div>
            <div className="mt-4 md:mt-0 flex items-center text-gray-600 dark:text-gray-300">
              <i className="fas fa-clock mr-2"></i>
              <span>{currentTime.toLocaleString('zh-CN')}</span>
            </div>
          </div>
        </motion.div>
        
        {!selectedTransport ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* 统计卡片 */}
            <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {[
                { title: '在途运输', value: statsData.find(s => s.name === '运输中')?.value || 0, icon: 'fa-truck-moving', color: 'from-blue-500 to-blue-600' },
                { title: '今日完成', value: statsData.find(s => s.name === '已完成')?.value || 0, icon: 'fa-check-circle', color: 'from-green-500 to-green-600' },
                { title: '当前报警', value: statsData.find(s => s.name === '报警')?.value || 0, icon: 'fa-exclamation-triangle', color: 'from-red-500 to-red-600' },
                { title: '平均损耗率', value: '8.2%', icon: 'fa-percentage', color: 'from-purple-500 to-purple-600' },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden"
                >
                  <div className={`h-2 bg-gradient-to-r ${stat.color}`}></div>
                  <div className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-600 dark:text-gray-400 text-sm">{stat.title}</p>
                        <h3 className="text-3xl font-bold text-gray-800 dark:text-white mt-1">{stat.value}</h3>
                      </div>
                      <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${stat.color} flex items-center justify-center text-white`}>
                        <i className={`fas ${stat.icon} text-xl`}></i>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            
            {/* 运输列表 */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-8"
              >
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold text-gray-800 dark:text-white">
                    <i className="fas fa-list-ul mr-2 text-blue-500"></i>实时运输列表
                  </h2>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="搜索车辆或品类..."
                      className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-800 dark:text-white text-sm"
                    />
                    <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                  </div>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700"><thead>
                      <tr>
                        <th className="px-4 py-3 bg-gray-50 dark:bg-gray-700 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">车辆ID</th>
                        <th className="px-4 py-3 bg-gray-50 dark:bg-gray-700 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">品类</th>
                        <th className="px-4 py-3 bg-gray-50 dark:bg-gray-700 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">当前温度</th>
                        <th className="px-4 py-3 bg-gray-50 dark:bg-gray-700 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">当前湿度</th>
                        <th className="px-4 py-3 bg-gray-50 dark:bg-gray-700 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">预计到达</th>
                        <th className="px-4 py-3 bg-gray-50 dark:bg-gray-700 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">风险等级</th>
                        <th className="px-4 py-3 bg-gray-50 dark:bg-gray-700 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">状态</th>
                        <th className="px-4 py-3 bg-gray-50 dark:bg-gray-700 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">操作</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                      {transportData.map((transport, index) => (
                        <motion.tr
                          key={transport.id}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.3, delay: index * 0.05 }}
                          className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-150 cursor-pointer"
                          onClick={() => handleSelectTransport(transport)}
                        >
                          <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-800 dark:text-white">{transport.vehicleId}</td>
                          <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">{transport.category}</td>
                          <td className="px-4 py-3 whitespace-nowrap text-sm text-blue-600 dark:text-blue-400 font-medium">{transport.currentTemp.toFixed(1)}°C</td>
                          <td className="px-4 py-3 whitespace-nowrap text-sm text-green-600 dark:text-green-400 font-medium">{transport.currentHumidity.toFixed(0)}%</td>
                          <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">{formatTime(transport.estimatedArrival)}</td>
                          <td className="px-4 py-3 whitespace-nowrap">
                            <span className={`px-2 py-1 text-xs font-medium rounded-full ${getRiskLevelStyle(transport.riskLevel).bg} ${getRiskLevelStyle(transport.riskLevel).text} ${getRiskLevelStyle(transport.riskLevel).border} border`}>
                              {transport.riskLevel === 'high' ? '高风险' : transport.riskLevel === 'medium' ? '中风险' : '低风险'}
                            </span>
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap">
                            <span className={`px-2 py-1 text-xs font-medium rounded-full flex items-center ${getStatusStyle(transport.status).bg} ${getStatusStyle(transport.status).text}`}>
                              <i className={`fas ${getStatusStyle(transport.status).icon} mr-1`}></i>
                              {transport.status === 'in-transit' ? '运输中' : transport.status === 'delayed' ? '延误' : transport.status === 'completed' ? '已完成' : '报警'}
                            </span>
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap text-right text-sm">
                            <button 
                              onClick={(e) => {
                                e.stopPropagation();
                                handleSelectTransport(transport);
                              }}
                              className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300"
                            >
                              查看详情
                            </button>
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
              
              {/* 图表分析 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
              >
                <h2 className="text-xl font-bold mb-6 text-gray-800 dark:text-white">
                  <i className="fas fa-chart-pie mr-2 text-blue-500"></i>运输数据分析
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* 运输状态饼图 */}
                  <div>
                    <h3 className="text-lg font-semibold mb-4 text-gray-700 dark:text-gray-300">运输状态分布</h3>
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={statsData}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            outerRadius={80}
                            fill="#8884d8"
                            dataKey="value"
                            label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                          >
                            {statsData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                          </Pie>
                          <Tooltip />
                          <Legend />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                  
                  {/* 品类分布图 */}
                  <div>
                    <h3 className="text-lg font-semibold mb-4 text-gray-700 dark:text-gray-300">运输品类分布</h3>
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                          data={[
                            { name: '水果', value: 25 },
                            { name: '蔬菜', value: 30 },
                            { name: '海鲜', value: 15 },
                            { name: '肉类', value: 12 },
                            { name: '其他', value: 18 }
                          ]}
                          margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                        >
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="name" />
                          <YAxis />
                          <Tooltip />
                          <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
            
            {/* 报警中心 */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
              >
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold text-gray-800 dark:text-white">
                    <i className="fas fa-bell mr-2 text-red-500"></i>报警中心
                  </h2>
                  <span className="px-2 py-1 bg-red-100 text-red-700 text-xs font-medium rounded-full">
                    {alertData.filter(a => a.level === 'red' || a.level === 'orange').length} 个紧急报警
                  </span>
                </div>
                
                <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
                  {alertData.map((alert, index) => (
                    <motion.div
                      key={alert.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className={`p-4 rounded-lg border ${getAlertLevelStyle(alert.level).bg} ${getAlertLevelStyle(alert.level).border} relative`}
                      style={{ 
                        animation: alert.level === 'red' ? 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite' : 'none'
                      }}
                    >
                      {alert.level === 'red' && (
                        <motion.div 
                          animate={{ 
                            scale: [1, 1.1, 1],
                            opacity: [0.7, 1, 0.7]
                          }} 
                          transition={{ 
                            duration: 2, 
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                          className="absolute -right-1 -top-1 w-4 h-4 bg-red-500 rounded-full"
                        ></motion.div>
                      )}
                      
                      <div className="flex">
                        <div className={`w-10 h-10 rounded-full ${getAlertLevelStyle(alert.level).bg} flex items-center justify-center mr-3 flex-shrink-0`}>
                          <i className={`fas ${getAlertLevelStyle(alert.level).icon} ${getAlertLevelStyle(alert.level).text} text-xl`}></i>
                        </div>
                        <div className="flex-1">
                          <div className="flex justify-between items-start">
                            <h3 className={`font-semibold ${getAlertLevelStyle(alert.level).text}`}>
                              {alert.level === 'red' ? '紧急' : alert.level === 'orange' ? '警告' : alert.level === 'yellow' ? '注意' : '正常'}
                            </h3>
                            <span className="text-xs text-gray-500 dark:text-gray-400">{formatTime(alert.timestamp)}</span>
                          </div>
                          <p className={`text-sm mt-1 ${getAlertLevelStyle(alert.level).text}`}>{alert.message}</p>
                          <div className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                            车辆: {alert.vehicleId} | 品类: {alert.category}
                          </div>
                        </div>
                      </div>
                      
                      <div className="mt-3 flex justify-end">
                        <button 
                          onClick={() => handleResolveAlert(alert.id)}
                          className="text-xs text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300"
                        >
                          解除报警
                        </button>
                      </div>
                    </motion.div>
                  ))}
                  
                  {alertData.length === 0 && (
                    <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                      <i className="fas fa-check-circle text-4xl mb-2 text-green-500"></i>
                      <p>暂无报警信息</p>
                    </div>
                  )}
                </div>
              </motion.div>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {/* 返回按钮 */}
            <button 
              onClick={handleCloseVehicleView}
              className="flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 mb-6 transition-colors"
            >
              <i className="fas fa-arrow-left mr-2"></i>
              <span>返回运输列表</span>
            </button>
            
            {/* 单车信息 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
            >
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 dark:text-white">{selectedTransport.vehicleId} 实时监控</h2>
                  <p className="text-gray-600 dark:text-gray-300 mt-1">{selectedTransport.origin} → {selectedTransport.destination}</p>
                </div>
                <div className="mt-4 md:mt-0">
                  <span className={`px-3 py-1.5 text-sm font-medium rounded-full ${getStatusStyle(selectedTransport.status).bg} ${getStatusStyle(selectedTransport.status).text}`}>
                    <i className={`fas ${getStatusStyle(selectedTransport.status).icon} mr-1`}></i>
                    {selectedTransport.status === 'in-transit' ? '运输中' : selectedTransport.status === 'delayed' ? '延误' : selectedTransport.status === 'completed' ? '已完成' : '报警'}
                  </span>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border border-blue-100 dark:border-blue-800">
                  <p className="text-sm text-gray-600 dark:text-gray-400">当前温度</p>
                  <p className="text-3xl font-bold text-blue-600 dark:text-blue-400 mt-1">{selectedTransport.currentTemp.toFixed(1)}°C</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">目标范围: 2-8°C</p>
                </div>
                
                <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border border-green-100 dark:border-green-800">
                  <p className="text-sm text-gray-600 dark:text-gray-400">当前湿度</p>
                  <p className="text-3xl font-bold text-green-600 dark:text-green-400 mt-1">{selectedTransport.currentHumidity.toFixed(0)}%</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">目标范围: 80-90%</p>
                </div>
                
                <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 border border-purple-100 dark:border-purple-800">
                  <p className="text-sm text-gray-600 dark:text-gray-400">预计到达</p>
                  <p className="text-xl font-bold text-purple-600 dark:text-purple-400 mt-1">{formatTime(selectedTransport.estimatedArrival)}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">剩余时间: 约3小时</p>
                </div>
              </div>
              
              {/* 控制按钮 */}
              <div className="flex flex-wrap gap-3 mb-8">
                <button 
                  onClick={() => handleSendCommand(selectedTransport.vehicleId, '降低温度')}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors duration-200 flex items-center"
                >
                  <i className="fas fa-temperature-low mr-2"></i>
                  降低温度
                </button>
                
                <button 
                  onClick={() => handleSendCommand(selectedTransport.vehicleId, '增加湿度')}
                  className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-colors duration-200 flex items-center"
                >
                  <i className="fas fa-tint mr-2"></i>
                  增加湿度
                </button>
                
                <button 
                  onClick={() => handleSendCommand(selectedTransport.vehicleId, '加强通风')}
                  className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white font-medium rounded-lg transition-colors duration-200 flex items-center"
                >
                  <i className="fas fa-wind mr-2"></i>
                  加强通风
                </button>
                
                <button 
                  onClick={() => handleSendCommand(selectedTransport.vehicleId, '查看视频')}
                  className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-lg transition-colors duration-200 flex items-center"
                >
                  <i className="fas fa-video mr-2"></i>
                  查看视频
                </button>
              </div>
              
              {/* 地图视图 */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">
                  <i className="fas fa-map-marked-alt mr-2 text-blue-500"></i>实时位置与路线
                </h3>
                <div className="relative h-64 bg-gray-200 dark:bg-gray-700 rounded-lg overflow-hidden">
                  <img 
                    src="https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Real-time+map+tracking+system+for+vehicle&sign=4a028c5b215585682dc1cf790b735c16" 
                    alt="实时地图" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      animate={{ 
                        scale: [1, 1.2, 1],
                      }}
                      transition={{ 
                        duration: 2, 
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                      className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white shadow-lg z-10"
                    >
                      <i className="fas fa-truck text-xl"></i>
                    </motion.div>
                  </div>
                </div>
              </div>
              
              {/* 环境参数曲线 */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div>
                  <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">
                    <i className="fas fa-temperature-high mr-2 text-blue-500"></i>温度变化曲线
                  </h3>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={tempChartData}>
                        <defs>
                          <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="time" />
                        <YAxis />
                        <Tooltip formatter={(value) => [`${value}°C`, '温度']} />
                        <Area type="monotone" dataKey="value" stroke="#3b82f6" fillOpacity={1} fill="url(#colorTemp)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">
                    <i className="fas fa-tint mr-2 text-green-500"></i>湿度变化曲线
                  </h3>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={humidityChartData}>
                        <defs>
                          <linearGradient id="colorHumidity" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                            <stop offset="95%" stopColor="#10b981" stopOpacity={0.1}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="time" />
                        <YAxis />
                        <Tooltip formatter={(value) => [`${value}%`, '湿度']} />
                        <Area type="monotone" dataKey="value" stroke="#10b981" fillOpacity={1} fill="url(#colorHumidity)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">
                    <i className="fas fa-mobile-alt mr-2 text-orange-500"></i>振动传感器曲线
                  </h3>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={vibrationChartData}>
                        <defs>
                          <linearGradient id="colorVibration" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.8}/>
                            <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.1}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="time" />
                        <YAxis />
                        <Tooltip formatter={(value) => [`${value}`, '振动值']} />
                        <Area type="monotone" dataKey="value" stroke="#f59e0b" fillOpacity={1} fill="url(#colorVibration)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}