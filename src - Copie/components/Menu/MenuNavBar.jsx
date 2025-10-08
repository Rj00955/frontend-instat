import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronDown, 
  Menu, 
  X, 
  Home,
  Database,
  FileText,
  BookOpen,
  Users,
  BarChart3,
  Globe,
  ArrowRight,
  Calculator,
  TrendingUp,
  Heart,
  Leaf,
  Droplets,
  Zap,
  MapPin,
  ShoppingCart,
  Briefcase
} from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import api from '../../services/api';

const MenuNavBar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState(null);
  const [activeMenu, setActiveMenu] = useState('home');
  const [hoverMenu, setHoverMenu] = useState(null);
  const [menuData, setMenuData] = useState({
    statisticMegamenus: [],
    onPublicationThematics: [],
    covidThematics: [],
    serviceResPage: [],
    servicePub: [],
    whoWeAre: []
  });
  const [loading, setLoading] = useState(true);
  const menuRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Structure principale du menu
  const mainMenuItems = [
    {
      id: 'home',
      label: 'Accueil',
      icon: Home,
      href: '/',
      hasDropdown: false
    },
    {
      id: 'themes-rgph',
      label: 'Thèmes & Bases de données RGPH-3',
      icon: Database,
      href: '/themes-rgph',
      hasDropdown: false
    },
    {
      id: 'publications-statistics',
      label: 'Publications & Statistiques',
      icon: BarChart3,
      hasDropdown: true,
      component: 'PublicationsStatisticsMenu'
    },
    {
      id: 'madagascar-chiffres',
      label: 'Madagascar en chiffres',
      icon: TrendingUp,
      href: '/madagascar-chiffres',
      hasDropdown: false
    },
    {
      id: 'services-ressources',
      label: 'Services & Ressources',
      icon: FileText,
      hasDropdown: true,
      component: 'ServiceResMenu'
    },
    {
      id: 'qui-sommes-nous',
      label: 'Qui sommes-nous',
      icon: Users,
      hasDropdown: true,
      component: 'WhoWeAreMenu'
    }
  ];

  // Fetch des données API
  useEffect(() => {
    const fetchMenuData = async () => {
      try {
        setLoading(true);
        const response = await api.get("/menu/navbar");
        const data = response.data.data;
        
        setMenuData({
          statisticMegamenus: data.statistic_megamenus || [],
          onPublicationThematics: data.publication_thematics || [],
          covidThematics: data.covid_thematics || [],
          serviceResPage: data.service_ressources_pages || [],
          servicePub: data.service_publications || [],
          whoWeAre: data.who_we_are_pages || []
        });
        
      } catch (error) {
        console.error("Erreur lors du chargement du menu:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMenuData();
  }, []);

  // Déterminer le menu actif basé sur l'URL - CORRIGÉ
  useEffect(() => {
    const currentPath = location.pathname;
    
    const findActiveMenu = () => {
      // Vérifier d'abord les liens directs
      const directMatch = mainMenuItems.find(item => 
        item.href === currentPath
      );
      if (directMatch) return directMatch.id;

      // Vérifier les sous-pages des menus déroulants
      for (const item of mainMenuItems) {
        if (item.hasDropdown) {
          const dropdownData = getDropdownData(item.id);
          const isActiveInDropdown = dropdownData.some(dropdownItem => {
            if (dropdownItem.category) {
              return dropdownItem.category.some(category =>
                category.items.some(subItem => subItem.href === currentPath)
              );
            }
            return dropdownItem.href === currentPath;
          });
          
          if (isActiveInDropdown) {
            return item.id;
          }
        }
      }

      return 'home'; // Accueil actif par défaut
    };

    setActiveMenu(findActiveMenu());
  }, [location.pathname]);

  // Gestion du clic extérieur
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMobileMenuOpen(false);
        setActiveSubmenu(null);
        setHoverMenu(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Obtenir les données pour les menus déroulants
  const getDropdownData = (menuId) => {
    switch (menuId) {
      case 'services-ressources':
        return [
          {
            id: 'services-ressources',
            label: 'Services & Ressources',
            icon: FileText,
            category: [{
              title: 'Services disponibles',
              items: [
                ...menuData.serviceResPage.map(service => ({
                  id: service.id,
                  label: service.title,
                  href: `/services-ressources/${service.slug}`,
                  description: 'Service institutionnel'
                })),
                ...menuData.servicePub.map(pub => ({
                  id: pub.id,
                  label: pub.alias,
                  href: `/thematique/${pub.slug}`,
                  description: 'Publication de service'
                }))
              ]
            }]
          }
        ];

      case 'qui-sommes-nous':
        return [
          {
            id: 'qui-sommes-nous',
            label: 'Qui sommes-nous',
            icon: Users,
            category: [{
              title: 'À propos de INSTAT',
              items: menuData.whoWeAre.map(page => ({
                id: page.id,
                label: page.title,
                href: `/qui-sommes-nous/${page.slug}`,
                description: 'Informations institutionnelles'
              }))
            }]
          }
        ];

      default:
        return [];
    }
  };

  // Fonction pour obtenir toutes les URLs d'un menu déroulant - NOUVELLE FONCTION
  const getAllDropdownUrls = (menuId) => {
    const dropdownData = getDropdownData(menuId);
    const urls = [];
    
    dropdownData.forEach(item => {
      if (item.category) {
        item.category.forEach(category => {
          category.items.forEach(subItem => {
            urls.push(subItem.href);
          });
        });
      } else if (item.href) {
        urls.push(item.href);
      }
    });
    
    return urls;
  };

  // Animations pour Publications & Statistiques
  const publicationsDropdownVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.3,
        staggerChildren: 0.1
      }
    },
    exit: {
      opacity: 0,
      y: -10,
      transition: {
        duration: 0.2
      }
    }
  };

  const publicationsItemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.3
      }
    }
  };

  // Animations pour les autres dropdowns
  const compactDropdownVariants = {
    hidden: { opacity: 0, y: -10, scale: 0.95 },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        duration: 0.2,
        ease: "easeOut"
      }
    },
    exit: {
      opacity: 0,
      y: -10,
      scale: 0.95,
      transition: {
        duration: 0.15
      }
    }
  };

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
      setHoverMenu(null);
    }
  };

  // Gestion améliorée du clic sur les sous-menus - CORRIGÉ
  const handleSubmenuItemClick = (href, parentMenuId) => {
    navigate(href);
    setIsMobileMenuOpen(false);
    setActiveSubmenu(null);
    setHoverMenu(null);
    // Forcer la mise à jour du menu actif
    setTimeout(() => {
      setActiveMenu(parentMenuId);
    }, 100);
  };

  const handleMouseEnter = (menuId) => {
    if (mainMenuItems.find(item => item.id === menuId)?.hasDropdown) {
      setHoverMenu(menuId);
    }
  };

  const handleMouseLeave = () => {
    setHoverMenu(null);
  };

  // Menu actuellement affiché (click ou hover)
  const currentDisplayMenu = activeSubmenu || hoverMenu;

  // Rendu du dropdown Publications & Statistiques (nouvelle organisation)
  const renderPublicationsStatisticsDropdown = () => {
    return (
      <motion.div
        className="fixed top-full left-0 w-full bg-white shadow-2xl border-t border-gray-100 z-50"
        initial="hidden"
        animate="visible"
        exit="exit"
        variants={publicationsDropdownVariants}
      >
        <div className="container mx-auto px-4">
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 py-8"
            variants={publicationsDropdownVariants}
          >
            {/* Menu dynamique depuis l'API */}
            {menuData.statisticMegamenus.map((megamenu) => (
              <motion.div
                key={megamenu.id}
                className="space-y-4"
                variants={publicationsItemVariants}
              >
                <ul className="space-y-2">
                  <li>
                    <h5 className="text-lg font-bold text-blue-600 uppercase tracking-wide border-b border-gray-200 pb-2 mb-3">
                      {megamenu.name}
                    </h5>
                  </li>
                  {megamenu.menus?.map((menu) => (
                    <motion.li
                      key={menu.id}
                      whileHover={{ x: 5 }}
                      transition={{ type: "spring", stiffness: 400, damping: 17 }}
                    >
                      <button
                        onClick={() => handleSubmenuItemClick(`/statistics/${menu.slug}`, 'publications-statistics')}
                        className="block w-full text-left py-2 px-3 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200 font-medium"
                      >
                        {menu.name}
                      </button>
                    </motion.li>
                  ))}
                  {megamenu.name === "Publications INSTAT" &&
                    menuData.onPublicationThematics.map((thematic) => (
                      <motion.li
                        key={thematic.id}
                        whileHover={{ x: 5 }}
                        transition={{ type: "spring", stiffness: 400, damping: 17 }}
                      >
                        <button
                          onClick={() => handleSubmenuItemClick(`/post/thematic/${thematic.slug}`, 'publications-statistics')}
                          className="block w-full text-left py-2 px-3 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200 font-medium"
                        >
                          {thematic.alias}
                        </button>
                      </motion.li>
                    ))
                  }
                </ul>
              </motion.div>
            ))}

            {/* Bases de données - section statique */}
            <motion.div
              className="space-y-4"
              variants={publicationsItemVariants}
            >
              <ul className="space-y-2">
                <li>
                  <h5 className="text-lg font-bold text-blue-600 uppercase tracking-wide border-b border-gray-200 pb-2 mb-3">
                    Bases de données
                  </h5>
                </li>
                <motion.li
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  <button
                    onClick={() => handleSubmenuItemClick("/databases/nipc", 'publications-statistics')}
                    className="block w-full text-left py-2 px-3 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200 font-medium"
                  >
                    Indice des Prix à la Consommation (IPC)
                  </button>
                </motion.li>
                <motion.li
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  <button
                    onClick={() => handleSubmenuItemClick("/databases/accounts", 'publications-statistics')}
                    className="block w-full text-left py-2 px-3 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200 font-medium"
                  >
                    Comptes nationaux
                  </button>
                </motion.li>
              </ul>
            </motion.div>

            {/* Impact covid-19 */}
            <motion.div
              className="space-y-4"
              variants={publicationsItemVariants}
            >
              <ul className="space-y-2">
                <li>
                  <h5 className="text-lg font-bold text-blue-600 uppercase tracking-wide border-b border-gray-200 pb-2 mb-3">
                    Impact covid-19
                  </h5>
                </li>
                {menuData.covidThematics.map((thematic) => (
                  <motion.li
                    key={thematic.id}
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  >
                    <button
                      onClick={() => handleSubmenuItemClick(`/post/thematic/${thematic.slug}`, 'publications-statistics')}
                      className="block w-full text-left py-2 px-3 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200 font-medium"
                    >
                      {thematic.alias}
                    </button>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        </div>
        
        {/* Footer décoratif */}
        <motion.div
          className="bg-gradient-to-r from-blue-600 to-purple-600 h-1"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        />
      </motion.div>
    );
  };

  // Rendu des autres dropdowns (style compact)
  const renderCompactDropdown = (menuId) => {
    const dropdownData = getDropdownData(menuId);
    
    return (
      <motion.div
        variants={compactDropdownVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className={`absolute top-full z-50 mt-1 ${
          menuId === 'qui-sommes-nous' ? 'right-0' : 'left-1/2 -translate-x-1/2'
        } min-w-64`}
        onMouseEnter={() => handleMouseEnter(menuId)}
        onMouseLeave={handleMouseLeave}
      >
        <div className="bg-white rounded-xl shadow-2xl border border-gray-200/50 py-4 backdrop-blur-sm max-h-100 overflow-y-auto min-w-64 max-w-[90vw] overflow-x-auto">
          {dropdownData.map((dropdownItem) => (
            <div key={dropdownItem.id} className="px-4 py-2">
              {dropdownItem.category ? (
                <div>
                  {dropdownItem.category.map((category, index) => (
                    <div key={index} className="mb-4 last:mb-0">
                      <div className="space-y-1">
                        {category.items.map((item) => (
                          <button
                            key={item.id}
                            onClick={() => handleSubmenuItemClick(item.href, menuId)}
                            className="flex items-center justify-between w-full px-3 py-3 text-sm text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200 group/item"
                          >
                            <div className="flex items-center space-x-3">
                              <div className="text-left">
                                <div className="font-medium">{item.label}</div>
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
                <button
                  onClick={() => handleSubmenuItemClick(dropdownItem.href, menuId)}
                  className="flex items-center justify-between w-full px-3 py-3 text-sm text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200 group/item"
                >
                  <div className="flex items-center space-x-3">
                    {dropdownItem.icon && React.createElement(dropdownItem.icon, { 
                      size: 18, 
                      className: "text-gray-400 group-hover/item:text-blue-600" 
                    })}
                    <div className="text-left">
                      <div className="font-medium">{dropdownItem.label}</div>
                      {dropdownItem.description && (
                        <div className="text-xs text-gray-500 mt-1">{dropdownItem.description}</div>
                      )}
                    </div>
                  </div>
                  <ArrowRight size={14} className="opacity-0 group-hover/item:opacity-100 transition-opacity" />
                </button>
              )}
            </div>
          ))}
        </div>
      </motion.div>
    );
  };

  // Rendu du sous-menu mobile pour Publications & Statistiques
  const renderMobilePublicationsSubmenu = () => {
    return (
      <div className="py-2 space-y-1 pl-4">
        {/* Menu dynamique depuis l'API */}
        {menuData.statisticMegamenus.map((megamenu) => (
          <div key={megamenu.id} className="mb-4">
            <h4 className="font-bold text-gray-700 text-xs uppercase tracking-wide mb-2 px-2">
              {megamenu.name}
            </h4>
            <div className="space-y-1">
              {megamenu.menus?.map((menu) => (
                <button
                  key={menu.id}
                  onClick={() => handleSubmenuItemClick(`/statistics/${menu.slug}`, 'publications-statistics')}
                  className="flex items-center space-x-3 w-full py-3 px-2 text-sm text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200"
                >
                  <div className="text-left">
                    <div className="font-medium">{menu.name}</div>
                  </div>
                </button>
              ))}
              {megamenu.name === "Publications INSTAT" &&
                menuData.onPublicationThematics.map((thematic) => (
                  <button
                    key={thematic.id}
                    onClick={() => handleSubmenuItemClick(`/post/thematic/${thematic.slug}`, 'publications-statistics')}
                    className="flex items-center space-x-3 w-full py-3 px-2 text-sm text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200"
                  >
                    <div className="text-left">
                      <div className="font-medium">{thematic.alias}</div>
                    </div>
                  </button>
                ))
              }
            </div>
          </div>
        ))}

        {/* Bases de données */}
        <div className="mb-4">
          <h4 className="font-bold text-gray-700 text-xs uppercase tracking-wide mb-2 px-2">
            Bases de données
          </h4>
          <div className="space-y-1">
            <button
              onClick={() => handleSubmenuItemClick("/databases/nipc", 'publications-statistics')}
              className="flex items-center space-x-3 w-full py-3 px-2 text-sm text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200"
            >
              <div className="text-left">
                <div className="font-medium">Indice des Prix à la Consommation (IPC)</div>
              </div>
            </button>
            <button
              onClick={() => handleSubmenuItemClick("/databases/accounts", 'publications-statistics')}
              className="flex items-center space-x-3 w-full py-3 px-2 text-sm text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200"
            >
              <div className="text-left">
                <div className="font-medium">Comptes nationaux</div>
              </div>
            </button>
          </div>
        </div>

        {/* Impact COVID-19 */}
        <div className="mb-4">
          <h4 className="font-bold text-gray-700 text-xs uppercase tracking-wide mb-2 px-2">
            Impact COVID-19
          </h4>
          <div className="space-y-1">
            {menuData.covidThematics.map((thematic) => (
              <button
                key={thematic.id}
                onClick={() => handleSubmenuItemClick(`/post/thematic/${thematic.slug}`, 'publications-statistics')}
                className="flex items-center space-x-3 w-full py-3 px-2 text-sm text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200"
              >
                <div className="text-left">
                  <div className="font-medium">{thematic.alias}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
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
              {[1, 2, 3, 4, 5, 6].map(i => (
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
      <div className="max-w-screen my-2 mx-auto px-4 sm:px-6 lg:px-8">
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
              <span>INSTAT</span>
            </button>
          </div>

          {/* Menu Desktop */}
          <div className="hidden lg:flex items-center space-x-1">
            {mainMenuItems.map((menuItem) => {
              const isActive = activeMenu === menuItem.id;
              const isHovered = hoverMenu === menuItem.id;
              const isHighlighted = isActive || isHovered;

              return (
                <div 
                  key={menuItem.id}
                  className="relative group"
                  onMouseEnter={() => handleMouseEnter(menuItem.id)}
                  onMouseLeave={handleMouseLeave}
                >
                  <button 
                    onClick={() => !menuItem.hasDropdown && handleNavigation(menuItem.href)}
                    className={`
                      flex items-center text-sm space-x-2 font-medium transition-all duration-200 py-2 px-4 rounded-full relative
                      ${isHighlighted 
                        ? 'text-blue-600 bg-blue-50 border border-blue-200' 
                        : 'text-gray-700 hover:text-blue-600 hover:bg-gray-100'
                      }
                      ${menuItem.hasDropdown ? 'pr-3' : ''}
                    `}
                  >
                    {menuItem.icon && React.createElement(menuItem.icon, { size: 18 })}
                    <span>{menuItem.label}</span>
                    {menuItem.hasDropdown && (
                      <motion.span
                        animate={{ rotate: isHighlighted ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <ChevronDown size={16} />
                      </motion.span>
                    )}
                  </button>

                  {/* Dropdown Desktop */}
                  <AnimatePresence>
                    {menuItem.hasDropdown && currentDisplayMenu === menuItem.id && (
                      <>
                        {menuItem.id === 'publications-statistics' ? (
                          renderPublicationsStatisticsDropdown()
                        ) : (
                          renderCompactDropdown(menuItem.id)
                        )}
                      </>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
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
                      <span className="text-white font-bold text-xs">IM</span>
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
                  {mainMenuItems.map((menuItem) => (
                    <motion.li
                      key={menuItem.id}
                      variants={menuItemVariants}
                      className="border-b border-gray-100/50 last:border-b-0"
                    >
                      <div className="flex flex-col">
                        <button
                          onClick={() => menuItem.hasDropdown ? toggleSubmenu(menuItem.id) : handleNavigation(menuItem.href)}
                          className={`
                            flex justify-between items-center w-full py-4 text-left font-medium transition-all duration-200 rounded-lg px-3
                            ${activeMenu === menuItem.id 
                              ? 'text-blue-600 bg-blue-50' 
                              : 'text-gray-700 hover:text-blue-600 hover:bg-gray-100'
                            }
                          `}
                        >
                          <div className="flex items-center space-x-3">
                            {menuItem.icon && React.createElement(menuItem.icon, { size: 18 })}
                            <span>{menuItem.label}</span>
                          </div>
                          {menuItem.hasDropdown && (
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
                          {menuItem.hasDropdown && activeSubmenu === menuItem.id && (
                            <motion.div
                              variants={submenuVariants}
                              initial="closed"
                              animate="open"
                              exit="closed"
                              className="overflow-hidden"
                            >
                              {menuItem.id === 'publications-statistics' ? (
                                renderMobilePublicationsSubmenu()
                              ) : (
                                <div className="py-2 space-y-1 pl-4">
                                  {getDropdownData(menuItem.id).map((dropdownItem) => (
                                    <div key={dropdownItem.id}>
                                      {dropdownItem.category ? (
                                        <div className="mb-4">
                                          {dropdownItem.category.map((category, index) => (
                                            <div key={index} className="mb-3">
                                              <h4 className="font-bold text-gray-700 text-xs uppercase tracking-wide mb-2 px-2">
                                                {category.title}
                                              </h4>
                                              <div className="space-y-1">
                                                {category.items.map((item) => (
                                                  <button
                                                    key={item.id}
                                                    onClick={() => handleSubmenuItemClick(item.href, menuItem.id)}
                                                    className="flex items-center space-x-3 w-full py-3 px-2 text-sm text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200"
                                                  >
                                                    <div className="text-left">
                                                      <div className="font-medium">{item.label}</div>
                                                    </div>
                                                  </button>
                                                ))}
                                              </div>
                                            </div>
                                          ))}
                                        </div>
                                      ) : (
                                        <button
                                          onClick={() => handleSubmenuItemClick(dropdownItem.href, menuItem.id)}
                                          className="flex items-center space-x-3 w-full py-3 px-2 text-sm text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200"
                                        >
                                          {dropdownItem.icon && React.createElement(dropdownItem.icon, { 
                                            size: 18, 
                                            className: "text-gray-400" 
                                          })}
                                          <div className="text-left">
                                            <div className="font-medium">{dropdownItem.label}</div>
                                          </div>
                                        </button>
                                      )}
                                    </div>
                                  ))}
                                </div>
                              )}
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