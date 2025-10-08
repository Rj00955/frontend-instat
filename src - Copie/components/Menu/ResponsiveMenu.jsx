import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronDown, 
  Menu, 
  X, 
  Home,
  Package,
  BarChart3,
  FileText,
  BookOpen,
  TrendingUp,
  Calculator,
  Globe,
  Users,
  Heart,
  Droplets,
  Leaf,
  Zap,
  MapPin,
  ShoppingCart,
  Briefcase,
  ArrowRight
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

  // Icônes mapping pour les menus
  const menuIcons = {
    // Publications INSTAT
    'enquetes-et-recensements': BarChart3,
    'etudes-et-analyses': BookOpen,
    'annuaires-statistiques': TrendingUp,
    'comptes-nationaux': Calculator,
    'economie': TrendingUp,
    'demographie-population': Users,
    'conditions-vie-menages': Heart,
    
    // Publications Sectorielles
    'agriculture': Leaf,
    'elevage': Users,
    'peche': Droplets,
    'education': BookOpen,
    'sante': Heart,
    'eau-assainissement-hygiene': Droplets,
    'environnement': Leaf,
    'energie-hydrocarbures': Zap,
    'tourisme-artisanat': MapPin,
    'commerce-consommation': ShoppingCart,
    'travail': Briefcase,
    
    'default': Package
  };

  // Structure organisée selon votre demande
  const getOrganizedMenuStructure = (apiData) => {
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
        icon: Globe,
        href: '/themes-rgph'
      },
      // Publications INSTAT
      {
        id: 'publications-instat',
        label: 'Publications INSTAT',
        icon: Package,
        submenu: [
          {
            id: 'enquetes-recensements',
            label: 'Enquêtes et recensements',
            icon: BarChart3,
            category: [
              {
                title: 'Enquêtes et recensements',
                items: apiData.menus?.find(menu => menu.slug === 'enquetes-et-recensements')?.submenu?.map(item => ({
                  id: item.id,
                  label: item.label,
                  href: `/${item.href}`,
                  description: `Données ${item.label}`,
                  isCollection: item.isCollection
                })) || []
              }
            ]
          },
          {
            id: 'etudes-analyses',
            label: 'Etudes et analyses',
            icon: BookOpen,
            category: [
              {
                title: 'Etudes et analyses',
                items: apiData.menus?.find(menu => menu.slug === 'etudes-et-analyses')?.submenu?.map(item => ({
                  id: item.id,
                  label: item.label,
                  href: `/${item.href}`,
                  description: `Études ${item.label}`,
                  isCollection: item.isCollection
                })) || []
              }
            ]
          },
          {
            id: 'annuaires-statistiques',
            label: 'Annuaires statistiques',
            icon: TrendingUp,
            category: [
              {
                title: 'Annuaires statistiques',
                items: apiData.menus?.find(menu => menu.slug === 'annuaires-statistiques')?.submenu?.map(item => ({
                  id: item.id,
                  label: item.label,
                  href: `/${item.href}`,
                  description: `Annuaire ${item.label}`,
                  isCollection: item.isCollection
                })) || []
              }
            ]
          },
          // Menus supplémentaires pour Publications INSTAT
          {
            id: 'comptes-nationaux',
            label: 'Comptes nationaux',
            icon: Calculator,
            category: [
              {
                title: 'Comptes nationaux',
                items: [
                  {
                    id: 'comptes-nationaux-1',
                    label: 'Comptes économiques',
                    href: '/statistiques/comptes-nationaux/comptes-economiques',
                    description: 'Comptes économiques nationaux'
                  },
                  {
                    id: 'comptes-nationaux-2',
                    label: 'Comptes satellites',
                    href: '/statistiques/comptes-nationaux/comptes-satellites',
                    description: 'Comptes satellites environnementaux'
                  }
                ]
              }
            ]
          },
          {
            id: 'economie',
            label: 'Economie',
            icon: TrendingUp,
            category: [
              {
                title: 'Indicateurs économiques',
                items: [
                  {
                    id: 'economie-1',
                    label: 'Indices des prix',
                    href: '/statistiques/economie/indices-prix',
                    description: 'Indices des prix à la consommation'
                  },
                  {
                    id: 'economie-2',
                    label: 'Commerce extérieur',
                    href: '/statistiques/economie/commerce-exterieur',
                    description: 'Importations et exportations'
                  }
                ]
              }
            ]
          },
          {
            id: 'demographie-population',
            label: 'Démographie et population',
            icon: Users,
            category: [
              {
                title: 'Démographie',
                items: [
                  {
                    id: 'demographie-1',
                    label: 'Projections démographiques',
                    href: '/statistiques/demographie/projections',
                    description: 'Projections de population'
                  },
                  {
                    id: 'demographie-2',
                    label: 'Migrations',
                    href: '/statistiques/demographie/migrations',
                    description: 'Mouvements migratoires'
                  }
                ]
              }
            ]
          },
          {
            id: 'conditions-vie-menages',
            label: 'Conditions de vie des ménages',
            icon: Heart,
            category: [
              {
                title: 'Conditions de vie',
                items: [
                  {
                    id: 'conditions-vie-1',
                    label: 'Pauvreté',
                    href: '/statistiques/conditions-vie/pauvrete',
                    description: 'Indicateurs de pauvreté'
                  },
                  {
                    id: 'conditions-vie-2',
                    label: 'Dépenses des ménages',
                    href: '/statistiques/conditions-vie/depenses',
                    description: 'Enquêtes budget des ménages'
                  }
                ]
              }
            ]
          }
        ]
      },
      // Publications Sectorielles
      {
        id: 'publications-sectorielles',
        label: 'Publications Sectorielles',
        icon: FileText,
        submenu: [
          {
            id: 'agriculture',
            label: 'Agriculture (Elevage, agriculture, pêche)',
            icon: Leaf,
            category: [
              {
                title: 'Secteur agricole',
                items: [
                  {
                    id: 'agriculture-1',
                    label: 'Production agricole',
                    href: '/sectoriel/agriculture/production',
                    description: 'Statistiques de production'
                  },
                  {
                    id: 'agriculture-2',
                    label: 'Elevage',
                    href: '/sectoriel/agriculture/elevage',
                    description: 'Statistiques d\'élevage'
                  },
                  {
                    id: 'agriculture-3',
                    label: 'Pêche',
                    href: '/sectoriel/agriculture/peche',
                    description: 'Statistiques de pêche'
                  }
                ]
              }
            ]
          },
          {
            id: 'education',
            label: 'Education',
            icon: BookOpen,
            category: [
              {
                title: 'Secteur éducatif',
                items: [
                  {
                    id: 'education-1',
                    label: 'Effectifs scolaires',
                    href: '/sectoriel/education/effectifs',
                    description: 'Effectifs par niveau'
                  },
                  {
                    id: 'education-2',
                    label: 'Infrastructures',
                    href: '/sectoriel/education/infrastructures',
                    description: 'Établissements scolaires'
                  }
                ]
              }
            ]
          },
          {
            id: 'sante',
            label: 'Santé',
            icon: Heart,
            category: [
              {
                title: 'Santé publique',
                items: [
                  {
                    id: 'sante-1',
                    label: 'Morbidité',
                    href: '/sectoriel/sante/morbidite',
                    description: 'Maladies et épidémies'
                  },
                  {
                    id: 'sante-2',
                    label: 'Infrastructures sanitaires',
                    href: '/sectoriel/sante/infrastructures',
                    description: 'Hôpitaux et centres de santé'
                  }
                ]
              }
            ]
          },
          {
            id: 'eau-assainissement',
            label: 'Eau, Assainissement et Hygiène',
            icon: Droplets,
            category: [
              {
                title: 'Eau et assainissement',
                items: [
                  {
                    id: 'eau-1',
                    label: 'Accès à l\'eau potable',
                    href: '/sectoriel/eau/acces-eau',
                    description: 'Couverture en eau potable'
                  },
                  {
                    id: 'eau-2',
                    label: 'Assainissement',
                    href: '/sectoriel/eau/assainissement',
                    description: 'Systèmes d\'assainissement'
                  }
                ]
              }
            ]
          },
          {
            id: 'environnement',
            label: 'Environnement',
            icon: Leaf,
            category: [
              {
                title: 'Environnement',
                items: [
                  {
                    id: 'environnement-1',
                    label: 'Changement climatique',
                    href: '/sectoriel/environnement/climat',
                    description: 'Indicateurs climatiques'
                  },
                  {
                    id: 'environnement-2',
                    label: 'Biodiversité',
                    href: '/sectoriel/environnement/biodiversite',
                    description: 'Ressources naturelles'
                  }
                ]
              }
            ]
          },
          {
            id: 'energie',
            label: 'Energie et Hydrocarbures',
            icon: Zap,
            category: [
              {
                title: 'Énergie',
                items: [
                  {
                    id: 'energie-1',
                    label: 'Production électrique',
                    href: '/sectoriel/energie/production',
                    description: 'Production et distribution'
                  },
                  {
                    id: 'energie-2',
                    label: 'Hydrocarbures',
                    href: '/sectoriel/energie/hydrocarbures',
                    description: 'Pétrole et gaz'
                  }
                ]
              }
            ]
          },
          {
            id: 'tourisme',
            label: 'Tourisme et Artisanat',
            icon: MapPin,
            category: [
              {
                title: 'Tourisme',
                items: [
                  {
                    id: 'tourisme-1',
                    label: 'Arrivées touristiques',
                    href: '/sectoriel/tourisme/arrivees',
                    description: 'Statistiques touristiques'
                  },
                  {
                    id: 'tourisme-2',
                    label: 'Artisanat',
                    href: '/sectoriel/tourisme/artisanat',
                    description: 'Production artisanale'
                  }
                ]
              }
            ]
          },
          {
            id: 'commerce',
            label: 'Commerce et consommation',
            icon: ShoppingCart,
            category: [
              {
                title: 'Commerce',
                items: [
                  {
                    id: 'commerce-1',
                    label: 'Commerce de détail',
                    href: '/sectoriel/commerce/detail',
                    description: 'Distribution commerciale'
                  },
                  {
                    id: 'commerce-2',
                    label: 'Prix à la consommation',
                    href: '/sectoriel/commerce/prix',
                    description: 'Indices des prix'
                  }
                ]
              }
            ]
          },
          {
            id: 'travail',
            label: 'Travail',
            icon: Briefcase,
            category: [
              {
                title: 'Marché du travail',
                items: [
                  {
                    id: 'travail-1',
                    label: 'Emploi',
                    href: '/sectoriel/travail/emploi',
                    description: 'Statistiques d\'emploi'
                  },
                  {
                    id: 'travail-2',
                    label: 'Salaires',
                    href: '/sectoriel/travail/salaires',
                    description: 'Rémunérations'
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
        const response = await api.get("/megamenu");
        const apiData = response.data;
        
        console.log("Données reçues de l'API:", apiData);
        
        const organizedData = getOrganizedMenuStructure(apiData);
        setDynamicMenuData(organizedData);
        
      } catch (error) {
        console.error("Erreur lors du chargement du menu:", error);
        // Fallback vers la structure organisée sans données API
        setDynamicMenuData(getOrganizedMenuStructure({ menus: [] }));
      } finally {
        setLoading(false);
      }
    };

    fetchMenuData();
  }, []);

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

  // Animations (conservées depuis votre code original)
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
              <div className="animate-pulse bg-gray-200 h-8 w-28 rounded-full"></div>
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
                      : 'text-gray-700 hover:text-blue-600 hover:bg-gray-100'
                    }
                    ${menuItem.submenu ? 'pr-3' : ''}
                  `}
                >
                  {menuItem.icon && React.createElement(menuItem.icon, { size: 18 })}
                  <span>{menuItem.label}</span>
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
                        className="absolute left-0 mt-2 w-96 bg-white rounded-xl shadow-2xl border border-gray-200/50 py-4 z-50 backdrop-blur-sm max-h-96 overflow-y-auto"
                      >
                        {menuItem.submenu.map((subItem) => (
                          <div key={subItem.id} className="px-4 py-2">
                            {subItem.category ? (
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
                              <button
                                onClick={() => handleSubmenuItemClick(subItem.href)}
                                className="flex items-center justify-between w-full px-3 py-3 text-sm text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200 group/item"
                              >
                                <div className="flex items-center space-x-3">
                                  {subItem.icon && React.createElement(subItem.icon, { size: 18, className: "text-gray-400 group-hover/item:text-blue-600" })}
                                  <div className="text-left">
                                    <div className="font-medium">{subItem.label}</div>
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