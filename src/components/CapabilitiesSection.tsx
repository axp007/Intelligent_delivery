import { motion } from 'framer-motion';

export default function CapabilitiesSection() {
  const capabilities = [
    {
      title: "实时路线优化",
      description: "综合考虑温湿度、路况、天气和时段，为您规划最佳运输路线",
      icon: "fas fa-route",
      color: "from-blue-500 to-blue-600",
      gradient: "bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20"
    },
    {
      title: "环境闭环控制",
      description: "智能调节车厢或集装箱内的温度、湿度、通风和减震系统",
      icon: "fas fa-temperature-high",
      color: "from-green-500 to-green-600",
      gradient: "bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20"
    },
    {
      title: "分品类保鲜模组",
      description: "为不同种类的农产品提供专属的保鲜策略和参数设置",
      icon: "fas fa-apple-alt",
      color: "from-purple-500 to-purple-600",
      gradient: "bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20"
    },
    {
      title: "损耗预测与预警",
      description: "多维度风险评分，提前预测可能的损耗并发出预警",
      icon: "fas fa-chart-line",
      color: "from-orange-500 to-orange-600",
      gradient: "bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20"
    }
  ];
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      {capabilities.map((capability, index) => (
        <motion.div
          key={capability.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          viewport={{ once: true }}
          whileHover={{ y: -5, transition: { duration: 0.2 } }}
          className={`rounded-xl shadow-md p-6 ${capability.gradient} border border-gray-100 dark:border-gray-700`}
        >
          <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${capability.color} flex items-center justify-center mb-6`}>
            <i className={`${capability.icon} text-white text-2xl`}></i>
          </div>
          <h3 className="text-xl font-semibold mb-3 text-gray-800 dark:text-white">{capability.title}</h3>
          <p className="text-gray-600 dark:text-gray-400">
            {capability.description}
          </p>
        </motion.div>
      ))}
    </div>
  );
}