import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend, Cell } from 'recharts';

// 场景类型定义
interface Scenario {
  id: string;
  title: string;
  description: string;
  image: string;
  inputParams: {
    product: string;
    origin: string;
    destination: string;
    distance: string;
    transportMode: string;
    priority: string;
  };
  recommendedSolution: {
    route: string;
    temperature: string;
    humidity: string;
    ventilation: string;
    packaging: string;
    specialNotes: string;
  };
  comparison: {
    systemLoss: number;
    traditionalLoss: number;
    savingPercentage: number;
  };
  chartData: Array<{ name: string; system: number; traditional: number }>;
  color: string;
}

// 模拟场景数据
const scenarios: Scenario[] = [
  {
    id: 'strawberry',
    title: '草莓市内短途',
    description: '采摘地→城市分拣中心的最佳运输方案',
    image: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Strawberry+transportation+scene&sign=3142cffd50bf7960714d767ff51f3d55',
    inputParams: {
      product: '草莓',
      origin: '郊区草莓种植基地',
      destination: '市区生鲜分拣中心',
      distance: '45公里',
      transportMode: '冷藏车',
      priority: '保持鲜度优先'
    },
    recommendedSolution: {
      route: '基地专用通道 → 环城高速 → 市区快速路',
      temperature: '2-4°C',
      humidity: '90-95%',
      ventilation: '间歇式通风（每30分钟一次）',
      packaging: '泡沫箱+减震填充+保鲜袋',
      specialNotes: '避开早晚高峰时段，轻拿轻放，避免挤压'
    },
    comparison: {
      systemLoss: 5,
      traditionalLoss: 18,
      savingPercentage: 72
    },
    chartData: [
      { name: '采摘后', system: 100, traditional: 100 },
      { name: '运输中', system: 98, traditional: 90 },
      { name: '分拣中心', system: 95, traditional: 82 },
      { name: '24小时后', system: 90, traditional: 65 },
      { name: '48小时后', system: 85, traditional: 50 }
    ],
    color: 'bg-gradient-to-br from-red-400 to-pink-500'
  },
  {
    id: 'salmon',
    title: '三文鱼冷链航空',
    description: '渔港→机场→城市的全程冷链保障',
    image: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Salmon+cold+chain+transportation&sign=956054d2baa950f3d4f3c90102600c7f',
    inputParams: {
      product: '三文鱼',
      origin: '沿海渔港',
      destination: '内陆城市高端餐厅',
      distance: '1200公里',
      transportMode: '航空+冷链车',
      priority: '最快+最低损耗'
    },
    recommendedSolution: {
      route: '渔港→专用冷链车→机场→航空运输→目的地机场→专用冷链车→餐厅',
      temperature: '0-2°C',
      humidity: '85-90%',
      ventilation: '恒温恒湿环境，氧气含量调节',
      packaging: '专用保温箱+干冰+氧气包',
      specialNotes: '全程监控温度，确保冷链不中断，运输时间控制在6小时内'
    },
    comparison: {
      systemLoss: 3,
      traditionalLoss: 22,
      savingPercentage: 86
    },
    chartData: [
      { name: '捕捞后', system: 100, traditional: 100 },
      { name: '运输中', system: 99, traditional: 88 },
      { name: '到达餐厅', system: 97, traditional: 78 },
      { name: '24小时后', system: 94, traditional: 65 },
      { name: '48小时后', system: 90, traditional: 45 }
    ],
    color: 'bg-gradient-to-br from-blue-400 to-blue-600'
  },
  {
    id: 'flowers',
    title: '鲜花夜间配送',
    description: '花卉基地→电商仓的保鲜配送方案',
    image: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Flower+night+delivery+scene&sign=09a124b97e009dfb6238509219088500',
    inputParams: {
      product: '玫瑰',
      origin: '花卉种植基地',
      destination: '电商物流仓库',
      distance: '85公里',
      transportMode: '保温车',
      priority: '时间优先+保持鲜度'
    },
    recommendedSolution: {
      route: '基地→高速公路→城市快速路→物流园区',
      temperature: '5-8°C',
      humidity: '75-85%',
      ventilation: '定时通风，避免二氧化碳积累',
      packaging: '专用花箱+保湿棉+保鲜剂',
      specialNotes: '夜间低温时段运输，避免阳光直射，轻拿轻放'
    },
    comparison: {
      systemLoss: 8,
      traditionalLoss: 25,
      savingPercentage: 68
    },
    chartData: [
      { name: '采摘后', system: 100, traditional: 100 },
      { name: '运输中', system: 97, traditional: 87 },
      { name: '到达仓库', system: 92, traditional: 75 },
      { name: '24小时后', system: 88, traditional: 60 },
      { name: '48小时后', system: 82, traditional: 40 }
    ],
    color: 'bg-gradient-to-br from-pink-400 to-purple-500'
  },
  {
    id: 'grain',
    title: '粮食长途运输',
    description: '以铁路为主的粮食长途运输方案',
    image: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Grain+long+distance+transportation&sign=5e9d2ee092f3e6fd697ae878af3a3acf',
    inputParams: {
      product: '小麦',
      origin: '北方粮食主产区',
      destination: '南方加工基地',
      distance: '1500公里',
      transportMode: '铁路+卡车',
      priority: '最低成本+安全'
    },
    recommendedSolution: {
      route: '产区→铁路专用线→火车站→铁路运输→目的站→卡车→加工基地',
      temperature: '15-25°C',
      humidity: '55-70%',
      ventilation: '良好通风，避免潮湿霉变',
      packaging: '防潮编织袋+托盘加固',
      specialNotes: '定期检查温度湿度，避免雨淋和受潮，注意防鼠防虫'
    },
    comparison: {
      systemLoss: 2,
      traditionalLoss: 10,
      savingPercentage: 80
    },
    chartData: [
      { name: '收获后', system: 100, traditional: 100 },
      { name: '运输中', system: 99, traditional: 95 },
      { name: '到达基地', system: 98, traditional: 90 },
      { name: '一周后', system: 97, traditional: 85 },
      { name: '两周后', system: 96, traditional: 80 }
    ],
    color: 'bg-gradient-to-br from-amber-400 to-amber-600'
  }
];

