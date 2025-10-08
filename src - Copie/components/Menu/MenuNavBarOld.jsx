import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronDown, 
  Menu, 
  X, 
  Home,
  ArrowRight,
  Database,
  FileText,
  BarChart3,
  BookOpen,
  Users,
  Globe
} from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import api from '../../services/api';

const MenuNavBar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState(null);
  const [activeMenu, setActiveMenu] = useState(null);
  const [menuData, setMenuData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const menuRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Fetch des données du menu depuis l'API
  useEffect(() => {
    const fetchMenuData = async () => {
      try {
        setLoading(true);
        const response = await api.get('/megamenu');
        const apiData = response.data;
        
        // Transformer les données de l'API en structure organisée
        const organizedData = transformApiDataToMenu(apiData);
        setMenuData(organizedData);
        
      } catch (error) {
        console.error("Erreur lors du chargement du menu:", error);
        setError("Erreur de chargement du menu");
        // Charger des données de fallback
        setMenuData(getFallbackMenuData());
      } finally {
        setLoading(false);
      }
    };

    fetchMenuData();
  }, []);

  // Données de fallback si l'API échoue
  const getFallbackMenuData = () => {
    return [
      {
        id: 'home',
        label: 'Accueil',
        icon: Home,
        href: '/',
        type: 'simple'
      },
      {
        id: 'publications-instat',
        label: 'Publications INSTAT',
        icon: BarChart3,
        type: 'mega',
        submenu: [
          {
            id: 'enquetes',
            label: 'Enquêtes et recensements',
            description: 'Données des principales enquêtes',
            sectors: [
              {
                id: 'rgph',
                title: 'Recensements',
                description: 'Données des recensements',
                items: [
                  {
                    id: 'rgph3',
                    label: 'RGPH-3',
                    href: '/publications/rgph3',
                    description: 'Recensement Général de la Population et de l\'Habitation',
                    isCollection: true
                  }
                ]
              }
            ]
          }
        ]
      }
    ];
  };

  // Gestion des clics en dehors du menu
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMobileMenuOpen(false);
        setActiveSubmenu(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Déterminer le menu actif basé sur l'URL
  useEffect(() => {
    const currentPath = location.pathname;
    
    const findActiveMenu = (items) => {
      for (const item of items) {
        if (item.href === currentPath) {
          return item.id;
        }
        if (item.submenu) {
          for (const subItem of item.submenu) {
            if (subItem.sectors) {
              for (const sector of subItem.sectors) {
                for (const sectorItem of sector.items) {
                  if (sectorItem.href === currentPath) {
                    return item.id;
                  }
                }
              }
            }
          }
        }
      }
      return null;
    };

    setActiveMenu(findActiveMenu(menuData));
  }, [location.pathname, menuData]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    setActiveSubmenu(null);
  };

  const toggleSubmenu = (menuId) => {
    setActiveSubmenu(activeSubmenu === menuId ? null : menuId);
  };

  const handleNavigation = (href) => {
    if (href) {
      navigate(href);
      setIsMobileMenuOpen(false);
      setActiveSubmenu(null);
    }
  };

  const handleSubmenuItemClick = (href) => {
    navigate(href);
    setIsMobileMenuOpen(false);
    setActiveSubmenu(null);
  };

  const isActiveMenu = (menuItem) => {
    return activeMenu === menuItem.id;
  };

  // Animations
  const mobileMenuVariants = {
    closed: { opacity: 0, x: "100%", transition: { duration: 0.3, ease: "easeInOut" } },
    open: { opacity: 1, x: 0, transition: { duration: 0.3, ease: "easeInOut" } }
  };

  const submenuVariants = {
    closed: { opacity: 0, height: 0, transition: { duration: 0.2, ease: "easeInOut" } },
    open: { opacity: 1, height: "auto", transition: { duration: 0.2, ease: "easeInOut" } }
  };

  const menuItemVariants = {
    closed: { opacity: 0, x: -20 },
    open: { opacity: 1, x: 0 }
  };

  const staggerContainer = {
    open: { transition: { staggerChildren: 0.1 } },
    closed: { transition: { staggerChildren: 0.05, staggerDirection: -1 } }
  };

  const megaMenuVariants = {
    closed: { opacity: 0, y: 10, scale: 0.95 },
    open: { opacity: 1, y: 0, scale: 1 }
  };

  if (loading) {
    return (
      <nav className="bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200/50 relative z-50 sticky top-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0">
              <div className="flex items-center space-x-2 text-2xl font-bold text-gray-800">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">IM</span>
                </div>
                <span>INSTAT</span>
              </div>
            </div>
            <div className="hidden lg:flex space-x-1">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="animate-pulse bg-gray-200 h-8 w-24 rounded-full"></div>
              ))}
            </div>
          </div>
        </div>
      </nav>
    );
  }

  return (
    <nav 
      ref={menuRef}
      className="bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200/50 relative z-50 sticky top-0"
    >
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <button 
              onClick={() => handleNavigation('/')}
              className="flex items-center space-x-2 text-xl font-bold text-gray-800 hover:text-blue-600 transition-colors duration-200"
            >
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Globe size={18} className="text-white" />
              </div>
              <span>INSTAT Madagascar</span>
            </button>
          </div>

          {/* Menu Desktop */}
          <div className="hidden lg:flex items-center space-x-1">
            {menuData.map((menuItem) => (
              <div 
                key={menuItem.id}
                className="relative group"
                onMouseEnter={() => menuItem.type === 'mega' && setActiveSubmenu(menuItem.id)}
                onMouseLeave={() => setActiveSubmenu(null)}
              >
                <button 
                  onClick={() => menuItem.type === 'simple' && handleNavigation(menuItem.href)}
                  className={`
                    flex items-center space-x-2 font-medium transition-all duration-200 py-2 px-4 rounded-lg
                    ${isActiveMenu(menuItem) 
                      ? 'text-blue-600 bg-blue-50 border border-blue-200' 
                      : menuItem.isHighlighted
                      ? 'text-white bg-gradient-to-r from-orange-500 to-pink-500 shadow-lg'
                      : 'text-gray-700 hover:text-blue-600 hover:bg-gray-100'
                    }
                    ${menuItem.type === 'mega' ? 'pr-3' : ''}
                  `}
                >
                  {menuItem.icon && React.createElement(menuItem.icon, { size: 18 })}
                  <span>{menuItem.label}</span>
                  {menuItem.type === 'mega' && (
                    <motion.span
                      animate={{ rotate: activeSubmenu === menuItem.id ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronDown size={16} />
                    </motion.span>
                  )}
                </button>

                {/* Mega Menu Desktop */}
                {menuItem.type === 'mega' && (
                  <AnimatePresence>
                    {activeSubmenu === menuItem.id && (
                      <motion.div
                        variants={megaMenuVariants}
                        initial="closed"
                        animate="open"
                        exit="closed"
                        className="absolute left-0 mt-2 w-[800px] bg-white rounded-xl shadow-2xl border border-gray-200/50 py-6 z-50 backdrop-blur-sm max-h-[80vh] overflow-y-auto"
                      >
                        <div className="grid grid-cols-2 gap-8 px-6">
                          {menuItem.submenu.map((subItem) => (
                            <div key={subItem.id} className="space-y-4">
                              {/* En-tête du sous-menu */}
                              <div className="border-b border-gray-100 pb-3">
                                <h3 className="font-semibold text-gray-900 text-lg">
                                  {subItem.label}
                                </h3>
                                {subItem.description && (
                                  <p className="text-sm text-gray-600 mt-1">
                                    {subItem.description}
                                  </p>
                                )}
                              </div>

                              {/* Secteurs */}
                              {subItem.sectors?.map((sector) => (
                                <div key={sector.id} className="space-y-3">
                                  <div className="space-y-1">
                                    <h4 className="font-medium text-gray-800 text-sm">
                                      {sector.title}
                                    </h4>
                                    {sector.description && (
                                      <p className="text-xs text-gray-500">
                                        {sector.description}
                                      </p>
                                    )}
                                  </div>
                                  
                                  {/* Items du secteur */}
                                  <div className="space-y-1">
                                    {sector.items.map((item) => (
                                      <button
                                        key={item.id}
                                        onClick={() => handleSubmenuItemClick(item.href)}
                                        className="flex items-center justify-between w-full p-3 text-sm text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200 group/item border border-transparent hover:border-blue-200"
                                      >
                                        <div className="text-left flex-1">
                                          <div className="font-medium flex items-center space-x-2">
                                            <span>{item.label}</span>
                                            {item.isNew && (
                                              <span className="bg-green-500 text-white text-xs px-2 py-0.5 rounded-full">Nouveau</span>
                                            )}
                                            {item.isCollection && (
                                              <span className="bg-purple-500 text-white text-xs px-2 py-0.5 rounded-full">Collection</span>
                                            )}
                                          </div>
                                          {item.description && (
                                            <div className="text-xs text-gray-500 mt-1">
                                              {item.description}
                                            </div>
                                          )}
                                        </div>
                                        <ArrowRight size={14} className="opacity-0 group-hover/item:opacity-100 transition-opacity flex-shrink-0" />
                                      </button>
                                    ))}
                                  </div>
                                </div>
                              ))}
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            ))}
          </div>

          {/* Bouton mobile */}
          <div className="lg:hidden">
            <button
              onClick={toggleMobileMenu}
              className="p-2 rounded-lg text-gray-700 hover:text-blue-600 hover:bg-gray-100 transition-all duration-200"
            >
              <motion.div
                animate={isMobileMenuOpen ? "open" : "closed"}
                transition={{ duration: 0.3 }}
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </motion.div>
            </button>
          </div>
        </div>

        {/* Menu Mobile */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              variants={mobileMenuVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className="lg:hidden min-h-screen fixed inset-y-0 right-0 w-full max-w-sm bg-white/95 backdrop-blur-md shadow-xl border-l border-gray-200/50 overflow-y-auto z-40"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-8">
                  <button 
                    onClick={() => handleNavigation('/')}
                    className="flex items-center space-x-2 text-xl font-bold text-gray-800"
                  >
                    <div className="w-6 h-6 bg-gradient-to-r from-blue-600 to-purple-600 rounded flex items-center justify-center">
                      <Globe size={14} className="text-white" />
                    </div>
                    <span>INSTAT</span>
                  </button>
                </div>

                <motion.ul
                  variants={staggerContainer}
                  initial="closed"
                  animate="open"
                  className="space-y-1"
                >
                  {menuData.map((menuItem) => (
                    <motion.li
                      key={menuItem.id}
                      variants={menuItemVariants}
                      className="border-b border-gray-100/50 last:border-b-0"
                    >
                      <div className="flex flex-col">
                        <button
                          onClick={() => menuItem.type === 'mega' ? toggleSubmenu(menuItem.id) : handleNavigation(menuItem.href)}
                          className={`
                            flex justify-between items-center w-full py-4 text-left font-medium transition-all duration-200 rounded-lg px-3
                            ${isActiveMenu(menuItem) 
                              ? 'text-blue-600 bg-blue-50' 
                              : menuItem.isHighlighted
                              ? 'text-white bg-gradient-to-r from-orange-500 to-pink-500'
                              : 'text-gray-700 hover:text-blue-600 hover:bg-gray-100'
                            }
                          `}
                        >
                          <div className="flex items-center space-x-3">
                            {menuItem.icon && React.createElement(menuItem.icon, { size: 18 })}
                            <span>{menuItem.label}</span>
                            {menuItem.isHighlighted && (
                              <span className="bg-white/20 text-white text-xs px-2 py-0.5 rounded-full">Nouveau</span>
                            )}
                          </div>
                          {menuItem.type === 'mega' && (
                            <motion.span
                              animate={{ rotate: activeSubmenu === menuItem.id ? 180 : 0 }}
                              transition={{ duration: 0.2 }}
                            >
                              <ChevronDown size={16} />
                            </motion.span>
                          )}
                        </button>

                        {/* Sous-menu Mobile */}
                        <AnimatePresence>
                          {menuItem.type === 'mega' && activeSubmenu === menuItem.id && (
                            <motion.div
                              variants={submenuVariants}
                              initial="closed"
                              animate="open"
                              exit="closed"
                              className="overflow-hidden"
                            >
                              <div className="py-4 space-y-6 pl-4 border-l-2 border-blue-200 ml-3">
                                {menuItem.submenu.map((subItem) => (
                                  <div key={subItem.id} className="space-y-4">
                                    <div>
                                      <h3 className="font-semibold text-gray-900 text-base">
                                        {subItem.label}
                                      </h3>
                                      {subItem.description && (
                                        <p className="text-sm text-gray-600 mt-1">
                                          {subItem.description}
                                        </p>
                                      )}
                                    </div>

                                    {subItem.sectors?.map((sector) => (
                                      <div key={sector.id} className="space-y-3">
                                        <div>
                                          <h4 className="font-medium text-gray-800 text-sm">
                                            {sector.title}
                                          </h4>
                                          {sector.description && (
                                            <p className="text-xs text-gray-500 mt-1">
                                              {sector.description}
                                            </p>
                                          )}
                                        </div>
                                        
                                        <div className="space-y-2">
                                          {sector.items.map((item) => (
                                            <button
                                              key={item.id}
                                              onClick={() => handleSubmenuItemClick(item.href)}
                                              className="flex items-center space-x-3 w-full py-3 px-3 text-sm text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200 border border-transparent hover:border-blue-200"
                                            >
                                              <div className="text-left flex-1">
                                                <div className="font-medium flex items-center space-x-2">
                                                  <span>{item.label}</span>
                                                  {item.isNew && (
                                                    <span className="bg-green-500 text-white text-xs px-2 py-0.5 rounded-full">Nouveau</span>
                                                  )}
                                                  {item.isCollection && (
                                                    <span className="bg-purple-500 text-white text-xs px-2 py-0.5 rounded-full">Collection</span>
                                                  )}
                                                </div>
                                                {item.description && (
                                                  <div className="text-xs text-gray-500 mt-1">
                                                    {item.description}
                                                  </div>
                                                )}
                                              </div>
                                              <ArrowRight size={14} className="flex-shrink-0" />
                                            </button>
                                          ))}
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </motion.li>
                  ))}
                </motion.ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Overlay mobile */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="lg:hidden fixed inset-0 bg-black/20 backdrop-blur-sm z-30"
            />
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

export default MenuNavBar;