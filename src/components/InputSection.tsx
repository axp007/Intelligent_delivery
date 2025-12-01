import { useState } from 'react';
import { motion } from 'framer-motion';
import { SimulationRequest } from '@/App';

interface InputSectionProps {
  onSimulate: (request: SimulationRequest) => void;
  isSimulating: boolean;
}

export default function InputSection({ onSimulate, isSimulating }: InputSectionProps) {
  const [formData, setFormData] = useState<SimulationRequest>({
    product_category: '',
    origin: '',
    destination: '',
    departure_time: '',
    transport_mode: '',
    priority: ''
  });
  
  const [selectedQuickCategory, setSelectedQuickCategory] = useState<string | null>(null);
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // 如果选择了品类，清除快速品类选择
    if (name === 'product_category') {
      setSelectedQuickCategory(null);
    }
  };
  
  const handleQuickCategorySelect = (category: string) => {
    setSelectedQuickCategory(category);
    setFormData(prev => ({
      ...prev,
      product_category: category
    }));
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // 表单验证
    if (!formData.product_category || !formData.origin || !formData.destination || !formData.departure_time || !formData.transport_mode || !formData.priority) {
      alert('请填写所有必填字段');
      return;
    }
    
    onSimulate(formData);
  };
  
  // 常用品类快速选择
  const quickCategories = [
    '草莓', '苹果', '香蕉', '叶菜', '根茎', '海鲜', '生肉', '奶制品'
  ];
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 input-form"
    >
      <h3 className="text-xl font-semibold mb-6 text-gray-800 dark:text-white">
        <i className="fas fa-keyboard mr-2 text-blue-500"></i>运输参数设置
      </h3>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* 品类选择 */}
        <div>
          <label htmlFor="product_category" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            农产品品类 <span className="text-red-500">*</span>
          </label>
          
          {/* 常用品类快速选择 */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3">
            {quickCategories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => handleQuickCategorySelect(category)}
                className={`px-3 py-2 text-sm rounded-md transition-colors duration-200 ${
                  selectedQuickCategory === category
                    ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 font-medium'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
          
          {/* 完整品类下拉选择 */}
          <select
            id="product_category"
            name="product_category"
            value={formData.product_category}
            onChange={handleInputChange}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-800 dark:text-white"
          >
            <option value="">请选择农产品品类</option>
            <option value="水果">水果</option>
            <option value="蔬菜">蔬菜</option>
            <option value="叶菜">叶菜</option>
            <option value="根茎">根茎</option>
            <option value="坚果">坚果</option>
            <option value="谷物">谷物</option>
            <option value="海鲜">海鲜</option>
            <option value="生肉">生肉</option>
            <option value="奶制品">奶制品</option>
            <option value="鲜花">鲜花</option>
            <option value="活体动物">活体动物</option>
            <option value="中草药">中草药</option>
          </select>
        </div>
        
        {/* 出发地 */}
        <div>
          <label htmlFor="origin" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            出发地 <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="origin"
            name="origin"
            value={formData.origin}
            onChange={handleInputChange}
            placeholder="输入出发地地址或经纬度"
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-800 dark:text-white"
          />
        </div>
        
        {/* 目的地 */}
        <div>
          <label htmlFor="destination" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            目的地 <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="destination"
            name="destination"
            value={formData.destination}
            onChange={handleInputChange}
            placeholder="输入目的地地址或经纬度"
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-800 dark:text-white"
          />
        </div>
        
        {/* 预计出发时间 */}
        <div>
          <label htmlFor="departure_time" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            预计出发时间 <span className="text-red-500">*</span>
          </label>
          <input
            type="datetime-local"
            id="departure_time"
            name="departure_time"
            value={formData.departure_time}
            onChange={handleInputChange}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-800 dark:text-white"
          />
        </div>
        
        {/* 运输方式 */}
        <div>
          <label htmlFor="transport_mode" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            运输方式 <span className="text-red-500">*</span>
          </label>
          <select
            id="transport_mode"
            name="transport_mode"
            value={formData.transport_mode}
            onChange={handleInputChange}className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-800 dark:text-white"
          >
            <option value="">请选择运输方式</option>
            <option value="冷藏车">冷藏车</option>
            <option value="常温车">常温车</option>
            <option value="保温箱">保温箱</option>
            <option value="集装箱">集装箱</option>
            <option value="航空">航空</option>
            <option value="铁路">铁路</option>
          </select>
        </div>
        
        {/* 优先策略 */}
        <div>
          <label htmlFor="priority" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            优先策略 <span className="text-red-500">*</span>
          </label>
          <select
            id="priority"
            name="priority"
            value={formData.priority}
            onChange={handleInputChange}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-800 dark:text-white"
          >
            <option value="">请选择优先策略</option>
            <option value="最快">最快</option>
            <option value="最低损耗">最低损耗</option>
            <option value="最低成本">最低成本</option>
            <option value="保持鲜度优先">保持鲜度优先</option>
          </select>
        </div>
        
        {/* 提交按钮 */}
        <motion.button
          type="submit"
          disabled={isSimulating}
          className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors duration-200 flex items-center justify-center"
          whileHover={!isSimulating ? { scale: 1.02 } : {}}
          whileTap={!isSimulating ? { scale: 0.98 } : {}}
        >
          {isSimulating ? (
            <>
              <i className="fas fa-spinner fa-spin mr-2"></i>
              计算中...
            </>
          ) : (
            <>
              <i className="fas fa-calculator mr-2"></i>
              开始模拟
            </>
          )}
        </motion.button>
      </form>
    </motion.div>
  );
}