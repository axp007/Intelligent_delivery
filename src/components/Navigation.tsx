import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

interface NavigationProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export default function Navigation({ activeSection, setActiveSection }: NavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  
  // 监听滚动位置更新活动章节
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100;
      
      const sections = [
        { id: 'overview', element: document.getElementById('overview') },
        { id: 'input-section', element: document.getElementById('input-section') },
        { id: 'category-section', element: document.getElementById('category-section') },
        // 其他章节ID
      ];
      
      for (const section of sections) {
        if (section.element) {
          const { offsetTop, offsetHeight } = section.element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [setActiveSection]);
  
  const scrollToSection = (sectionId: string) => {
    setIsMenuOpen(false);
    const section = document.getElementById(sectionId);
    if (section) {
      window.scrollTo({
        top: section.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };
  
  const navItems = [
    { id: 'overview', label: '概览', icon: 'fas fa-home' },
    { id: 'input-section', label: '农产品输入', icon: 'fas fa-keyboard' },
    { id: 'category-section', label: '分类方案', icon: 'fas fa-list-ul' },
    { id: 'architecture', label: '技术架构', icon: 'fas fa-sitemap', isLink: true },
    { id: 'scenarios', label: '场景演示', icon: 'fas fa-film', isLink: true },
    { id: 'monitoring', label: '监控执行', icon: 'fas fa-chart-line', isLink: true },
    { id: 'cta', label: '申请Demo', icon: 'fas fa-calendar-check', isButton: true },
  ];
  
  return (
    <header className="fixed top-0 left-0 w-full bg-white/90 dark:bg-gray-900/90 backdrop-blur-md z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center">
              <i className="fas fa-truck-loading text-blue-600 text-2xl mr-2"></i>
              <span className="font-bold text-xl text-gray-800 dark:text-white">鲜运智能调度系统</span>
            </div>
            
            {/* 桌面导航 */}
            <nav className="hidden md:flex ml-10 space-x-8">
              {navItems.map((item) => {
                if (item.isButton) {
                  return (
                    <button
                      key={item.id}
                      className="inline-flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 transition-colors duration-200"
                      onClick={() => {
                        if (item.id === 'cta') {
                          document.querySelector('footer')?.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                    >
                      <i className={`${item.icon} mr-2`}></i>
                      {item.label}
                    </button>
                  );
                }
                
                return (
                  <a
                    key={item.id}
                    href={item.isLink ? `/${item.id}` : `#${item.id}`}
                    className={`inline-flex items-center px-1 pt-1 text-sm font-medium transition-colors duration-200 ${
                      activeSection === item.id
                        ? 'text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400'
                        : 'text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400'
                    }`}
                    onClick={(e) => {
                      e.preventDefault();
                      if (item.isLink) {
                        navigate(`/${item.id}`);
                      } else {
                        scrollToSection(item.id);
                      }
                    }}
                  >
                    <i className={`${item.icon} mr-2`}></i>
                    {item.label}
                  </a>
                );
              })}
            </nav>
          </div>
          
          {/* 移动端菜单按钮 */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-800 focus:outline-none"
            >
              <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'} text-xl`}></i>
            </button>
          </div>
        </div>
      </div>
      
      {/* 移动端导航菜单 */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white dark:bg-gray-900 shadow-lg overflow-hidden"
          >
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navItems.map((item) => {
                if (item.isButton) {
                  return (
                    <button
                      key={item.id}
                      className="w-full inline-flex items-center px-3 py-2 mt-2 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 transition-colors duration-200"
                      onClick={() => {
                        if (item.id === 'cta') {
                          document.querySelector('footer')?.scrollIntoView({ behavior: 'smooth' });
                        }
                        setIsMenuOpen(false);
                      }}
                    >
                      <i className={`${item.icon} mr-3`}></i>
                      {item.label}
                    </button>
                  );
                }
                
                return (
                  <a
                    key={item.id}
                    href={item.isLink ? `/${item.id}` : `#${item.id}`}
                    className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium ${
                      activeSection === item.id
                        ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                        : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-blue-600 dark:hover:text-blue-400'
                    }`}
                    onClick={(e) => {
                      e.preventDefault();
                      if (item.isLink) {
                        navigate(`/${item.id}`);
                      } else {
                        scrollToSection(item.id);
                      }
                      setIsMenuOpen(false);
                    }}
                  >
                    <i className={`${item.icon} mr-3`}></i>
                    {item.label}
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}