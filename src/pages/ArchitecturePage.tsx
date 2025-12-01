import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export default function ArchitecturePage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('data-sources');
  
  // 数据源信息
  const dataSources = [
    {
      name: "天气 API",
      description: "实时获取运输路线沿途的天气数据，包括温度、湿度、降水等信息",
      icon: "fas fa-cloud-sun",
      color: "from-blue-500 to-blue-600",
      details: "集成多个权威气象数据源，提供分钟级天气预报和历史气候数据，确保运输计划考虑天气变化因素。"
    },
    {
      name: "路况 API",
      description: "实时监控道路状况，包括交通拥堵、道路施工、事故等信息",
      icon: "fas fa-road",
      color: "from-green-500 to-green-600",
      details: "通过大数据分析和实时更新，提供最优路线规划，避开拥堵路段，确保运输时效。"
    },
    {
      name: "车载温湿度传感器",
      description: "实时监测运输工具内的温度、湿度、振动等环境参数",
      icon: "fas fa-thermometer-half",
      color: "from-purple-500 to-purple-600",
      details: "高精度传感器网络，提供毫秒级数据采集和传输，确保货物环境处于最佳状态。"
    },
    {
      name: "历史损耗数据库",
      description: "存储和分析历史运输数据，为优化算法提供数据支持",
      icon: "fas fa-database",
      color: "from-orange-500 to-orange-600",
      details: "基于海量历史数据，通过机器学习模型不断优化运输方案，降低损耗率。"
    }
  ];
  
  // 模型信息
  const models = [
    {
      name: "温湿度短期预测模型",
      description: "预测运输过程中的温湿度变化趋势，提前预警潜在风险",
      icon: "fas fa-chart-line",
      color: "from-blue-500 to-blue-600",
      details: "基于气象数据和历史记录，使用时间序列分析和机器学习算法，提供高精度的温湿度预测。"
    },
    {
      name: "运输损耗估计模型",
      description: "根据运输条件和产品特性，预估可能的损耗率",
      icon: "fas fa-percentage",
      color: "from-red-500 to-red-600",
      details: "综合考虑产品特性、运输距离、环境条件等多维度因素，精确计算损耗风险。"
    },
    {
      name: "路线优化器（多目标）",
      description: "在时间、成本、损耗等多个目标之间找到最优平衡点",
      icon: "fas fa-route",
      color: "from-green-500 to-green-600",
      details: "使用多目标规划算法，根据用户设定的优先级，提供最符合需求的运输路线。"
    },
    {
      name: "分类保鲜知识库",
      description: "针对不同农产品的特性，提供专业的保鲜策略和参数",
      icon: "fas fa-book",
      color: "from-yellow-500 to-yellow-600",
      details: "汇聚农业专家知识和实验数据，为每种农产品提供量身定制的保鲜方案。"
    }
  ];
  
  // 部署架构信息
  const deployment = [
    {
      name: "边缘设备",
      description: "安装在运输工具上的智能终端，负责数据采集和本地控制",
      icon: "fas fa-microchip",
      color: "from-blue-500 to-blue-600",
      details: "具备数据处理和存储能力的边缘计算设备，确保在网络不稳定情况下仍能正常工作。"
    },
    {
      name: "中台",
      description: "核心数据处理和业务逻辑中心，负责数据整合和分析",
      icon: "fas fa-server",
      color: "from-purple-500 to-purple-600",
      details: "采用微服务架构，支持高并发和弹性扩展，确保系统稳定运行。"
    },
    {
      name: "运控端",
      description: "供运输管理人员使用的可视化监控和管理平台",
      icon: "fas fa-desktop",
      color: "from-green-500 to-green-600",
      details: "提供实时监控、数据分析和决策支持功能，帮助管理人员优化运输计划。"
    },
    {
      name: "驾驶端",
      description: "供司机使用的移动应用，提供路线导航和执行指导",
      icon: "fas fa-mobile-alt",
      color: "from-orange-500 to-orange-600",
      details: "简洁易用的界面设计，提供关键信息和操作指导，确保司机高效执行运输任务。"
    }
  ];
  
  // 流程图数据
  const flowSteps = [
    { id: 1, name: "数据采集", description: "从各类传感器和API收集实时数据" },
    { id: 2, name: "数据传输", description: "通过安全加密通道将数据传输至中央系统" },
    { id: 3, name: "数据处理", description: "使用AI模型进行数据分析和处理" },
    { id: 4, name: "智能决策", description: "生成最优运输方案和环境控制策略" },
    { id: 5, name: "指令下发", description: "将决策结果发送至各执行终端" },
    { id: 6, name: "执行反馈", description: "实时监控执行效果并进行调整" }
  ];
  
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
          <h1 className="text-3xl md:text-4xl font-bold mb-2 text-gray-800 dark:text-white">技术架构</h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            了解鲜运智能调度系统的技术实现和架构设计
          </p>
        </motion.div>
        
        {/* 架构概览图 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mb-12"
        >
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 overflow-hidden">
            <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white text-center">系统架构概览</h2>
            <div className="relative">
              <img 
                src="https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Modern+technology+architecture+diagram+for+agricultural+product+transportation+system&sign=ac482241ee438e5f2e3ae2fff356d953" 
                alt="系统架构图" 
                className="w-full h-auto rounded-lg"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent flex items-end">
                <div className="p-6 text-white text-center w-full">
                  <p className="text-lg font-medium">全链路智能调度系统架构</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
        
        {/* 标签页导航 */}
        <div className="flex overflow-x-auto space-x-2 mb-8 pb-2 scrollbar-hide">
          {['data-sources', 'models', 'deployment'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 rounded-lg whitespace-nowrap transition-all duration-300 ${
                activeTab === tab
                  ? 'bg-blue-600 text-white font-medium shadow-md'
                  : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              {tab === 'data-sources' && '数据源'}
              {tab === 'models' && '核心模型'}
              {tab === 'deployment' && '部署架构'}
            </button>
          ))}
        </div>
        
        {/* 标签页内容 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* 主要内容区 */}
          <div className="lg:col-span-2">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden"
            >
              {activeTab === 'data-sources' && (
                <div className="p-6">
                  <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">数据源</h2>
                  <p className="text-gray-600 dark:text-gray-300 mb-8">
                    我们的系统集成了多种数据源，确保获取全面、准确的信息来支持智能决策
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {dataSources.map((source, index) => (
                      <motion.div
                        key={source.name}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="bg-gray-50 dark:bg-gray-700 rounded-lg p-5 border border-gray-100 dark:border-gray-600"
                      >
                        <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${source.color} flex items-center justify-center mb-4`}>
                          <i className={`${source.icon} text-white text-xl`}></i>
                        </div>
                        <h3 className="text-xl font-semibold mb-2 text-gray-800 dark:text-white">{source.name}</h3>
                        <p className="text-gray-600 dark:text-gray-300 mb-3">{source.description}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{source.details}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}
              
              {activeTab === 'models' && (
                <div className="p-6">
                  <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">核心模型</h2>
                  <p className="text-gray-600 dark:text-gray-300 mb-8">
                    我们的系统采用先进的机器学习和数据分析模型，为农产品运输提供智能决策支持
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {models.map((model, index) => (
                      <motion.div
                        key={model.name}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="bg-gray-50 dark:bg-gray-700 rounded-lg p-5 border border-gray-100 dark:border-gray-600"
                      >
                        <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${model.color} flex items-center justify-center mb-4`}>
                          <i className={`${model.icon} text-white text-xl`}></i>
                        </div>
                        <h3 className="text-xl font-semibold mb-2 text-gray-800 dark:text-white">{model.name}</h3>
                        <p className="text-gray-600 dark:text-gray-300 mb-3">{model.description}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{model.details}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}
              
              {activeTab === 'deployment' && (
                <div className="p-6">
                  <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">部署架构</h2>
                  <p className="text-gray-600 dark:text-gray-300 mb-8">
                    我们的系统采用分布式部署架构，确保高可用性、高性能和可扩展性
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {deployment.map((item, index) => (
                      <motion.div
                        key={item.name}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="bg-gray-50 dark:bg-gray-700 rounded-lg p-5 border border-gray-100 dark:border-gray-600"
                      >
                        <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${item.color} flex items-center justify-center mb-4`}>
                          <i className={`${item.icon} text-white text-xl`}></i>
                        </div>
                        <h3 className="text-xl font-semibold mb-2 text-gray-800 dark:text-white">{item.name}</h3>
                        <p className="text-gray-600 dark:text-gray-300 mb-3">{item.description}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{item.details}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
        
        {/* 数据流图 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-12"
        >
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-8 text-center text-gray-800 dark:text-white">系统工作流程</h2>
            
            <div className="relative">
              {/* 连接线 */}
              <div className="absolute top-1/2 left-0 right-0 h-1 bg-blue-200 dark:bg-blue-800 -translate-y-1/2 z-0 hidden md:block"></div>
              
              <div className="flex flex-col md:flex-row justify-between relative z-10">
                {flowSteps.map((step, index) => (
                  <motion.div
                    key={step.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex flex-col items-center mb-8 md:mb-0"
                  >
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-bold text-xl shadow-lg mb-4">
                      {step.id}
                    </div>
                    <div className="text-center max-w-[150px]">
                      <h3 className="font-semibold text-gray-800 dark:text-white mb-1">{step.name}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-300">{step.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
        
        {/* 技术栈 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-12"
        >
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-6 text-center text-gray-800 dark:text-white">核心技术栈</h2>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
              {[
                { name: "React", icon: "fab fa-react", color: "from-blue-400 to-blue-600" },
                { name: "TypeScript", icon: "fab fa-js", color: "from-blue-500 to-blue-700" },
                { name: "Node.js", icon: "fab fa-node-js", color: "from-green-400 to-green-600" },
                { name: "MongoDB", icon: "fas fa-database", color: "from-green-500 to-green-700" },
                { name: "Redis", icon: "fas fa-memory", color: "from-red-400 to-red-600" },
                { name: "Docker", icon: "fab fa-docker", color: "from-blue-400 to-blue-500" },
                { name: "Kubernetes", icon: "fas fa-server", color: "from-blue-500 to-blue-600" },
                { name: "AWS", icon: "fab fa-aws", color: "from-yellow-500 to-yellow-600" },
                { name: "TensorFlow", icon: "fas fa-brain", color: "from-orange-400 to-orange-600" },
                { name: "OpenCV", icon: "fas fa-eye", color: "from-blue-400 to-blue-500" },
                { name: "gRPC", icon: "fas fa-plug", color: "from-orange-400 to-orange-500" },
                { name: "WebSocket", icon: "fas fa-exchange-alt", color: "from-purple-400 to-purple-600" },
              ].map((tech, index) => (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5, transition: { duration: 0.2 } }}
                  className="flex flex-col items-center"
                >
                  <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${tech.color} flex items-center justify-center text-white text-2xl shadow-lg mb-3`}>
                    <i className={tech.icon}></i>
                  </div>
                  <p className="text-sm font-medium text-gray-800 dark:text-white">{tech.name}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}