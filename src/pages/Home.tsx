import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { SimulationRequest, SimulationResponse } from '@/App';
import { toast } from 'sonner';
import InputSection from '@/components/InputSection';
import CapabilitiesSection from '@/components/CapabilitiesSection';
import MapVisualization from '@/components/MapVisualization';
import EnvironmentGauges from '@/components/EnvironmentGauges';

interface HomeProps {
  setActiveSection: (section: string) => void;
}

// 模拟数据
const temperatureData = [
  { name: '0h', temp: 4 },
  { name: '2h', temp: 3.8 },
  { name: '4h', temp: 4.2 },
  { name: '6h', temp: 5.1 },
  { name: '8h', temp: 6.3 },
  { name: '10h', temp: 5.5 },
  { name: '12h', temp: 4.8 },
];

const humidityData = [
  { name: '0h', humidity: 95 },
  { name: '2h', humidity: 94 },
  { name: '4h', humidity: 92 },
  { name: '6h', humidity: 90 },
  { name: '8h', humidity: 88 },
  { name: '10h', humidity: 89 },
  { name: '12h', humidity: 91 },
];

const lossComparisonData = [
  { name: '系统方案', value: 8 },
  { name: '传统方案', value: 32 },
  { name: '其他方案', value: 20 },
];

const COLORS = ['#10B981', '#EF4444', '#6366F1'];

