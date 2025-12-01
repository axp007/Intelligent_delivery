import { useState } from 'react';
import { motion } from 'framer-motion';

interface RouteSegment {
  segment_id: string;
  start: string;
  end: string;
  est_temp: number;
  est_vibe: number;
  traffic_score: number;
}

interface MapVisualizationProps {
  route: RouteSegment[];
}

export default function MapVisualization({ route }: MapVisualizationProps) {
  const [hoveredSegment, setHoveredSegment] = useState<RouteSegment | null>(null);
  
  // 根据温度获取颜色
  const getTemperatureColor = (temp: number) => {
    if (temp < 0) return 'bg-blue-600';
    if (temp < 5) return 'bg-blue-400';
    if (temp < 10) return 'bg-teal-400';
    if (temp < 15) return 'bg-green-400';
    if (temp < 20) return 'bg-yellow-400';
    if (temp < 25) return 'bg-orange-400';
    return 'bg-red-500';
  };
  
  // 获取交通评分文字
  const getTrafficStatus = (score: number) => {
    if (score >= 80) return '畅通';
    if (score >= 60) return '一般';
    if (score >= 40) return '拥堵';
    return '严重拥堵';
  };
  
  // 获取交通评分颜色
  const getTrafficColor = (score: number) => {
    if (score >= 80) return 'text-green-500';
    if (score >= 60) return 'text-yellow-500';
    if (score >= 40) return 'text-orange-500';
    return 'text-red-500';
  };
  
  // 获取振动等级文字
  const getVibrationLevel = (vibe: number) => {
    if (vibe <= 1) return '低';
    if (vibe <= 2) return '中';
    return '高';
  };
  
  // 获取振动等级颜色
  const getVibrationColor = (vibe: number) => {
    if (vibe <= 1) return 'text-green-500';
    if (vibe <= 2) return 'text-yellow-500';
    return 'text-orange-500';
  };
  
  return (
    <div className="relative h-64 w-full bg-gray-200 dark:bg-gray-700 rounded-lg overflow-hidden">
      {/* 简化的地图背景 */}
      <div className="absolute inset-0 bg-[url('https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Simplified+map+background+for+route+visualization&sign=bcb06abf8aef6f4f0b6d4984aee481dd')] bg-cover bg-center opacity-60"></div>
      
      {/* 路线分段显示 */}
      <div className="absolute inset-0 flex items-center justify-center p-4">
        {route.length > 0 && (
          <div className="w-full h-full relative">
            {/* 绘制路线分段 */}
            {route.map((segment, index) => (
              <motion.div
                key={segment.segment_id}
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1, delay: index * 0.3 }}
                className="absolute"
                style={{
                  width: `${80 / route.length}%`,
                  top: '50%',
                  left: `${10 + (index * 80 / route.length)}%`,
                  transform: 'translate(-50%, -50%)',
                }}
                onMouseEnter={() => setHoveredSegment(segment)}
                onMouseLeave={() => setHoveredSegment(null)}
              >
                <div className={`h-3 rounded-full ${getTemperatureColor(segment.est_temp)} cursor-pointer transition-all duration-300 hover:h-4 shadow-md`}></div>
              </motion.div>
            ))}
            
            {/* 起点 */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="absolute left-10 top-1/2 transform -translate-y-1/2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white font-bold shadow-lg"
            >
              <i className="fas fa-map-marker-alt"></i>
            </motion.div>
            
            {/* 终点 */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: route.length * 0.3 }}
              className="absolute right-10 top-1/2 transform -translate-y-1/2 w-8 h-8 bg-red-500 rounded-full flex items-center justify-center text-white font-bold shadow-lg"
            >
              <i className="fas fa-flag"></i>
            </motion.div>
            
            {/* 温度图例 */}
            <div className="absolute bottom-4 left-4 right-4 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-lg p-3 shadow-md">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-blue-600 rounded-full mr-1"></div>
                  <span className="text-gray-600 dark:text-gray-300">-10°C</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-blue-400 rounded-full mr-1"></div>
                  <span className="text-gray-600 dark:text-gray-300">0°C</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-green-400 rounded-full mr-1"></div>
                  <span className="text-gray-600 dark:text-gray-300">10°C</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-yellow-400 rounded-full mr-1"></div>
                  <span className="text-gray-600 dark:text-gray-300">20°C</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-red-500 rounded-full mr-1"></div>
                  <span className="text-gray-600 dark:text-gray-300">30°C+</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      
      {/* 悬停信息 */}
      {hoveredSegment && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute z-10 left-1/2 bottom-20 transform -translate-x-1/2 bg-white dark:bg-gray-800 rounded-lg shadow-xl p-4 w-64"
        >
          <h4 className="text-sm font-semibold text-gray-800 dark:text-white mb-2">
            路段 {hoveredSegment.start} → {hoveredSegment.end}
          </h4>
          <div className="space-y-1">
            <div className="flex justify-between items-center text-xs">
              <span className="text-gray-600 dark:text-gray-400">预估温度:</span>
              <span className={`font-medium ${getTemperatureColor(hoveredSegment.est_temp).replace('bg-', 'text-')}`}>
                {hoveredSegment.est_temp}°C
              </span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-gray-600 dark:text-gray-400">振动等级:</span>
              <span className={getVibrationColor(hoveredSegment.est_vibe)}>
                {getVibrationLevel(hoveredSegment.est_vibe)}
              </span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-gray-600 dark:text-gray-400">交通状况:</span>
              <span className={getTrafficColor(hoveredSegment.traffic_score)}>
                {getTrafficStatus(hoveredSegment.traffic_score)}
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}