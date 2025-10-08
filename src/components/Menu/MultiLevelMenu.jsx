// components/MultiLevelMenu.jsx
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiHome, 
  FiGrid, 
  FiBox, 
  FiFolder,
  FiSettings,
  FiUser,
  FiChevronRight,
  FiChevronDown,
  FiSearch,
  FiMenu,
  FiX,
  FiStar,
  FiDownload,
  FiCode,
  FiImage,
  FiMusic,
  FiVideo,
  FiFileText,
  FiGlobe,
  FiLock,
  FiShare2
} from 'react-icons/fi';

const MultiLevelMenu = () => {
  const [activeMenu, setActiveMenu] = useState('accueil');
  const [openSubmenus, setOpenSubmenus] = useState({});
  const [openSubSubmenus, setOpenSubSubmenus] = useState({});
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  // Détection mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth < 768) {
        setIsSidebarOpen(false);
      }
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Structure complète du menu avec 3 niveaux
  const menuStructure = {
    accueil: {
      icon: FiHome,
      label: 'Accueil',
      type: 'simple'
    },
    produits: {
      icon: FiGrid,
      label: 'Produits',
      type: 'submenu',
      submenus: {
        logiciels: {
          label: 'Logiciels',
          icon: FiCode,
          type: 'subsubmenu',
          subsubmenus: {
            bureautique: { label: 'Bureautique', count: 12 },
            graphisme: { label: 'Graphisme', count: 8 },
            programmation: { label: 'Programmation', count: 15 },
            securite: { label: 'Sécurité', count: 6 }
          }
        },
        multimedia: {
          label: 'Multimédia',
          icon: FiVideo,
          type: 'subsubmenu',
          subsubmenus: {
            video: { label: 'Édition Vidéo', count: 9 },
            audio: { label: 'Audio', count: 7 },
            photo: { label: 'Photo', count: 11 }
          }
        },
        utilitaires: {
          label: 'Utilitaires',
          icon: FiSettings,
          type: 'subsubmenu',
          subsubmenus: {
            systeme: { label: 'Système', count: 14 },
            reseau: { label: 'Réseau', count: 5 },
            sauvegarde: { label: 'Sauvegarde', count: 8 }
          }
        }
      }
    },
    categories: {
      icon: FiFolder,
      label: 'Catégories',
      type: 'submenu',
      submenus: {
        populaires: {
          label: 'Populaires',
          icon: FiStar,
          type: 'simple'
        },
        recentes: {
          label: 'Récentes',
          icon: FiDownload,
          type: 'simple'
        },
        tendances: {
          label: 'Tendances',
          icon: FiGlobe,
          type: 'subsubmenu',
          subsubmenus: {
            ia: { label: 'Intelligence Artificielle', count: 23 },
            cloud: { label: 'Cloud Computing', count: 17 },
            mobile: { label: 'Applications Mobile', count: 31 }
          }
        }
      }
    },
    telechargements: {
      icon: FiDownload,
      label: 'Téléchargements',
      type: 'submenu',
      submenus: {
        enCours: { label: 'En cours', count: 3, type: 'simple' },
        termines: { label: 'Terminés', count: 47, type: 'simple' },
        planifies: { label: 'Planifiés', type: 'simple' }
      }
    },
    favoris: {
      icon: FiStar,
      label: 'Favoris',
      type: 'simple'
    },
    parametres: {
      icon: FiSettings,
      label: 'Paramètres',
      type: 'submenu',
      submenus: {
        compte: { label: 'Mon Compte', type: 'simple' },
        apparence: { label: 'Apparence', type: 'simple' },
        notifications: { label: 'Notifications', type: 'simple' },
        securite: {
          label: 'Sécurité',
          icon: FiLock,
          type: 'subsubmenu',
          subsubmenus: {
            password: { label: 'Mot de passe' },
            authentification: { label: 'Authentification 2FA' },
            confidentialite: { label: 'Confidentialité' }
          }
        }
      }
    }
  };

  // Gestion de l'ouverture/fermeture des sous-menus
  const toggleSubmenu = (menuKey) => {
    setOpenSubmenus(prev => ({
      ...prev,
      [menuKey]: !prev[menuKey]
    }));
  };

  const toggleSubSubmenu = (submenuKey) => {
    setOpenSubSubmenus(prev => ({
      ...prev,
      [submenuKey]: !prev[submenuKey]
    }));
  };

  // Animations
  const sidebarVariants = {
    open: { 
      x: 0,
      transition: { type: 'spring', stiffness: 300, damping: 30 }
    },
    closed: { 
      x: '-100%',
      transition: { type: 'spring', stiffness: 300, damping: 30 }
    }
  };

  const submenuVariants = {
    open: { 
      opacity: 1,
      height: 'auto',
      transition: { duration: 0.3 }
    },
    closed: { 
      opacity: 0,
      height: 0,
      transition: { duration: 0.3 }
    }
  };

  const itemVariants = {
    hover: { 
      x: 5,
      backgroundColor: 'rgba(59, 130, 246, 0.1)',
      transition: { duration: 0.2 }
    },
    tap: { scale: 0.98 }
  };

  // Composant pour les items de menu
  const MenuItem = ({ itemKey, item, level = 0 }) => {
    const Icon = item.icon;
    const isActive = activeMenu === itemKey;
    const hasSubmenus = item.type === 'submenu' && item.submenus;
    const isSubmenuOpen = openSubmenus[itemKey];
    
    return (
      <div>
        <motion.button
          variants={itemVariants}
          whileHover="hover"
          whileTap="tap"
          onClick={() => {
            if (hasSubmenus) {
              toggleSubmenu(itemKey);
            } else {
              setActiveMenu(itemKey);
              if (isMobile) setIsSidebarOpen(false);
            }
          }}
          className={`w-full flex items-center justify-between p-3 rounded-lg transition-all duration-200 ${
            isActive 
              ? 'bg-blue-100 text-blue-700 border-r-2 border-blue-600' 
              : 'text-gray-700 hover:bg-gray-100'
          } ${level > 0 ? 'pl-8' : ''}`}
        >
          <div className="flex items-center space-x-3">
            {Icon && <Icon className={`${level === 0 ? 'text-lg' : 'text-sm'}`} />}
            <span className={`font-medium ${level === 0 ? 'text-base' : 'text-sm'}`}>
              {item.label}
            </span>
            {item.count !== undefined && (
              <span className="bg-gray-200 text-gray-600 text-xs px-2 py-1 rounded-full">
                {item.count}
              </span>
            )}
          </div>
          
          {hasSubmenus && (
            <motion.div
              animate={{ rotate: isSubmenuOpen ? 90 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <FiChevronRight className="text-sm" />
            </motion.div>
          )}
        </motion.button>

        {/* Sous-menus */}
        {hasSubmenus && (
          <AnimatePresence>
            {isSubmenuOpen && (
              <motion.div
                variants={submenuVariants}
                initial="closed"
                animate="open"
                exit="closed"
                className="overflow-hidden"
              >
                {Object.entries(item.submenus).map(([subKey, subItem]) => (
                  <SubMenuItem 
                    key={subKey} 
                    itemKey={subKey} 
                    item={subItem} 
                    parentKey={itemKey}
                    level={level + 1}
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>
    );
  };

  // Composant pour les sous-items de menu
  const SubMenuItem = ({ itemKey, item, parentKey, level = 1 }) => {
    const Icon = item.icon;
    const fullKey = `${parentKey}-${itemKey}`;
    const hasSubSubmenus = item.type === 'subsubmenu' && item.subsubmenus;
    const isSubSubmenuOpen = openSubSubmenus[fullKey];
    
    return (
      <div>
        <motion.button
          variants={itemVariants}
          whileHover="hover"
          whileTap="tap"
          onClick={() => {
            if (hasSubSubmenus) {
              toggleSubSubmenu(fullKey);
            } else {
              setActiveMenu(fullKey);
              if (isMobile) setIsSidebarOpen(false);
            }
          }}
          className={`w-full flex items-center justify-between p-3 rounded-lg transition-all duration-200 ${
            activeMenu === fullKey 
              ? 'bg-blue-50 text-blue-600' 
              : 'text-gray-600 hover:bg-gray-50'
          } pl-${8 + level * 4}`}
        >
          <div className="flex items-center space-x-3">
            {Icon && <Icon className="text-sm" />}
            <span className="text-sm font-medium">{item.label}</span>
            {item.count !== undefined && (
              <span className="bg-gray-100 text-gray-500 text-xs px-2 py-1 rounded-full">
                {item.count}
              </span>
            )}
          </div>
          
          {hasSubSubmenus && (
            <motion.div
              animate={{ rotate: isSubSubmenuOpen ? 90 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <FiChevronRight className="text-xs" />
            </motion.div>
          )}
        </motion.button>

        {/* Sous-sous-menus */}
        {hasSubSubmenus && (
          <AnimatePresence>
            {isSubSubmenuOpen && (
              <motion.div
                variants={submenuVariants}
                initial="closed"
                animate="open"
                exit="closed"
                className="overflow-hidden"
              >
                {Object.entries(item.subsubmenus).map(([subSubKey, subSubItem]) => (
                  <motion.button
                    key={subSubKey}
                    variants={itemVariants}
                    whileHover="hover"
                    whileTap="tap"
                    onClick={() => {
                      setActiveMenu(`${fullKey}-${subSubKey}`);
                      if (isMobile) setIsSidebarOpen(false);
                    }}
                    className={`w-full flex items-center justify-between p-2 rounded-lg transition-all duration-200 ${
                      activeMenu === `${fullKey}-${subSubKey}` 
                        ? 'bg-blue-25 text-blue-500' 
                        : 'text-gray-500 hover:bg-gray-25'
                    } pl-${12 + level * 4} text-xs`}
                  >
                    <div className="flex items-center space-x-2">
                      <span>•</span>
                      <span>{subSubItem.label}</span>
                    </div>
                    {subSubItem.count !== undefined && (
                      <span className="bg-gray-100 text-gray-400 text-xs px-1.5 py-0.5 rounded-full">
                        {subSubItem.count}
                      </span>
                    )}
                  </motion.button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>
    );
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Bouton toggle sidebar - Mobile */}
      {isMobile && (
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="fixed top-4 left-4 z-50 p-2 bg-white rounded-lg shadow-lg border"
        >
          <FiMenu className="text-lg" />
        </motion.button>
      )}

      {/* Sidebar */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            {/* Overlay mobile */}
            {isMobile && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsSidebarOpen(false)}
                className="fixed inset-0 bg-black/50 z-40 lg:hidden"
              />
            )}
            
            {/* Sidebar content */}
            <motion.div
              variants={sidebarVariants}
              initial={isMobile ? "closed" : "open"}
              animate="open"
              exit="closed"
              className="fixed lg:relative w-80 h-full bg-white border-r border-gray-200 z-50 shadow-xl lg:shadow-none"
            >
              {/* Header sidebar */}
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                      <FiGrid className="text-white text-lg" />
                    </div>
                    <div>
                      <h1 className="text-xl font-bold text-gray-900">MultiMenu</h1>
                      <p className="text-gray-500 text-sm">Navigation complète</p>
                    </div>
                  </div>
                  
                  {!isMobile && (
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setIsSidebarOpen(false)}
                      className="p-2 hover:bg-gray-100 rounded-lg"
                    >
                      <FiChevronRight />
                    </motion.button>
                  )}
                </div>

                {/* Barre de recherche */}
                <div className="mt-4 relative">
                  <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Rechercher..."
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Navigation */}
              <nav className="p-4 space-y-1 overflow-y-auto h-[calc(100vh-140px)]">
                {Object.entries(menuStructure).map(([key, item]) => (
                  <MenuItem key={key} itemKey={key} item={item} />
                ))}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Bouton ouvrir sidebar - Desktop */}
      {!isSidebarOpen && !isMobile && (
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsSidebarOpen(true)}
          className="fixed top-4 left-4 z-30 p-2 bg-white rounded-lg shadow-lg border border-gray-200"
        >
          <FiMenu className="text-lg" />
        </motion.button>
      )}

      {/* Contenu principal */}
      <main className={`flex-1 transition-all duration-300 ${isSidebarOpen && !isMobile ? 'lg:ml-80' : ''}`}>
        <div className="p-6 lg:p-8">
          {/* Header contenu */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {menuStructure[activeMenu]?.label || 'Page non trouvée'}
            </h1>
            <p className="text-gray-600">
              {activeMenu === 'accueil' && 'Bienvenue dans votre tableau de bord'}
              {activeMenu.includes('produits') && 'Gestion des produits et services'}
              {activeMenu.includes('categories') && 'Organisation par catégories'}
              {activeMenu.includes('telechargements') && 'Suivi de vos téléchargements'}
              {activeMenu.includes('favoris') && 'Vos éléments favoris'}
              {activeMenu.includes('parametres') && 'Configuration du système'}
            </p>
          </motion.div>

          {/* Contenu dynamique */}
          <motion.div
            key={activeMenu}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6"
          >
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🎯</div>
              <h2 className="text-2xl font-semibold text-gray-800 mb-2">
                {menuStructure[activeMenu]?.label || 'Page'}
              </h2>
              <p className="text-gray-500">
                Vous visualisez la page : <strong>{activeMenu}</strong>
              </p>
              
              {/* Indicateur de niveau */}
              <div className="mt-6 flex justify-center space-x-2">
                {activeMenu.split('-').map((level, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    {index > 0 && <FiChevronRight className="text-gray-400" />}
                    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                      {level}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default MultiLevelMenu;