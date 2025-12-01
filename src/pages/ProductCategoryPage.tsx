import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

// 农产品类别定义
interface ProductCategory {
  name: string;
  attributes: {
    fragility: number; // 1-10
    temperatureSensitivity: number; // 1-10
    humiditySensitivity: number; // 1-10
    vibrationResistance: number; // 1-10
    recommendedPackaging: string;
  };
  transportParams: {
    temperatureRange: [number, number];
    humidityRange: [number, number];
    maxTransportTime: number; // 小时
    needAvoidLight: boolean;
    needVentilation: boolean;
  };
  commonRisks: Array<{
    name: string;
    solution: string;
  }>;
  recommendedPriorities: string[];
  sampleRoute: {
    origin: string;
    destination: string;
    duration: string;
    parameters: string[];
  };
  image: string;
}

// 预定义农产品类别数据
const productCategories: Record<string, ProductCategory> = {
  '水果': {
    name: '水果',
    attributes: {
      fragility: 8,
      temperatureSensitivity: 7,
      humiditySensitivity: 6,
      vibrationResistance: 5,
      recommendedPackaging: '泡沫箱+缓冲材料'
    },
    transportParams: {
      temperatureRange: [2, 8],
      humidityRange: [80, 90],
      maxTransportTime: 48,
      needAvoidLight: true,
      needVentilation: true
    },
    commonRisks: [
      { name: '高温腐烂', solution: '提前预冷，运输中保持低温环境' },
      { name: '碰撞挤压', solution: '使用缓冲包装，合理码放，避免重压' },
      { name: '失水萎缩', solution: '保持适当湿度，使用保鲜袋包装' }
    ],
    recommendedPriorities: ['温度优先', '时间优先', '轻拿轻放'],
    sampleRoute: {
      origin: '果园采摘基地',
      destination: '城市水果市场',
      duration: '4-6小时',
      parameters: ['温度3-5°C', '湿度85-90%', '避免阳光直射']
    },
    image: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Fruit+transportation+logistics+scene&sign=b125318c65e0d6f5cad68b06f96e8c26'
  },
  '蔬菜': {
    name: '蔬菜',
    attributes: {
      fragility: 7,
      temperatureSensitivity: 8,
      humiditySensitivity: 8,
      vibrationResistance: 6,
      recommendedPackaging: '透气网袋+保鲜箱'
    },
    transportParams: {
      temperatureRange: [0, 10],
      humidityRange: [85, 95],
      maxTransportTime: 36,
      needAvoidLight: false,
      needVentilation: true
    },
    commonRisks: [
      { name: '叶片黄化', solution: '保持低温高湿环境，避免机械损伤' },
      { name: '腐烂变质', solution: '严格控制温度，保持良好通风' },
      { name: '失水萎蔫', solution: '运输前预冷，运输中保持高湿度' }
    ],
    recommendedPriorities: ['温度优先', '湿度优先', '通风优先'],
    sampleRoute: {
      origin: '蔬菜种植基地',
      destination: '生鲜超市配送中心',
      duration: '3-5小时',
      parameters: ['温度2-8°C', '湿度90-95%', '保持通风']
    },
    image: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Vegetable+transportation+logistics+scene&sign=5acf455cf9e8678368780fdc7e1bfd58'
  },
  '海鲜': {
    name: '海鲜',
    attributes: {
      fragility: 9,
      temperatureSensitivity: 10,
      humiditySensitivity: 9,
      vibrationResistance: 4,
      recommendedPackaging: '保温箱+冰袋/干冰'
    },
    transportParams: {
      temperatureRange: [-2, 4],
      humidityRange: [90, 100],
      maxTransportTime: 24,
      needAvoidLight: true,
      needVentilation: true
    },
    commonRisks: [
      { name: '鲜度下降', solution: '使用冷链运输，保持0-2°C环境' },
      { name: '死亡变质', solution: '活鲜使用充氧运输，冰鲜保持低温' },
      { name: '异味污染', solution: '密封包装，避免与其他食品混装' }
    ],
    recommendedPriorities: ['温度优先', '时间优先', '氧气供应'],
    sampleRoute: {
      origin: '渔港码头',
      destination: '海鲜市场',
      duration: '2-4小时',
      parameters: ['温度0-2°C', '湿度95-100%', '适当供氧']
    },
    image: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Seafood+cold+chain+transportation&sign=ee688459987305febf66568d477f3dd8'
  },
  '生鲜肉类': {
    name: '生鲜肉类',
    attributes: {
      fragility: 7,
      temperatureSensitivity: 9,
      humiditySensitivity: 5,
      vibrationResistance: 7,
      recommendedPackaging: '真空包装+保温箱'
    },
    transportParams: {
      temperatureRange: [-1, 4],
      humidityRange: [70, 80],
      maxTransportTime: 36,
      needAvoidLight: true,
      needVentilation: false
    },
    commonRisks: [
      { name: '细菌滋生', solution: '保持低温环境，使用冷链运输' },
      { name: '氧化变色', solution: '采用真空包装或充氮包装' },
      { name: '交叉污染', solution: '独立包装，与其他食品隔离' }
    ],
    recommendedPriorities: ['温度优先', '卫生安全', '密封包装'],
    sampleRoute: {
      origin: '屠宰场',
      destination: '肉类加工厂',
      duration: '3-5小时',
      parameters: ['温度0-2°C', '湿度75-80%', '真空包装']
    },
    image: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Fresh+meat+transportation+cold+chain&sign=f9b9275625e9d3d4ca3cc950af6f4bd5'
  },
  '乳制品': {
    name: '乳制品',
    attributes: {
      fragility: 8,
      temperatureSensitivity: 10,
      humiditySensitivity: 4,
      vibrationResistance: 6,
      recommendedPackaging: '专用保温箱+隔热材料'
    },
    transportParams: {
      temperatureRange: [2, 6],
      humidityRange: [60, 70],
      maxTransportTime: 24,
      needAvoidLight: true,
      needVentilation: false
    },
    commonRisks: [
      { name: '变质发酸', solution: '严格控制温度在2-6°C之间' },
      { name: '胀包污染', solution: '定期检查包装完整性' },
      { name: '光照氧化', solution: '使用遮光容器，避免阳光直射' }
    ],
    recommendedPriorities: ['温度优先', '包装完好', '避光运输'],
    sampleRoute: {
      origin: ' dairy factory',
      destination: '超市冷链仓库',
      duration: '2-4小时',
      parameters: ['温度4-5°C', '湿度65-70%', '避光保存']
    },
    image: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Dairy+products+transportation+cold+chain&sign=b04cdd38183b3c630c348cbf3b51272a'
  },
  '鲜花': {
    name: '鲜花',
    attributes: {
      fragility: 9,
      temperatureSensitivity: 7,
      humiditySensitivity: 8,
      vibrationResistance: 3,
      recommendedPackaging: '专用花箱+保湿棉+保鲜剂'
    },
    transportParams: {
      temperatureRange: [5, 10],
      humidityRange: [75, 85],
      maxTransportTime: 24,
      needAvoidLight: true,
      needVentilation: true
    },
    commonRisks: [
      { name: '花瓣脱落', solution: '轻拿轻放，避免剧烈震动' },
      { name: '失水萎蔫', solution: '保持高湿度，使用保鲜剂' },
      { name: '过早开放', solution: '控制温度，避免高温环境' }
    ],
    recommendedPriorities: ['轻拿轻放', '湿度优先', '温度控制'],
    sampleRoute: {
      origin: '花卉种植基地',
      destination: '花店/电商仓库',
      duration: '3-6小时',
      parameters: ['温度5-8°C', '湿度80-85%', '避免挤压']
    },
    image: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Flower+delivery+logistics+scene&sign=633132ee7a7246ef2637f502934e2c0a'
  },
  '粮食': {
    name: '粮食',
    attributes: {
      fragility: 4,
      temperatureSensitivity: 5,
      humiditySensitivity: 8,
      vibrationResistance: 9,
      recommendedPackaging: '防潮编织袋+托盘加固'
    },
    transportParams: {
      temperatureRange: [15, 25],
      humidityRange: [55, 70],
      maxTransportTime: 168,
      needAvoidLight: false,
      needVentilation: true
    },
    commonRisks: [
      { name: '潮湿霉变', solution: '保持干燥环境，定期通风' },
      { name: '虫蛀鼠咬', solution: '使用防虫剂，密封存储' },
      { name: '发热结露', solution: '控制温度，避免温度骤变' }
    ],
    recommendedPriorities: ['防潮防霉', '安全防护', '通风良好'],
    sampleRoute: {
      origin: '粮食主产区',
      destination: '粮食储备库',
      duration: '24-48小时',
      parameters: ['温度18-22°C', '湿度60-65%', '定期通风']
    },
    image: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Grain+transportation+logistics&sign=21ce2b2c13c8b5702d82c1313a6a7c6a'
  },
  '活体动物': {
    name: '活体动物',
    attributes: {
      fragility: 10,
      temperatureSensitivity: 8,
      humiditySensitivity: 7,
      vibrationResistance: 5,
      recommendedPackaging: '专用运输笼+防滑垫+通风孔'
    },
    transportParams: {
      temperatureRange: [15, 25],
      humidityRange: [60, 80],
      maxTransportTime: 12,
      needAvoidLight: false,
      needVentilation: true
    },
    commonRisks: [
      { name: '应激死亡', solution: '减少噪音干扰，提供充足空间' },
      { name: '中暑脱水', solution: '保持通风，提供饮用水' },
      { name: '互相伤害', solution: '合理分群，避免过度拥挤' }
    ],
    recommendedPriorities: ['应激管理', '通风透气', '及时供水'],
    sampleRoute: {
      origin: '养殖场',
      destination: '屠宰场/交易市场',
      duration: '4-8小时',
      parameters: ['温度18-22°C', '湿度65-75%', '充分通风']
    },
    image: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Livestock+transportation+scene&sign=cbdf08cbcee037c40999b057437fe1a1'
  },
  // 默认类别，当找不到匹配类别时使用
  'default': {
    name: '农产品',
    attributes: {
      fragility: 5,
      temperatureSensitivity: 5,
      humiditySensitivity: 5,
      vibrationResistance: 5,
      recommendedPackaging: '标准物流包装'
    },
    transportParams: {
      temperatureRange: [10, 20],
      humidityRange: [60, 80],
      maxTransportTime: 72,
      needAvoidLight: false,
      needVentilation: false
    },
    commonRisks: [
      { name: '品质下降', solution: '保持适当的温湿度环境' },
      { name: '运输损耗', solution: '加强包装，合理装载' }
    ],
    recommendedPriorities: ['安全优先', '时效优先', '成本优化'],
    sampleRoute: {
      origin: '生产基地',
      destination: '销售市场',
      duration: '8-12小时',
      parameters: ['保持适宜温湿度', '轻拿轻放']
    },
    image: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Agricultural+product+transportation&sign=650c764fd23880025ddafcd9459987a2'
  }
};

