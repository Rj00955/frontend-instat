import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronRight, BarChart3, Database, Users, BookOpen, Home } from 'lucide-react';
import api from '../../services/api';

const NavigationMenu = () => {
  const [activeMenu, setActiveMenu] = useState(null);
  const [menuData, setMenuData] = useState({
    statisticMegamenus: [],
    onPublicationThematics: [],
    covidThematics: [],
    serviceResPage: [],
    servicePub: [],
    whoWeAre: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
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
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const menuItems = [
    {
      id: 'home',
      label: 'Accueil',
      icon: Home,
      href: '/',
      type: 'simple'
    },
    {
      id: 'statistics',
      label: 'Statistiques',
      icon: BarChart3,
      type: 'dropdown',
      component: 'statistics'
    },
    {
      id: 'databases',
      label: 'Bases de données',
      icon: Database,
      type: 'dropdown',
      component: 'databases'
    },
    {
      id: 'services',
      label: 'Services & Ressources',
      icon: BookOpen,
      type: 'dropdown',
      component: 'services'
    },
    {
      id: 'about',
      label: 'Qui sommes-nous',
      icon: Users,
      type: 'dropdown',
      component: 'about'
    }
  ];

  const containerVariants = {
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

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.3
      }
    }
  };

  const mobileMenuVariants = {
    closed: {
      x: '-100%',
      transition: {
        type: 'spring',
        stiffness: 400,
        damping: 40
      }
    },
    open: {
      x: 0,
      transition: {
        type: 'spring',
        stiffness: 400,
        damping: 40
      }
    }
  };

  const StatisticsDropdown = () => (
    <motion.div
      className="absolute top-full left-0 w-full bg-white shadow-2xl border-t border-gray-100 z-50"
      initial="hidden"
      animate="visible"
      exit="exit"
      variants={containerVariants}
      onClick={(e) => e.stopPropagation()}
    >
      <div className="container mx-auto px-4">
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 py-8"
          variants={containerVariants}
        >
          {menuData.statisticMegamenus.map((megamenu) => (
            <motion.div
              key={megamenu.id}
              className="space-y-4"
              variants={itemVariants}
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
                    <a
                      className="block py-2 px-3 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200 font-medium"
                      href={`/statistics/${menu.slug}`}
                    >
                      {menu.name}
                    </a>
                  </motion.li>
                ))}
                {megamenu.name === "Publications INSTAT" &&
                  menuData.onPublicationThematics.map((thematic) => (
                    <motion.li
                      key={thematic.id}
                      whileHover={{ x: 5 }}
                      transition={{ type: "spring", stiffness: 400, damping: 17 }}
                    >
                      <a
                        className="block py-2 px-3 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200 font-medium"
                        href={`/post/thematic/${thematic.slug}`}
                      >
                        {thematic.alias}
                      </a>
                    </motion.li>
                  ))
                }
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
      <motion.div
        className="bg-gradient-to-r from-blue-600 to-purple-600 h-1"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      />
    </motion.div>
  );

  const DatabasesDropdown = () => (
    <motion.div
      className="absolute top-full left-0 w-full bg-white shadow-2xl border-t border-gray-100 z-50"
      initial="hidden"
      animate="visible"
      exit="exit"
      variants={containerVariants}
      onClick={(e) => e.stopPropagation()}
    >
      <div className="container mx-auto px-4">
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 py-8"
          variants={containerVariants}
        >
          <motion.div className="space-y-4" variants={itemVariants}>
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
                <a
                  className="block py-2 px-3 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200 font-medium"
                  href="/databases/nipc"
                >
                  Indice des Prix à la Consommation (IPC)
                </a>
              </motion.li>
              <motion.li
                whileHover={{ x: 5 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <a
                  className="block py-2 px-3 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200 font-medium"
                  href="/databases/accounts"
                >
                  Comptes nationaux
                </a>
              </motion.li>
            </ul>
          </motion.div>

          <motion.div className="space-y-4" variants={itemVariants}>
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
                  <a
                    className="block py-2 px-3 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200 font-medium"
                    href={`/post/thematic/${thematic.slug}`}
                  >
                    {thematic.alias}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </div>
      <motion.div
        className="bg-gradient-to-r from-blue-600 to-purple-600 h-1"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      />
    </motion.div>
  );

  const ServicesDropdown = () => (
    <motion.div
      className="absolute top-full left-0 w-full bg-white shadow-2xl border-t border-gray-100 z-50"
      initial="hidden"
      animate="visible"
      exit="exit"
      variants={containerVariants}
      onClick={(e) => e.stopPropagation()}
    >
      <div className="container mx-auto px-4">
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 py-8"
          variants={containerVariants}
        >
          <motion.div className="space-y-4" variants={itemVariants}>
            <ul className="space-y-2">
              {menuData.serviceResPage.map((servicepage) => (
                <motion.li
                  key={servicepage.id}
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  <a
                    className="block py-2 px-3 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200 font-medium"
                    href={`/services-ressources/${servicepage.slug}`}
                  >
                    {servicepage.title}
                  </a>
                </motion.li>
              ))}
              {menuData.servicePub.map((servicepub) => (
                <motion.li
                  key={servicepub.id}
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  <a
                    className="block py-2 px-3 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200 font-medium"
                    href={`/thematique/${servicepub.slug}`}
                  >
                    {servicepub.alias}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </div>
      <motion.div
        className="bg-gradient-to-r from-blue-600 to-purple-600 h-1"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      />
    </motion.div>
  );

  const AboutDropdown = () => (
    <motion.div
      className="absolute top-full left-0 w-full bg-white shadow-2xl border-t border-gray-100 z-50"
      initial="hidden"
      animate="visible"
      exit="exit"
      variants={containerVariants}
      onClick={(e) => e.stopPropagation()}
    >
      <div className="container mx-auto px-4">
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 py-8"
          variants={containerVariants}
        >
          <motion.div className="space-y-4" variants={itemVariants}>
            <ul className="space-y-2">
              {menuData.whoWeAre.map((weare) => (
                <motion.li
                  key={weare.id}
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  <a
                    className="block py-2 px-3 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200 font-medium"
                    href={`/qui-sommes-nous/${weare.slug}`}
                  >
                    {weare.title}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </div>
      <motion.div
        className="bg-gradient-to-r from-blue-600 to-purple-600 h-1"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      />
    </motion.div>
  );

  const renderDropdown = () => {
    switch (activeMenu) {
      case 'statistics':
        return <StatisticsDropdown />;
      case 'databases':
        return <DatabasesDropdown />;
      case 'services':
        return <ServicesDropdown />;
      case 'about':
        return <AboutDropdown />;
      default:
        return null;
    }
  };

  const MobileMenuItem = ({ item, level = 0 }) => {
    const [isOpen, setIsOpen] = useState(false);
    const hasDropdown = item.type === 'dropdown';

    return (
      <div className="border-b border-gray-100">
        <div 
          className={`flex items-center justify-between py-4 px-4 ${
            level > 0 ? 'pl-8' : ''
          } ${activeMenu === item.id ? 'bg-blue-50 text-blue-600' : 'text-gray-700'}`}
        >
          {item.href ? (
            <a 
              href={item.href}
              className="flex items-center space-x-3 flex-1"
              onClick={() => setIsMobileOpen(false)}
            >
              <item.icon size={20} />
              <span className="font-medium">{item.label}</span>
            </a>
          ) : (
            <button 
              className="flex items-center space-x-3 flex-1 text-left"
              onClick={() => hasDropdown && setIsOpen(!isOpen)}
            >
              <item.icon size={20} />
              <span className="font-medium">{item.label}</span>
            </button>
          )}
          
          {hasDropdown && (
            <motion.div
              animate={{ rotate: isOpen ? 180 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <ChevronDown size={16} />
            </motion.div>
          )}
        </div>

        <AnimatePresence>
          {hasDropdown && isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="bg-gray-50">
                {renderMobileDropdownContent(item.component)}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  const renderMobileDropdownContent = (component) => {
    switch (component) {
      case 'statistics':
        return (
          <div className="py-2">
            {menuData.statisticMegamenus.map((megamenu) => (
              <div key={megamenu.id} className="mb-4">
                <div className="px-6 py-3 font-semibold text-blue-600 border-b border-blue-100">
                  {megamenu.name}
                </div>
                <div className="space-y-1">
                  {megamenu.menus?.map((menu) => (
                    <a
                      key={menu.id}
                      href={`/statistics/${menu.slug}`}
                      className="block py-3 px-6 text-gray-600 hover:text-blue-600 hover:bg-blue-50"
                      onClick={() => setIsMobileOpen(false)}
                    >
                      {menu.name}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        );
      case 'databases':
        return (
          <div className="py-2 space-y-1">
            <a
              href="/databases/nipc"
              className="block py-3 px-6 text-gray-600 hover:text-blue-600 hover:bg-blue-50"
              onClick={() => setIsMobileOpen(false)}
            >
              Indice des Prix à la Consommation (IPC)
            </a>
            <a
              href="/databases/accounts"
              className="block py-3 px-6 text-gray-600 hover:text-blue-600 hover:bg-blue-50"
              onClick={() => setIsMobileOpen(false)}
            >
              Comptes nationaux
            </a>
          </div>
        );
      case 'services':
        return (
          <div className="py-2 space-y-1">
            {menuData.serviceResPage.map((servicepage) => (
              <a
                key={servicepage.id}
                href={`/services-ressources/${servicepage.slug}`}
                className="block py-3 px-6 text-gray-600 hover:text-blue-600 hover:bg-blue-50"
                onClick={() => setIsMobileOpen(false)}
              >
                {servicepage.title}
              </a>
            ))}
          </div>
        );
      case 'about':
        return (
          <div className="py-2 space-y-1">
            {menuData.whoWeAre.map((weare) => (
              <a
                key={weare.id}
                href={`/qui-sommes-nous/${weare.slug}`}
                className="block py-3 px-6 text-gray-600 hover:text-blue-600 hover:bg-blue-50"
                onClick={() => setIsMobileOpen(false)}
              >
                {weare.title}
              </a>
            ))}
          </div>
        );
      default:
        return null;
    }
  };

  if (loading) {
    return (
      <nav className="bg-white shadow-lg border-b border-gray-200">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="animate-pulse bg-gray-300 h-8 w-32 rounded"></div>
            </div>
          </div>
        </div>
      </nav>
    );
  }

  if (error) {
    return (
      <nav className="bg-white shadow-lg border-b border-gray-200">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            <div className="text-red-600 text-sm">Erreur de chargement du menu</div>
          </div>
        </div>
      </nav>
    );
  }

  return (
    <nav className="bg-white shadow-lg border-b border-gray-200 relative">
      {/* Desktop Navigation */}
      <div className="container mx-auto px-4">
        <div className="hidden lg:flex items-center justify-between">
          <div className="flex items-center space-x-8">
            {menuItems.map((item) => (
              <div
                key={item.id}
                className="relative"
                onMouseEnter={() => item.type === 'dropdown' && setActiveMenu(item.id)}
                onMouseLeave={() => setActiveMenu(null)}
              >
                {item.type === 'simple' ? (
                  <a
                    href={item.href}
                    className={`flex items-center space-x-1 py-6 font-medium transition-colors duration-200 ${
                      activeMenu === item.id 
                        ? 'text-blue-600 border-b-2 border-blue-600' 
                        : 'text-gray-700 hover:text-blue-600'
                    }`}
                  >
                    <item.icon size={18} />
                    <span>{item.label}</span>
                  </a>
                ) : (
                  <button
                    className={`flex items-center space-x-1 py-6 font-medium transition-colors duration-200 group ${
                      activeMenu === item.id 
                        ? 'text-blue-600 border-b-2 border-blue-600' 
                        : 'text-gray-700 hover:text-blue-600'
                    }`}
                  >
                    <item.icon size={18} />
                    <span>{item.label}</span>
                    <motion.div
                      animate={{ rotate: activeMenu === item.id ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                      className="group-hover:rotate-180 transition-transform duration-200"
                    >
                      <ChevronDown size={16} />
                    </motion.div>
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Navigation Header */}
        <div className="lg:hidden flex items-center justify-between h-16">
          <div className="flex items-center space-x-4">
            {/* Logo ou nom du site */}
            <span className="text-xl font-bold text-blue-600">INSTAT</span>
          </div>
          
          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="p-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
          >
            <div className="w-6 h-6 flex flex-col justify-between">
              <motion.div
                animate={{ rotate: isMobileOpen ? 45 : 0, y: isMobileOpen ? 8 : 0 }}
                className="w-full h-0.5 bg-current"
              />
              <motion.div
                animate={{ opacity: isMobileOpen ? 0 : 1 }}
                className="w-full h-0.5 bg-current"
              />
              <motion.div
                animate={{ rotate: isMobileOpen ? -45 : 0, y: isMobileOpen ? -8 : 0 }}
                className="w-full h-0.5 bg-current"
              />
            </div>
          </button>
        </div>
      </div>

      {/* Desktop Dropdowns */}
      <AnimatePresence>
        {activeMenu && renderDropdown()}
      </AnimatePresence>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
              onClick={() => setIsMobileOpen(false)}
            />
            <motion.div
              variants={mobileMenuVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className="fixed top-0 left-0 h-full w-80 bg-white shadow-xl z-50 lg:hidden overflow-y-auto"
            >
              <div className="p-4 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-blue-600">INSTAT Madagascar</span>
                  <button
                    onClick={() => setIsMobileOpen(false)}
                    className="p-2 rounded-lg text-gray-700 hover:bg-gray-100"
                  >
                    <ChevronRight size={20} />
                  </button>
                </div>
              </div>
              
              <div className="py-2">
                {menuItems.map((item) => (
                  <MobileMenuItem key={item.id} item={item} />
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default NavigationMenu;