export default function Home({ setActiveSection }: HomeProps) {
  const [simulationResult, setSimulationResult] = useState<SimulationResponse | null>(null);
  const [isSimulating, setIsSimulating] = useState(false);
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.9]);
  
  const handleSimulation = async (request: SimulationRequest) => {
    setIsSimulating(true);
    try {
      // 模拟API调用延迟
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // 生成模拟结果
      const mockResponse: SimulationResponse = {
        route: [
          { segment_id: 's1', start: request.origin, end: '中途点A', est_temp: 4, est_vibe: 2, traffic_score: 85 },
          { segment_id: 's2', start: '中途点A', end: '中途点B', est_temp: 5, est_vibe: 3, traffic_score: 70 },
          { segment_id: 's3', start: '中途点B', end: request.destination, est_temp: 3, est_vibe: 1, traffic_score: 90 }
        ],
        recommended_env: {
          temp_min: 2,
          temp_max: 6,
          humidity_range: [85, 95],
          ventilation_mode: '间歇式'
        },
        loss_prediction: {
          percentage: 8.2,
          confidence: 0.93
        },
        alerts: [
          { level: 'green', message: '安全：按既定参数执行' },
          { level: 'orange', message: '中高风险：第2段避开高速-12点段，因晴热' }
        ],
        plan_id: `plan_${Date.now()}`
      };
      
      setSimulationResult(mockResponse);
      toast.success('模拟计算完成！');
    } catch (error) {
      toast.error('模拟计算失败，请重试');
    } finally {
      setIsSimulating(false);
    }
  };
  
  const handleDownloadPlan = () => {
    toast.info('方案导出功能即将上线');
  };
  
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      
      if (scrollPosition > windowHeight * 0.2) {
        setActiveSection("input");
      } else {
        setActiveSection("overview");
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [setActiveSection]);

  return (
    <div className="font-sans">
      {/* Hero Section */}
      <motion.section 
        style={{ opacity, scale }}
        className="relative min-h-screen flex flex-col items-center justify-center px-4 py-20 bg-gradient-to-br from-blue-50 to-green-50 dark:from-gray-900 dark:to-blue-900 overflow-hidden"
      >
        {/* 背景效果 */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Map+background+with+temperature+zones+and+transport+routes&sign=a0361a4b3f0cf9ac0990660b5359376d')] opacity-10 bg-cover bg-center"></div>
          <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-blue-50 to-transparent dark:from-gray-900"></div>
        </div>
        
        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-4"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-green-500 dark:from-blue-400 dark:to-green-300">
              鲜运智能调度系统
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              农产品运输保鲜智能调度与执行系统
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-12"
          >
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => {
                  document.getElementById('input-section')?.scrollIntoView({ behavior: 'smooth' });
                  setActiveSection("input");
                }}
                className="px-8 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-medium rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <i className="fas fa-keyboard mr-2"></i>农产品名称输入
              </button>
              <button 
                onClick={() => {
                  document.getElementById('category-section')?.scrollIntoView({ behavior: 'smooth' });
                  setActiveSection("category");
                }}
                className="px-8 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white font-medium rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <i className="fas fa-list-ul mr-2"></i>查看分类方案
              </button>
              <button 
                onClick={() => {
                  document.getElementById('input-section')?.scrollIntoView({ behavior: 'smooth' });
                  setActiveSection("input");
                }}
                className="px-8 py-3 bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400 font-medium rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-blue-200 dark:border-gray-700"
              >
                <i className="fas fa-play-circle mr-2"></i>立即使用
              </button>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.5 }}
            className="mt-20"
          >
            <a 
              href="#overview" 
              className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors duration-300"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('overview')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <span className="mr-2">了解更多</span>
              <motion.i 
                className="fas fa-chevron-down"
                animate={{ y: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              ></motion.i>
            </a>
          </motion.div>
        </div>
      </motion.section>
      
      {/* 产品概览 */}
      <section id="overview" className="py-20 px-4 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800 dark:text-white">智能规划 · 降损 30%＋</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              我们的系统提供全方位的农产品运输保鲜解决方案，从路线规划到环境控制，保障每一件农产品的新鲜品质
            </p>
          </motion.div>
          
          <CapabilitiesSection />
        </div>
      </section>
      
      {/* 快速输入和结果展示 */}
      <section id="input-section" className="py-20 px-4 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800 dark:text-white">输入参数 · 获取智能方案</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              填写运输信息，我们将为您计算最佳路线和保鲜参数，降低运输损耗
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
              <InputSection onSimulate={handleSimulation} isSimulating={isSimulating} />
            </div>
            
            <div className="lg:col-span-2">
              <AnimatePresence mode="wait">
                {simulationResult ? (
                  <motion.div
                    key="result"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.5 }}
                    className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
                  >
                    <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">
                      <i className="fas fa-chart-line mr-2 text-blue-500"></i>模拟结果
                    </h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* 地图可视化 */}
                      <div className="rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-700 p-4">
                        <h4 className="text-lg font-medium mb-3 text-gray-700 dark:text-gray-300">
                          <i className="fas fa-map-marked-alt mr-2 text-blue-500"></i>路线可视化
                        </h4>
                        <MapVisualization route={simulationResult.route} />
                      </div>
                      
                      {/* 环境参数仪表 */}
                      <div>
                        <EnvironmentGauges envParams={simulationResult.recommended_env} />
                      </div>
                    </div>
                    
                    {/* 损耗预测和对比 */}
                    <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                        <h4 className="text-lg font-medium mb-3 text-gray-700 dark:text-gray-300">
                          <i className="fas fa-percentage mr-2 text-red-500"></i>损耗预测与对比
                        </h4>
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm text-gray-500 dark:text-gray-400">预计损耗率</p>
                            <p className="text-3xl font-bold text-red-500">{simulationResult.loss_prediction.percentage}%</p>
                            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">置信度: {simulationResult.loss_prediction.confidence * 100}%</p>
                          </div>
                          <div className="w-40 h-40">
                            <ResponsiveContainer width="100%" height="100%">
                              <PieChart>
                                <Pie
                                  data={lossComparisonData}
                                  cx="50%"
                                  cy="50%"
                                  labelLine={false}
                                  outerRadius={60}
                                  fill="#8884d8"
                                  dataKey="value"
                                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                                >
                                  {lossComparisonData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                  ))}
                                </Pie>
                                <Tooltip />
                              </PieChart>
                            </ResponsiveContainer>
                          </div>
                        </div>
                      </div>
                      
                      {/* 预警信息 */}
                      <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                        <h4 className="text-lg font-medium mb-3 text-gray-700 dark:text-gray-300">
                          <i className="fas fa-exclamation-triangle mr-2 text-orange-500"></i>预警与建议
                        </h4>
                        <div className="space-y-3">
                          {simulationResult.alerts.map((alert, index) => (
                            <div 
                              key={index} 
                              className={`p-3 rounded-lg flex items-center ${
                                alert.level === 'red' 
                                  ? 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800' 
                                  : alert.level === 'orange'
                                  ? 'bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800'
                                  : 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800'
                              }`}
                            >
                              <i className={`fas ${
                                alert.level === 'red' ? 'fa-times-circle text-red-500' : 
                                alert.level === 'orange' ? 'fa-exclamation-circle text-orange-500' : 
                                'fa-check-circle text-green-500'
                              } mr-3 text-xl`}></i>
                              <p className={`text-sm ${
                                alert.level === 'red' ? 'text-red-700 dark:text-red-300' : 
                                alert.level === 'orange' ? 'text-orange-700 dark:text-orange-300' : 
                                'text-green-700 dark:text-green-300'
                              }`}>
                                {alert.message}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    {/* 导出按钮 */}
                    <div className="mt-6 text-center">
                      <button 
                        onClick={handleDownloadPlan}
                        className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors duration-300"
                      >
                        <i className="fas fa-download mr-2"></i>导出司机执行卡
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-10 text-center"
                  >
                    <div className="w-24 h-24 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
                      <i className="fas fa-route text-3xl text-blue-500"></i>
                    </div>
                    <h3 className="text-xl font-semibold mb-2 text-gray-800 dark:text-white">输入参数开始模拟</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-6">填写左侧表单，获取您的专属运输方案</p>
                    <button 
                      onClick={() => {
                        document.querySelector('.input-form')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                      }}
                      className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors duration-300"
                    >
                      <i className="fas fa-arrow-left mr-2"></i>填写表单
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
      
      {/* 分类方案预览 */}
      <section id="category-section" className="py-20 px-4 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800 dark:text-white">按品类定制保鲜方案 · 实时调度</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              不同农产品有不同的保鲜需求，我们为每一类农产品提供专业的运输方案
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[
              { name: '水果', icon: 'fas fa-apple-alt', color: 'bg-red-500' },
              { name: '蔬菜', icon: 'fas fa-carrot', color: 'bg-green-500' },
              { name: '海鲜', icon: 'fas fa-fish', color: 'bg-blue-500' },
              { name: '生鲜肉类', icon: 'fas fa-drumstick-bite', color: 'bg-red-600' },
              { name: '乳制品', icon: 'fas fa-cheese', color: 'bg-yellow-500' },
              { name: '鲜花', icon: 'fas fa-seedling', color: 'bg-pink-500' },
              { name: '粮食', icon: 'fas fa-wheat-awn', color: 'bg-amber-600' },
              { name: '活体动物', icon: 'fas fa-feather-alt', color: 'bg-purple-500' },
            ].map((category, index) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className="bg-white dark:bg-gray-700 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden"
              >
                <a 
                  href={`/category/${category.name}`}
                  className="block p-6"
                  onClick={(e) => {
                    e.preventDefault();
                    window.location.href = `/category/${category.name}`;
                  }}
                >
                  <div className={`w-16 h-16 rounded-full ${category.color} flex items-center justify-center mb-4`}>
                    <i className={`${category.icon} text-white text-2xl`}></i>
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-gray-800 dark:text-white">{category.name}运输方案</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                    专业的{category.name}保鲜参数和运输建议
                  </p>
                  <div className="flex items-center text-blue-600 dark:text-blue-400 text-sm font-medium">
                    <span>查看详情</span>
                    <i className="fas fa-arrow-right ml-2"></i>
                  </div>
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* 技术架构预览 */}
      <section className="py-20 px-4 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="lg:w-1/2"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-800 dark:text-white">强大的技术架构</h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
                我们的系统集成了多种先进技术，从数据源到模型算法，全方位保障农产品运输质量
              </p>
              
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mt-1 mr-4">
                    <i className="fas fa-database text-blue-500"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 dark:text-white">多源数据融合</h3>
                    <p className="text-gray-600 dark:text-gray-400">天气API、路况API、车载温湿度传感器、历史损耗数据库</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mt-1 mr-4">
                    <i className="fas fa-brain text-green-500"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 dark:text-white">智能算法模型</h3>
                    <p className="text-gray-600 dark:text-gray-400">温湿度预测、损耗估计、路线优化、分类保鲜知识库</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-10 h-10 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center mt-1 mr-4">
                    <i className="fas fa-network-wired text-purple-500"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 dark:text-white">全链路部署</h3>
                    <p className="text-gray-600 dark:text-gray-400">边缘设备、中台、运控端、驾驶端一体化解决方案</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-8">
                <button 
                  onClick={() => {
                    window.location.href = '/architecture';
                  }}
                  className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors duration-300"
                >
                  了解详细架构
                </button>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="lg:w-1/2"
            >
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                <img 
                  src="https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Modern+technology+architecture+diagram+for+agricultural+product+transportation+system&sign=ac482241ee438e5f2e3ae2fff356d953" 
                  alt="技术架构图" 
                  className="w-full h-auto rounded-lg mb-4"
                />
                <p className="text-gray-600 dark:text-gray-400 text-sm text-center">
                  系统技术架构示意图
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* 场景演示 */}
      <section className="py-20 px-4 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800 dark:text-white">典型场景案例</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              看看我们的系统如何在不同场景下为各类农产品提供最佳运输方案
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: "草莓市内短途",
                description: "采摘地→城市分拣中心的最佳运输方案",
                image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Strawberry+transportation+scene&sign=3142cffd50bf7960714d767ff51f3d55",
                parameters: "温度2-4℃，湿度90-95%，轻拿轻放"
              },
              {
                title: "三文鱼冷链航空",
                description: "渔港→机场→城市的全程冷链保障",
                image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Salmon+cold+chain+transportation&sign=956054d2baa950f3d4f3c90102600c7f",
                parameters: "温度0-2℃，湿度85-90%，氧气含量调节"
              },
              {
                title: "鲜花夜间配送",
                description: "花卉基地→电商仓的保鲜配送方案",
                image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Flower+night+delivery+scene&sign=09a124b97e009dfb6238509219088500",
                parameters: "温度5-8℃，湿度75-85%，避光运输"
              },
              {
                title: "粮食长途运输",
                description: "以铁路为主的粮食长途运输方案",
                image: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Grain+long+distance+transportation&sign=5e9d2ee092f3e6fd697ae878af3a3acf",
                parameters: "温度15-25℃，湿度55-70%，通风良好"
              }
            ].map((scenario, index) => (
              <motion.div
                key={scenario.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-gray-700 rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300"
              >
                <div className="relative h-56">
                  <img 
                    src={scenario.image} 
                    alt={scenario.title} 
                    className="w-full h-full object-cover"
                  />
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
                      <h4 className="text-lg font-medium text-gray-800 dark:text-white mb-2">推荐参数</h4>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">{scenario.parameters}</p>
                    </div>
                    <button 
                      onClick={() => {
                        window.location.href = '/scenarios';
                      }}
                      className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors duration-300"
                    >
                      查看详情
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA区域 */}
      <section className="py-20 px-4 bg-gradient-to-br from-blue-600 to-green-500 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">立即体验鲜运智能调度系统</h2>
            <p className="text-xl mb-10 max-w-3xl mx-auto">
              降低运输损耗，提升农产品新鲜度，让每一次运输都更加智能高效
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => {
                  document.getElementById('input-section')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-8 py-3 bg-white text-blue-600 font-medium rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                开始免费试用
              </button>
              <button 
                onClick={() => {
                  toast.info('联系销售功能即将上线');
                }}
                className="px-8 py-3 bg-transparent border-2 border-white text-white font-medium rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                联系销售顾问
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}