export default function ProductCategoryPage() {
  const { categoryName } = useParams<{ categoryName: string }>();
  const navigate = useNavigate();
  const [selectedTab, setSelectedTab] = useState('attributes');
  const [isFlipping, setIsFlipping] = useState(false);
  
  // 获取类别数据，如果找不到则使用默认数据
  const categoryData = productCategories[categoryName as keyof typeof productCategories] || productCategories.default;
  
  // 处理下载司机执行卡
  const handleDownloadDriverCard = () => {
    toast.info(`已生成${categoryData.name}司机执行卡，即将开始下载`);
  };
  
  // 处理返回主页
  const handleBackToHome = () => {
    navigate('/');
  };
  
  // 处理卡片翻转效果
  const handleFlipCard = () => {
    setIsFlipping(true);
    setTimeout(() => {
      setIsFlipping(false);
    }, 600);
  };
  
  // 渲染属性评分条
  const renderAttributeBar = (value: number, label: string) => {
    const colors = {
      1: 'bg-red-500',
      2: 'bg-red-500',
      3: 'bg-orange-500',
      4: 'bg-orange-500',
      5: 'bg-yellow-500',
      6: 'bg-yellow-500',
      7: 'bg-green-500',
      8: 'bg-green-500',
      9: 'bg-green-500',
      10: 'bg-green-500'
    };
    
    return (
      <div className="mb-3">
        <div className="flex justify-between mb-1">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{label}</span>
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{value}/10</span>
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${value * 10}%` }}
            transition={{ duration: 1, delay: 0.2 }}
            className={`h-2 rounded-full ${colors[value as keyof typeof colors]}`}
          ></motion.div>
        </div>
      </div>
    );
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-blue-950 pt-24 pb-16 px-4">
      <div className="max-w-6xl mx-auto">
        {/* 返回按钮 */}
        <button 
          onClick={handleBackToHome}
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
          className="mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-bold mb-2 text-gray-800 dark:text-white">{categoryData.name}运输方案</h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            专业的{categoryData.name}保鲜运输参数与执行指南
          </p>
        </motion.div>
        
        {/* 主图 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mb-10"
        >
          <div className="relative rounded-xl overflow-hidden shadow-lg h-64 md:h-80">
            <img 
              src={categoryData.image} 
              alt={`${categoryData.name}运输场景`} 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
              <div className="p-6">
                <div className="flex space-x-4">
                  <button 
                    onClick={handleDownloadDriverCard}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors duration-200 flex items-center"
                  >
                    <i className="fas fa-download mr-2"></i>
                    下载司机执行卡
                  </button>
                  <button 
                    onClick={handleFlipCard}
                    className="px-4 py-2 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white font-medium rounded-lg transition-colors duration-200 flex items-center"
                  >
                    <i className="fas fa-exchange-alt mr-2"></i>
                    查看执行步骤
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
        
        {/* 标签页导航 */}
        <div className="flex overflow-x-auto space-x-2 mb-8 pb-2 scrollbar-hide">
          {['attributes', 'transportParams', 'risks', 'priorities', 'sampleRoute'].map((tab) => (
            <button
              key={tab}
              onClick={() => setSelectedTab(tab)}
              className={`px-4 py-2 rounded-lg whitespace-nowrap transition-all duration-300 ${
                selectedTab === tab
                  ? 'bg-blue-600 text-white font-medium shadow-md'
                  : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              {tab === 'attributes' && '生鲜属性'}
              {tab === 'transportParams' && '运输参数'}
              {tab === 'risks' && '风险应对'}
              {tab === 'priorities' && '推荐优先级'}
              {tab === 'sampleRoute' && '实战示例'}
            </button>
          ))}
        </div>
        
        {/* 标签页内容 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 主要内容区 */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
              >
                {selectedTab === 'attributes' && (
                  <div>
                    <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">生鲜属性卡</h2>
                    <div className="space-y-4">
                      {renderAttributeBar(categoryData.attributes.fragility, '易损性')}
                      {renderAttributeBar(categoryData.attributes.temperatureSensitivity, '对温度敏感度')}
                      {renderAttributeBar(categoryData.attributes.humiditySensitivity, '对湿度敏感度')}
                      {renderAttributeBar(categoryData.attributes.vibrationResistance, '耐震性')}
                      
                      <div className="mt-6">
                        <h3 className="text-lg font-semibold mb-3 text-gray-800 dark:text-white">推荐包装</h3>
                        <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                          <p className="text-gray-700 dark:text-gray-300">{categoryData.attributes.recommendedPackaging}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                
                {selectedTab === 'transportParams' && (
                  <div>
                    <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">标准运输参数</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                        <h3 className="text-lg font-semibold mb-2 text-gray-800 dark:text-white">温度区间</h3>
                        <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                          {categoryData.transportParams.temperatureRange[0]}°C ~ {categoryData.transportParams.temperatureRange[1]}°C
                        </p>
                      </div>
                      
                      <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                        <h3 className="text-lg font-semibold mb-2 text-gray-800 dark:text-white">湿度区间</h3>
                        <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                          {categoryData.transportParams.humidityRange[0]}% ~ {categoryData.transportParams.humidityRange[1]}%
                        </p>
                      </div>
                      
                      <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                        <h3 className="text-lg font-semibold mb-2 text-gray-800 dark:text-white">最大运输时长</h3>
                        <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">
                          {categoryData.transportParams.maxTransportTime}小时
                        </p>
                      </div>
                      
                      <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                        <h3 className="text-lg font-semibold mb-2 text-gray-800 dark:text-white">特殊要求</h3>
                        <ul className="space-y-2">
                          <li className="flex items-center">
                            <i className={`fas fa-${categoryData.transportParams.needAvoidLight ? 'check-circle text-green-500' : 'times-circle text-red-500'} mr-2`}></i>
                            <span className="text-gray-700 dark:text-gray-300">
                              {categoryData.transportParams.needAvoidLight ? '需要避光' : '无需避光'}
                            </span>
                          </li>
                          <li className="flex items-center">
                            <i className={`fas fa-${categoryData.transportParams.needVentilation ? 'check-circle text-green-500' : 'times-circle text-red-500'} mr-2`}></i>
                            <span className="text-gray-700 dark:text-gray-300">
                              {categoryData.transportParams.needVentilation ? '需要通风' : '无需通风'}
                            </span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                )}
                
                {selectedTab === 'risks' && (
                  <div>
                    <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">常见风险点与应对</h2>
                    <div className="space-y-4">
                      {categoryData.commonRisks.map((risk, index) => (
                        <motion.div 
                          key={index}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.5, delay: index * 0.1 }}
                          className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg border-l-4 border-orange-500"
                        >
                          <h3 className="text-lg font-semibold mb-2 text-gray-800 dark:text-white">{risk.name}</h3>
                          <p className="text-gray-700 dark:text-gray-300">{risk.solution}</p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}
                
                {selectedTab === 'priorities' && (
                  <div>
                    <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">推荐路线优先级</h2>
                    <div className="space-y-3">
                      {categoryData.recommendedPriorities.map((priority, index) => (
                        <motion.div 
                          key={index}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.5, delay: index * 0.1 }}
                          className="flex items-center p-4 bg-white dark:bg-gray-900 rounded-lg shadow border border-gray-100 dark:border-gray-700"
                        >
                          <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mr-4">
                            <span className="text-blue-600 dark:text-blue-400 font-bold">{index + 1}</span>
                          </div>
                          <span className="text-gray-800 dark:text-white text-lg font-medium">{priority}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}
                
                {selectedTab === 'sampleRoute' && (
                  <div>
                    <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">实战示例</h2>
                    <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-6">
                      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
                        <div className="flex items-center">
                          <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center text-white font-bold mr-4">
                            <i className="fas fa-map-marker-alt"></i>
                          </div>
                          <div>
                            <p className="text-sm text-gray-500 dark:text-gray-400">出发地</p>
                            <p className="text-lg font-semibold text-gray-800 dark:text-white">{categoryData.sampleRoute.origin}</p>
                          </div>
                        </div>
                        
                        <div className="hidden md:block w-16 text-center text-gray-400">
                          <i className="fas fa-arrow-right"></i>
                        </div>
                        
                        <div className="md:hidden w-full h-0.5 bg-gray-300 dark:bg-gray-600 my-3"></div>
                        
                        <div className="flex items-center">
                          <div className="w-10 h-10 rounded-full bg-red-500 flex items-center justify-center text-white font-bold mr-4">
                            <i className="fas fa-flag"></i>
                          </div>
                          <div>
                            <p className="text-sm text-gray-500 dark:text-gray-400">目的地</p>
                            <p className="text-lg font-semibold text-gray-800 dark:text-white">{categoryData.sampleRoute.destination}</p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="mb-6">
                        <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">预计运输时长</p>
                        <p className="text-xl font-bold text-blue-600 dark:text-blue-400">{categoryData.sampleRoute.duration}</p>
                      </div>
                      
                      <div>
                        <p className="text-lg font-semibold mb-3 text-gray-800 dark:text-white">推荐参数</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {categoryData.sampleRoute.parameters.map((param, index) => (
                            <div 
                              key={index}
                              className="p-3 bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700 flex items-center"
                            >
                              <i className="fas fa-check-circle text-green-500 mr-2"></i>
                              <span className="text-gray-700 dark:text-gray-300">{param}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
          
          {/* 侧边栏 */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 sticky top-24"
            >
              <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">
                <i className="fas fa-info-circle mr-2 text-blue-500"></i>方案概要
              </h2>
              
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">最佳温度</p>
                  <p className="text-xl font-bold text-blue-600 dark:text-blue-400">
                    {categoryData.transportParams.temperatureRange[0]}°C ~ {categoryData.transportParams.temperatureRange[1]}°C
                  </p>
                </div>
                
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">最佳湿度</p>
                  <p className="text-xl font-bold text-green-600 dark:text-green-400">
                    {categoryData.transportParams.humidityRange[0]}% ~ {categoryData.transportParams.humidityRange[1]}%
                  </p>
                </div>
                
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">最大运输时长</p>
                  <p className="text-xl font-bold text-orange-600 dark:text-orange-400">
                    {categoryData.transportParams.maxTransportTime}小时
                  </p>
                </div>
                
                <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                  <h3 className="text-lg font-semibold mb-3 text-gray-800 dark:text-white">关键注意事项</h3>
                  <ul className="space-y-2">
                    {categoryData.commonRisks.slice(0, 3).map((risk, index) => (
                      <li key={index} className="flex items-start">
                        <i className="fas fa-exclamation-circle text-orange-500 mt-1 mr-2"></i>
                        <span className="text-sm text-gray-700 dark:text-gray-300">{risk.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                  <button 
                    onClick={handleDownloadDriverCard}
                    className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors duration-200 flex items-center justify-center"
                  >
                    <i className="fas fa-file-pdf mr-2"></i>
                    下载保鲜执行卡片
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

// 添加用于动画的辅助组件