export default function ScenariosPage() {
  const navigate = useNavigate();
  const [selectedScenario, setSelectedScenario] = useState<Scenario | null>(null);
  
  const COLORS = ['#10B981', '#EF4444'];
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-blue-950 pt-24 pb-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* 返回按钮 */}
        <button 
          onClick={() => navigate('/')}
          className="flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 mb-6 transition-colors"
        >
          <i className="fas fa-arrow-left mr-2"></i>
          <span>返回主页</span>
        </button>
        
        {/* 页面标题 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-10"
        >
          <h1 className="text-3xl md:text-4xl font-bold mb-2 text-gray-800 dark:text-white">典型场景案例</h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            探索我们的系统如何在不同场景下为各类农产品提供最佳运输方案
          </p>
        </motion.div>
        
        {!selectedScenario ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {scenarios.map((scenario, index) => (
              <motion.div
                key={scenario.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden cursor-pointer"
                onClick={() => setSelectedScenario(scenario)}
              >
                <div className="relative h-60">
                  <img 
                    src={scenario.image} 
                    alt={scenario.title} 
                    className="w-full h-full object-cover"
                  />
                  <div className={`absolute top-0 left-0 h-full w-2 ${scenario.color.replace('bg-gradient-to-br', 'bg')}`}></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-white">{scenario.title}</h3>
                      <p className="text-gray-200 text-sm">{scenario.description}</p>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-center">
                    <div>
                      <h4 className="text-lg font-medium text-gray-800 dark:text-white mb-1">预计降损</h4>
                      <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                        {scenario.comparison.savingPercentage}%
                      </p>
                    </div>
                    <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors duration-300 flex items-center">
                      查看详情
                      <i className="fas fa-arrow-right ml-2"></i>
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="space-y-8">
            {/* 返回按钮 */}
            <button 
              onClick={() => setSelectedScenario(null)}
              className="flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 mb-6 transition-colors"
            >
              <i className="fas fa-arrow-left mr-2"></i>
              <span>返回场景列表</span>
            </button>
            
            {/* 场景详情 */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden"
            >
              <div className="relative h-80">
                <img 
                  src={selectedScenario.image} 
                  alt={selectedScenario.title} 
                  className="w-full h-full object-cover"
                />
                <div className={`absolute top-0 left-0 h-full w-2 ${selectedScenario.color.replace('bg-gradient-to-br', 'bg')}`}></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
                  <div className="p-8">
                    <h1 className="text-3xl font-bold text-white mb-2">{selectedScenario.title}</h1>
                    <p className="text-gray-200">{selectedScenario.description}</p>
                  </div>
                </div>
              </div>
              
              <div className="p-8">
                {/* 输入参数 */}
                <div className="mb-10">
                  <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">
                    <i className="fas fa-keyboard mr-2 text-blue-500"></i>输入参数
                  </h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {Object.entries(selectedScenario.inputParams).map(([key, value], index) => (
                      <motion.div
                        key={key}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 border border-gray-100 dark:border-gray-600"
                      >
                        <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                          {key === 'product' ? '产品' : 
                           key === 'origin' ? '出发地' : 
                           key === 'destination' ? '目的地' : 
                           key === 'distance' ? '运输距离' : 
                           key === 'transportMode' ? '运输方式' : '优先策略'}
                        </p>
                        <p className="text-lg font-semibold text-gray-800 dark:text-white">{value}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
                
                {/* 推荐方案 */}
                <div className="mb-10">
                  <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">
                    <i className="fas fa-lightbulb mr-2 text-yellow-500"></i>推荐方案
                  </h2>
                  
                  <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6 border border-blue-100 dark:border-blue-800">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {Object.entries(selectedScenario.recommendedSolution).map(([key, value], index) => (
                        <motion.div
                          key={key}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                          <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                            {key === 'route' ? '推荐路线' : 
                             key === 'temperature' ? '温度控制' : 
                             key === 'humidity' ? '湿度控制' : 
                             key === 'ventilation' ? '通风方案' : 
                             key === 'packaging' ? '包装建议' : '特别注意事项'}
                          </p>
                          <p className="text-lg font-semibold text-gray-800 dark:text-white">{value}</p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
                
                {/* 损耗对比 */}
                <div>
                  <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">
                    <i className="fas fa-chart-bar mr-2 text-green-500"></i>损耗对比分析
                  </h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5 }}
                      className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border border-green-100 dark:border-green-800"
                    >
                      <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">系统方案损耗率</p>
                      <p className="text-3xl font-bold text-green-600 dark:text-green-400">{selectedScenario.comparison.systemLoss}%</p>
                    </motion.div>
                    
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.1 }}
                      className="bg-red-50 dark:bg-red-900/20 rounded-lg p-4 border border-red-100 dark:border-red-800"
                    >
                      <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">传统方案损耗率</p>
                      <p className="text-3xl font-bold text-red-600 dark:text-red-400">{selectedScenario.comparison.traditionalLoss}%</p>
                    </motion.div>
                    
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                      className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border border-blue-100 dark:border-blue-800"
                    >
                      <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">预计降损</p>
                      <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">{selectedScenario.comparison.savingPercentage}%</p>
                    </motion.div>
                  </div>
                  
                  {/* 对比图表 */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="bg-gray-50 dark:bg-gray-700 rounded-lg p-6 border border-gray-100 dark:border-gray-600"
                  >
                    <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">新鲜度变化对比</h3>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={selectedScenario.chartData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="name" />
                          <YAxis domain={[0, 100]} />
                          <Tooltip formatter={(value) => [`${value}%`, '新鲜度']} />
                          <Legend />
                          <Line 
                            type="monotone" 
                            dataKey="system" 
                            name="系统方案" 
                            stroke="#10B981" 
                            strokeWidth={3} 
                            dot={{ r: 6 }} 
                            activeDot={{ r: 8 }} 
                          />
                          <Line 
                            type="monotone" 
                            dataKey="traditional" 
                            name="传统方案" 
                            stroke="#EF4444" 
                            strokeWidth={3} 
                            dot={{ r: 6 }} 
                            activeDot={{ r: 8 }} 
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                    
                    <div className="mt-6">
                      <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">损耗率对比</h3>
                      <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart
                            data={[
                              { name: '系统方案', value: selectedScenario.comparison.systemLoss },
                              { name: '传统方案', value: selectedScenario.comparison.traditionalLoss }
                            ]}
                            layout="vertical"
                            margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                          >
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis type="number" domain={[0, Math.max(selectedScenario.comparison.traditionalLoss * 1.2, 25)]} />
                            <YAxis dataKey="name" type="category" />
                            <Tooltip formatter={(value) => [`${value}%`, '损耗率']} />
                            <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                              {[
                                { name: '系统方案', value: selectedScenario.comparison.systemLoss },
                                { name: '传统方案', value: selectedScenario.comparison.traditionalLoss }
                              ].map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                              ))}
                            </Bar>
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}