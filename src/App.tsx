import { Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";
import { useState } from "react";
import { AuthContext } from '@/contexts/authContext';
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ProductCategoryPage from "@/pages/ProductCategoryPage";
import MonitoringPage from "@/pages/MonitoringPage";
import ArchitecturePage from "@/pages/ArchitecturePage";
import ScenariosPage from "@/pages/ScenariosPage";

// 模拟API调用的类型定义
export interface SimulationRequest {
  product_category: string;
  origin: string;
  destination: string;
  departure_time: string;
  transport_mode: string;
  priority: string;
}

export interface SimulationResponse {
  route: Array<{
    segment_id: string;
    start: string;
    end: string;
    est_temp: number;
    est_vibe: number;
    traffic_score: number;
  }>;
  recommended_env: {
    temp_min: number;
    temp_max: number;
    humidity_range: [number, number];
    ventilation_mode: string;
  };
  loss_prediction: {
    percentage: number;
    confidence: number;
  };
  alerts: Array<{
    level: 'red' | 'orange' | 'green';
    message: string;
  }>;
  plan_id: string;
}

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeSection, setActiveSection] = useState("overview");

  const logout = () => {
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider
      value={{ isAuthenticated, setIsAuthenticated, logout }}
    >
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-blue-950">
        <Navigation activeSection={activeSection} setActiveSection={setActiveSection} />
        
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home setActiveSection={setActiveSection} />} />
          <Route path="/category/:categoryName" element={<ProductCategoryPage />} />
          <Route path="/monitoring" element={<MonitoringPage />} />
          <Route path="/architecture" element={<ArchitecturePage />} />
          <Route path="/scenarios" element={<ScenariosPage />} />
          {/* 为所有未定义的路由添加默认重定向到首页，确保不会出现404页面 */}
          <Route path="*" element={<Home setActiveSection={setActiveSection} />} />
        </Routes>
      </main>
        
        <Footer />
      </div>
    </AuthContext.Provider>
  );
}
