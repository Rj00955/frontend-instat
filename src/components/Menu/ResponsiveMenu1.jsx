import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronDown, 
  Menu, 
  X, 
  Home,
  Package,
  Lightbulb,
  FileText,
  Building,
  ArrowRight,
  Shield,
  Users,
  Globe,
  BarChart3,
  BookOpen,
  TrendingUp
} from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import api from '../../services/api';

const ResponsiveMenu = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState(null);
  const [activeMenu, setActiveMenu] = useState(null);
  const [dynamicMenuData, setDynamicMenuData] = useState([]);
  const [loading, setLoading] = useState(true);
  const menuRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Icônes mapping pour les menus dynamiques
  const menuIcons = {
    'statistiques': BarChart3,
    'enquetes-et-recensements': FileText,
    'etudes-et-analyses': BookOpen,
    'annuaires-statistiques': TrendingUp,
    'default': Package
  };

  // Transformer les données de l'API en format compatible avec le menu
  const transformApiDataToMenu = (apiData) => {
    if (!apiData || !apiData.menus) return [];

    return [
      {
        id: 'home',
        label: 'Accueil',
        icon: Home,
        href: '/'
      },
      {
        id: 'rgph-3',
        label: 'Thèmes & Bases de données RGPH-3',
        icon: Home,
        href: '/themes-rgph'
      },
      {
        id: 'publications-instat',
        label: apiData.name || 'Publications INSTAT',
        icon: menuIcons[apiData.group] || menuIcons.default,
        submenu: apiData.menus.map(menu => ({
          id: `menu-${menu.id}`,
          label: menu.label,
          icon: menuIcons[menu.slug] || menuIcons.default,
          category: [
            {
              title: menu.label,
              items: menu.submenu?.map(subItem => ({
                id: subItem.id,
                label: subItem.label,
                href: `/${subItem.href}`,
                description: `Publications ${subItem.label}`,
                isCollection: subItem.isCollection
              })) || []
            }
          ]
        }))
      },
      // Vous pouvez garder vos autres menus statiques ou les rendre dynamiques aussi
      {
        id: 'solutions',
        label: 'Solutions',
        icon: Lightbulb,
        submenu: [
          { 
            id: 'by-industry', 
            label: 'Par Industrie',
            icon: Building,
            category: [
              {
                title: 'Secteurs',
                items: [
                  { 
                    id: 'finance', 
                    label: 'Finance', 
                    href: '/finance',
                    description: 'Solutions bancaires et financières'
                  }
                ]
              }
            ]
          }
        ]
      }
    ];
  };

  // Fetch des données dynamiques
  useEffect(() => {
    const fetchMenuData = async () => {
      try {
        setLoading(true);
        const response = await api.get("/megamenu"); // ou l'endpoint de votre API
        const apiData = response.data;
        
        console.log("Données reçues de l'API:", apiData);
        
        const transformedData = transformApiDataToMenu(apiData);
        setDynamicMenuData(transformedData);
        
      } catch (error) {
        console.error("Erreur lors du chargement du menu:", error);
        // Fallback vers des données par défaut
        setDynamicMenuData(getDefaultMenuData());
      } finally {
        setLoading(false);
      }
    };

    fetchMenuData();
  }, []);

  // Données par défaut en cas d'erreur
  const getDefaultMenuData = () => {
    return [
      {
        id: 'home',
        label: 'Accueil',
        icon: Home,
        href: '/'
      },
      {
        id: 'publications-instat',
        label: 'Publications INSTAT',
        icon: Package,
        submenu: [
          {
            id: 'default-menu',
            label: 'Publications Statistiques',
            icon: BarChart3,
            category: [
              {
                title: 'Catégories',
                items: [
                  {
                    id: 1,
                    label: 'Publications par défaut',
                    href: '/statistiques',
                    description: 'Accédez aux publications statistiques'
                  }
                ]
              }
            ]
          }
        ]
      }
    ];
  };

  // Déterminer l'élément de menu actif basé sur l'URL
  useEffect(() => {
    const currentPath = location.pathname;
    
    const findActiveMenu = (items) => {
      for (const item of items) {
        if (item.href === currentPath) {
          return item.id;
        }
        if (item.submenu) {
          for (const subItem of item.submenu) {
            if (subItem.href === currentPath) {
              return item.id;
            }
            if (subItem.category) {
              for (const category of subItem.category) {
                for (const categoryItem of category.items) {
                  if (categoryItem.href === currentPath) {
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

    setActiveMenu(findActiveMenu(dynamicMenuData));
  }, [location.pathname, dynamicMenuData]);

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
    closed: {
      opacity: 0,
      x: "100%",
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    },
    open: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    }
  };

  const submenuVariants = {
    closed: {
      opacity: 0,
      height: 0,
      transition: {
        duration: 0.2,
        ease: "easeInOut"
      }
    },
    open: {
      opacity: 1,
      height: "auto",
      transition: {
        duration: 0.2,
        ease: "easeInOut"
      }
    }
  };

  const menuItemVariants = {
    closed: { opacity: 0, x: -20 },
    open: { opacity: 1, x: 0 }
  };

  const staggerContainer = {
    open: {
      transition: {
        staggerChildren: 0.1
      }
    },
    closed: {
      transition: {
        staggerChildren: 0.05,
        staggerDirection: -1
      }
    }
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
                <span>instate.mg</span>
              </div>
            </div>
            <div className="hidden lg:flex space-x-1">
              <div className="animate-pulse bg-gray-200 h-8 w-24 rounded-full"></div>
              <div className="animate-pulse bg-gray-200 h-8 w-32 rounded-full"></div>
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <button 
              onClick={() => handleNavigation('/')}
              className="flex items-center space-x-2 text-2xl font-bold text-gray-800 hover:text-blue-600 transition-colors duration-200"
            >
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">IM</span>
              </div>
              <span>instate.mg</span>
            </button>
          </div>

          {/* Menu Desktop */}
          <div className="hidden lg:flex items-center space-x-1">
            {dynamicMenuData.map((menuItem) => (
              <div 
                key={menuItem.id}
                className="relative group"
                onMouseEnter={() => menuItem.submenu && setActiveSubmenu(menuItem.id)}
                onMouseLeave={() => setActiveSubmenu(null)}
              >
                <button 
                  onClick={() => !menuItem.submenu && handleNavigation(menuItem.href)}
                  className={`
                    flex items-center space-x-2 font-medium transition-all duration-200 py-2 px-4 rounded-full
                    ${isActiveMenu(menuItem) 
                      ? 'text-blue-600 bg-blue-50 border border-blue-200' 
                      : menuItem.isHighlighted
                      ? 'text-white bg-gradient-to-r from-orange-500 to-pink-500 shadow-lg hover:shadow-xl'
                      : 'text-gray-700 hover:text-blue-600 hover:bg-gray-100'
                    }
                    ${menuItem.submenu ? 'pr-3' : ''}
                  `}
                >
                  {menuItem.icon && React.createElement(menuItem.icon, { size: 18 })}
                  <span>{menuItem.label}</span>
                  {menuItem.isNew && (
                    <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full">Nouveau</span>
                  )}
                  {menuItem.submenu && (
                    <motion.span
                      animate={{ rotate: activeSubmenu === menuItem.id ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronDown size={16} />
                    </motion.span>
                  )}
                </button>

                {/* Sous-menu Desktop */}
                {menuItem.submenu && (
                  <AnimatePresence>
                    {activeSubmenu === menuItem.id && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="absolute left-0 mt-2 w-96 bg-white rounded-xl shadow-2xl border border-gray-200/50 py-4 z-50 backdrop-blur-sm"
                      >
                        {menuItem.submenu.map((subItem) => (
                          <div key={subItem.id} className="px-4 py-2">
                            {subItem.category ? (
                              // Sous-menu avec catégories
                              <div>
                                <div className="flex items-center space-x-2 mb-3">
                                  {subItem.icon && React.createElement(subItem.icon, { size: 18, className: "text-blue-600" })}
                                  <h3 className="font-semibold text-gray-900 text-sm uppercase tracking-wide">
                                    {subItem.label}
                                  </h3>
                                </div>
                                {subItem.category.map((category, index) => (
                                  <div key={index} className="mb-4 last:mb-0">
                                    <h4 className="font-medium text-gray-700 text-xs uppercase tracking-wide mb-2 px-3">
                                      {category.title}
                                    </h4>
                                    <div className="space-y-1">
                                      {category.items.map((item) => (
                                        <button
                                          key={item.id}
                                          onClick={() => handleSubmenuItemClick(item.href)}
                                          className="flex items-center justify-between w-full px-3 py-3 text-sm text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200 group/item"
                                        >
                                          <div className="flex items-center space-x-3">
                                            <div className="text-left">
                                              <div className="font-medium">{item.label}</div>
                                              {item.description && (
                                                <div className="text-xs text-gray-500 mt-1">{item.description}</div>
                                              )}
                                              {item.isCollection && (
                                                <div className="text-xs text-green-600 mt-1">Collection disponible</div>
                                              )}
                                            </div>
                                          </div>
                                          <ArrowRight size={14} className="opacity-0 group-hover/item:opacity-100 transition-opacity" />
                                        </button>
                                      ))}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            ) : (
                              // Sous-menu simple
                              <button
                                onClick={() => handleSubmenuItemClick(subItem.href)}
                                className="flex items-center justify-between w-full px-3 py-3 text-sm text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200 group/item"
                              >
                                <div className="flex items-center space-x-3">
                                  {subItem.icon && React.createElement(subItem.icon, { size: 18, className: "text-gray-400 group-hover/item:text-blue-600" })}
                                  <div className="text-left">
                                    <div className="font-medium flex items-center space-x-2">
                                      <span>{subItem.label}</span>
                                      {subItem.isNew && (
                                        <span className="bg-green-500 text-white text-xs px-2 py-0.5 rounded-full">Nouveau</span>
                                      )}
                                    </div>
                                    {subItem.description && (
                                      <div className="text-xs text-gray-500 mt-1">{subItem.description}</div>
                                    )}
                                  </div>
                                </div>
                                <ArrowRight size={14} className="opacity-0 group-hover/item:opacity-100 transition-opacity" />
                              </button>
                            )}
                          </div>
                        ))}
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
              className="lg:hidden fixed inset-y-0 right-0 w-full max-w-sm bg-white/95 backdrop-blur-md shadow-xl border-l border-gray-200/50 overflow-y-auto z-40"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-8">
                  <button 
                    onClick={() => handleNavigation('/')}
                    className="flex items-center space-x-2 text-xl font-bold text-gray-800"
                  >
                    <div className="w-6 h-6 bg-gradient-to-r from-blue-600 to-purple-600 rounded flex items-center justify-center">
                      <span className="text-white font-bold text-xs">IM</span>
                    </div>
                    <span>instate.mg</span>
                  </button>
                </div>

                <motion.ul
                  variants={staggerContainer}
                  initial="closed"
                  animate="open"
                  className="space-y-1"
                >
                  {dynamicMenuData.map((menuItem) => (
                    <motion.li
                      key={menuItem.id}
                      variants={menuItemVariants}
                      className="border-b border-gray-100/50 last:border-b-0"
                    >
                      <div className="flex flex-col">
                        <button
                          onClick={() => menuItem.submenu ? toggleSubmenu(menuItem.id) : handleNavigation(menuItem.href)}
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
                            {menuItem.isNew && (
                              <span className="bg-green-500 text-white text-xs px-2 py-0.5 rounded-full">Nouveau</span>
                            )}
                          </div>
                          {menuItem.submenu && (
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
                          {menuItem.submenu && activeSubmenu === menuItem.id && (
                            <motion.div
                              variants={submenuVariants}
                              initial="closed"
                              animate="open"
                              exit="closed"
                              className="overflow-hidden"
                            >
                              <div className="py-2 space-y-1 pl-4">
                                {menuItem.submenu.map((subItem) => (
                                  <div key={subItem.id}>
                                    {subItem.category ? (
                                      // Sous-menu avec catégories (mobile)
                                      <div className="mb-4">
                                        <div className="flex items-center space-x-2 mb-3 pt-2">
                                          {subItem.icon && React.createElement(subItem.icon, { size: 16, className: "text-blue-600" })}
                                          <h3 className="font-semibold text-gray-900 text-sm uppercase tracking-wide">
                                            {subItem.label}
                                          </h3>
                                        </div>
                                        {subItem.category.map((category, index) => (
                                          <div key={index} className="mb-3">
                                            <h4 className="font-medium text-gray-700 text-xs uppercase tracking-wide mb-2 px-2">
                                              {category.title}
                                            </h4>
                                            <div className="space-y-1">
                                              {category.items.map((item) => (
                                                <button
                                                  key={item.id}
                                                  onClick={() => handleSubmenuItemClick(item.href)}
                                                  className="flex items-center space-x-3 w-full py-3 px-2 text-sm text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200"
                                                >
                                                  <div className="text-left">
                                                    <div className="font-medium">{item.label}</div>
                                                    {item.description && (
                                                      <div className="text-xs text-gray-500 mt-1">{item.description}</div>
                                                    )}
                                                  </div>
                                                </button>
                                              ))}
                                            </div>
                                          </div>
                                        ))}
                                      </div>
                                    ) : (
                                      // Sous-menu simple (mobile)
                                      <button
                                        onClick={() => handleSubmenuItemClick(subItem.href)}
                                        className="flex items-center space-x-3 w-full py-3 px-2 text-sm text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200"
                                      >
                                        {subItem.icon && React.createElement(subItem.icon, { size: 18, className: "text-gray-400" })}
                                        <div className="text-left">
                                          <div className="font-medium flex items-center space-x-2">
                                            <span>{subItem.label}</span>
                                            {subItem.isNew && (
                                              <span className="bg-green-500 text-white text-xs px-2 py-0.5 rounded-full">Nouveau</span>
                                            )}
                                          </div>
                                          {subItem.description && (
                                            <div className="text-xs text-gray-500 mt-1">{subItem.description}</div>
                                          )}
                                        </div>
                                      </button>
                                    )}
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

export default ResponsiveMenu;