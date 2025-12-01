import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface EnvironmentParameters {
  temp_min: number;
  temp_max: number;
  humidity_range: [number, number];
  ventilation_mode: string;
}

interface EnvironmentGaugesProps {
  envParams: EnvironmentParameters;
}

export default function EnvironmentGauges({ envParams }: EnvironmentGaugesProps) {
  const [animatedTemp, setAnimatedTemp] = useState(0);
  const [animatedHumidity, setAnimatedHumidity] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  
  // 模拟温湿度数据
  const temperatureData = Array.from({ length: 12 }, (_, i) => ({
    time: `${i}h`,
    temp: envParams.temp_min + Math.random() * (envParams.temp_max - envParams.temp_min)
  }));
  
  const humidityData = Array.from({ length: 12 }, (_, i) => ({
    time: `${i}h`,
    humidity: envParams.humidity_range[0] + Math.random() * (envParams.humidity_range[1] - envParams.humidity_range[0])
  }));
  
  // 数值动画
  useEffect(() => {
    let tempInterval: number;
    let humidityInterval: number;
    
    // 温度动画
    tempInterval = setInterval(() => {
      setAnimatedTemp(prev => {
        const target = (envParams.temp_min + envParams.temp_max) / 2;
        if (Math.abs(prev - target) < 0.1) {
          clearInterval(tempInterval);
          return target;
        }
        return prev + (target - prev) * 0.1;
      });
    }, 50);
    
    // 湿度动画
    humidityInterval = setInterval(() => {
      setAnimatedHumidity(prev => {
        const target = (envParams.humidity_range[0] + envParams.humidity_range[1]) / 2;
        if (Math.abs(prev - target) < 0.1) {
          clearInterval(humidityInterval);
          return target;
        }
        return prev + (target - prev) * 0.1;
      });
    }, 50);
    
    return () => {
      clearInterval(tempInterval);
      clearInterval(humidityInterval);
    };
  }, [envParams]);
  
  // 绘制仪表盘
  const drawGauge = (
    canvas: HTMLCanvasElement, 
    value: number, 
    min: number, 
    max: number, 
    label: string, 
    color: string
  ) => {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    const width = canvas.width;
    const height = canvas.height;
    const centerX = width / 2;
    const centerY = height * 0.7;
    const radius = Math.min(width, height) * 0.35;
    
    // 清空画布
    ctx.clearRect(0, 0, width, height);
    
    // 绘制背景弧线
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, Math.PI * 1.2, Math.PI * 1.8);
    ctx.strokeStyle = '#e5e7eb';
    ctx.lineWidth = 12;
    ctx.stroke();
    
    // 计算当前值在范围内的百分比
    const percentage = (value - min) / (max - min);
    const endAngle = Math.PI * 1.2 + (Math.PI * 0.6 * percentage);
    
    // 绘制进度弧线
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, Math.PI * 1.2, endAngle);
    ctx.strokeStyle = color;
    ctx.lineWidth = 12;
    ctx.lineCap = 'round';
    ctx.stroke();
    
    // 绘制中心点
    ctx.beginPath();
    ctx.arc(centerX, centerY, 6, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    
    // 绘制指针
    const pointerAngle = Math.PI * 1.2 + (Math.PI * 0.6 * percentage);
    const pointerLength = radius * 0.7;
    const pointerX = centerX + Math.cos(pointerAngle) * pointerLength;
    const pointerY = centerY + Math.sin(pointerAngle) * pointerLength;
    
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.lineTo(pointerX, pointerY);
    ctx.strokeStyle = '#374151';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.stroke();
    
    // 绘制数值
    ctx.font = 'bold 24px Arial';
    ctx.fillStyle = '#1f2937';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(
      `${value.toFixed(1)}${label === '温度' ? '°C' : '%'}`,
      centerX,
      centerY - 20
    );
    
    // 绘制标签
    ctx.font = '14px Arial';
    ctx.fillStyle = '#6b7280';
    ctx.fillText(label, centerX, centerY + 40);
    
    // 绘制范围
    ctx.font = '12px Arial';
    ctx.fillStyle = '#9ca3af';
    ctx.fillText(`${min}`, centerX - radius * 0.9, centerY + 25);
    ctx.fillText(`${max}`, centerX + radius * 0.7, centerY + 25);
  };
  
  // 定期更新仪表盘
  useEffect(() => {
    const interval = setInterval(() => {
      if (canvasRef.current) {
        const canvasTemp = canvasRef.current;
        const canvasHumidity = document.getElementById('humidity-gauge') as HTMLCanvasElement;
        
        if (canvasTemp && canvasHumidity) {
          // 添加微小的随机波动使仪表看起来更真实
          const tempWithNoise = animatedTemp + (Math.random() - 0.5) * 0.2;
          const humidityWithNoise = animatedHumidity + (Math.random() - 0.5) * 0.5;
          
          drawGauge(
            canvasTemp, 
            tempWithNoise, 
            envParams.temp_min - 2, 
            envParams.temp_max + 2, 
            '温度', 
            '#3b82f6'
          );
          
          drawGauge(
            canvasHumidity, 
            humidityWithNoise, 
            Math.max(0, envParams.humidity_range[0] - 10), 
            Math.min(100, envParams.humidity_range[1] + 10), 
            '湿度', 
            '#10b981'
          );
        }
      }
    }, 100);
    
    return () => clearInterval(interval);
  }, [animatedTemp, animatedHumidity, envParams]);
  
  return (
    <div className="space-y-6">
      {/* 仪表 */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3">
          <canvas
            ref={canvasRef}
            width={150}
            height={120}
            className="w-full h-auto"
          ></canvas>
        </div>
        
        <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3">
          <canvas
            id="humidity-gauge"
            width={150}
            height={120}
            className="w-full h-auto"
          ></canvas>
        </div>
      </div>
      
      {/* 建议参数 */}
      <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
        <h4 className="text-lg font-medium mb-3 text-gray-700 dark:text-gray-300">
          <i className="fas fa-sliders-h mr-2 text-blue-500"></i>推荐环境参数
        </h4>
        <div className="grid grid-cols-2 gap-2">
          <div className="p-2">
            <p className="text-sm text-gray-500 dark:text-gray-400">温度范围</p>
            <p className="text-lg font-semibold text-blue-600 dark:text-blue-400">{envParams.temp_min}°C ~ {envParams.temp_max}°C</p>
          </div>
          <div className="p-2">
            <p className="text-sm text-gray-500 dark:text-gray-400">湿度范围</p>
            <p className="text-lg font-semibold text-green-600 dark:text-green-400">{envParams.humidity_range[0]}% ~ {envParams.humidity_range[1]}%</p>
          </div>
          <div className="p-2">
            <p className="text-sm text-gray-500 dark:text-gray-400">通风模式</p>
            <p className="text-lg font-semibold text-purple-600 dark:text-purple-400">{envParams.ventilation_mode}</p>
          </div>
          <div className="p-2">
            <p className="text-sm text-gray-500 dark:text-gray-400">制冷功率</p>
            <p className="text-lg font-semibold text-orange-600 dark:text-orange-400">
              {Math.round(((envParams.temp_max - envParams.temp_min) / 10) * 100)}%
            </p>
          </div>
        </div>
      </div>
      
      {/* 历史曲线 */}
      <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
        <h4 className="text-lg font-medium mb-3 text-gray-700 dark:text-gray-300">
          <i className="fas fa-chart-line mr-2 text-blue-500"></i>环境参数趋势
        </h4>
        <div className="grid grid-cols-1 gap-4">
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">温度变化</p>
            <div className="h-32">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={temperatureData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="time" tick={{ fontSize: 10 }} />
                  <YAxis domain={[envParams.temp_min - 2, envParams.temp_max + 2]} tick={{ fontSize: 10 }} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'white', borderRadius: '8px', border: '1px solid #e5e7eb' }}
                    formatter={(value) => [`${value}°C`, '温度']}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="temp" 
                    stroke="#3b82f6" 
                    strokeWidth={2} 
                    dot={false} 
                    activeDot={{ r: 6 }} 
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
          
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">湿度变化</p>
            <div className="h-32">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={humidityData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="time" tick={{ fontSize: 10 }} />
                  <YAxis domain={[Math.max(0, envParams.humidity_range[0] - 10), Math.min(100, envParams.humidity_range[1] + 10)]} tick={{ fontSize: 10 }} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'white', borderRadius: '8px', border: '1px solid #e5e7eb' }}
                    formatter={(value) => [`${value}%`, '湿度']}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="humidity" 
                    stroke="#10b981" 
                    strokeWidth={2} 
                    dot={false} 
                    activeDot={{ r: 6 }} 
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}