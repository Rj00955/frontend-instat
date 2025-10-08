// components/IdaMenu.jsx
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiHome, 
  FiGrid, 
  FiBox, 
  FiDownload, 
  FiSettings,
  FiUser,
  FiSearch,
  FiMenu,
  FiX,
  FiChevronRight,
  FiStar,
  FiHeart,
  FiShare2,
  FiInfo
} from 'react-icons/fi';
import { 
  FaWindows, 
  FaApple, 
  FaLinux 
} from 'react-icons/fa';

const IdaMenu = () => {
  const [activeSection, setActiveSection] = useState('accueil');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Écouteur de scroll pour l'effet de blur
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Données du menu
  const menuSections = {
    accueil: {
      icon: FiHome,
      label: 'Accueil',
      color: 'from-blue-500 to-cyan-500',
      content: 'Découvrez les meilleurs logiciels gratuits'
    },
    logiciels: {
      icon: FiGrid,
      label: 'Logiciels',
      color: 'from-green-500 to-emerald-500',
      content: 'Bibliothèque complète de logiciels'
    },
    categories: {
      icon: FiBox,
      label: 'Catégories',
      color: 'from-purple-500 to-pink-500',
      content: 'Parcourir par catégories'
    },
    telechargements: {
      icon: FiDownload,
      label: 'Téléchargements',
      color: 'from-orange-500 to-red-500',
      content: 'Vos téléchargements récents'
    },
    favoris: {
      icon: FiHeart,
      label: 'Favoris',
      color: 'from-rose-500 to-pink-500',
      content: 'Vos logiciels favoris'
    }
  };

  // Logiciels populaires (exemple)
  const popularSoftware = [
    {
      id: 1,
      name: 'VLC Media Player',
      category: 'Multimédia',
      rating: 4.8,
      downloads: '2.5M',
      icon: '🎬',
      platforms: [FaWindows, FaApple, FaLinux]
    },
    {
      id: 2,
      name: '7-Zip',
      category: 'Compression',
      rating: 4.6,
      downloads: '1.8M',
      icon: '📦',
      platforms: [FaWindows]
    },
    {
      id: 3,
      name: 'GIMP',
      category: 'Graphisme',
      rating: 4.5,
      downloads: '1.2M',
      icon: '🎨',
      platforms: [FaWindows, FaApple, FaLinux]
    }
  ];

  // Animations
  const menuVariants = {
    closed: {
      x: '-100%',
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 30
      }
    },
    open: {
      x: 0,
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 30
      }
    }
  };

  const itemVariants = {
    hover: {
      scale: 1.02,
      x: 10,
      transition: { duration: 0.2 }
    },
    tap: { scale: 0.98 }
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header Principal */}
      <motion.header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-white/90 backdrop-blur-md shadow-lg border-b border-gray-200' 
            : 'bg-transparent'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <motion.div 
              className="flex items-center space-x-3"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg">IF</span>
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Ida Freeware
                </h1>
                <p className="text-xs text-gray-500">Logiciels Libres & Gratuits</p>
              </div>
            </motion.div>

            {/* Barre de recherche - Desktop */}
            <motion.div 
              className="hidden md:flex flex-1 max-w-lg mx-8"
              variants={fadeInUp}
            >
              <div className="relative w-full">
                <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Rechercher un logiciel..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/80 backdrop-blur-sm"
                />
              </div>
            </motion.div>

            {/* Actions */}
            <div className="flex items-center space-x-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="hidden sm:flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full hover:shadow-lg transition-shadow"
              >
                <FiDownload className="text-sm" />
                <span className="text-sm font-medium">Télécharger</span>
              </motion.button>

              {/* Bouton Menu Mobile */}
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 rounded-lg bg-white/80 backdrop-blur-sm border border-gray-200 shadow-sm"
              >
                {isMenuOpen ? <FiX className="text-lg" /> : <FiMenu className="text-lg" />}
              </motion.button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Menu Latéral */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            />
            
            {/* Panneau du Menu */}
            <motion.div
              variants={menuVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className="fixed top-0 left-0 bottom-0 w-80 bg-gradient-to-b from-gray-900 to-gray-800 text-white z-50 shadow-2xl"
            >
              {/* En-tête du Menu */}
              <div className="p-6 border-b border-gray-700">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-purple-400 rounded-xl flex items-center justify-center">
                    <span className="text-white font-bold text-xl">IF</span>
                  </div>
                  <div>
                    <h2 className="text-xl font-bold">Ida Freeware</h2>
                    <p className="text-gray-400 text-sm">Menu de navigation</p>
                  </div>
                </div>

                {/* Barre de recherche Mobile */}
                <div className="relative">
                  <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Rechercher..."
                    className="w-full pl-10 pr-4 py-2 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 text-white"
                  />
                </div>
              </div>

              {/* Navigation */}
              <nav className="p-4 space-y-2">
                {Object.entries(menuSections).map(([key, section]) => {
                  const Icon = section.icon;
                  const isActive = activeSection === key;
                  
                  return (
                    <motion.button
                      key={key}
                      variants={itemVariants}
                      whileHover="hover"
                      whileTap="tap"
                      onClick={() => {
                        setActiveSection(key);
                        setIsMenuOpen(false);
                      }}
                      className={`w-full flex items-center justify-between p-3 rounded-xl transition-all duration-200 ${
                        isActive
                          ? 'bg-gradient-to-r from-blue-500/20 to-purple-500/20 border-l-4 border-blue-400'
                          : 'hover:bg-gray-700/50'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-lg bg-gradient-to-r ${section.color}`}>
                          <Icon className="text-white text-sm" />
                        </div>
                        <span className="font-medium">{section.label}</span>
                      </div>
                      <FiChevronRight className={`transition-transform ${isActive ? 'rotate-90' : ''}`} />
                    </motion.button>
                  );
                })}
              </nav>

              {/* Section Utilisateur */}
              <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-gray-700">
                <div className="flex items-center space-x-3 p-3 rounded-lg bg-gray-700/50">
                  <div className="w-10 h-10 bg-gradient-to-r from-green-400 to-blue-400 rounded-full flex items-center justify-center">
                    <FiUser className="text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">Utilisateur</p>
                    <p className="text-gray-400 text-sm">Compte Free</p>
                  </div>
                  <FiSettings className="text-gray-400" />
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Contenu Principal */}
      <main className="pt-20 pb-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* En-tête de section */}
          <motion.section 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
              {menuSections[activeSection].label}
            </h1>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              {menuSections[activeSection].content}
            </p>
          </motion.section>

          {/* Logiciels populaires */}
          <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
          >
            {popularSoftware.map((software, index) => (
              <motion.div
                key={software.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
              >
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">{software.icon}</span>
                      <div>
                        <h3 className="font-bold text-gray-900">{software.name}</h3>
                        <p className="text-gray-500 text-sm">{software.category}</p>
                      </div>
                    </div>
                    <div className="flex space-x-1">
                      {software.platforms.map((Platform, idx) => (
                        <Platform key={idx} className="text-gray-400 text-sm" />
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <FiStar className="text-yellow-400" />
                      <span className="font-medium">{software.rating}</span>
                      <span className="text-gray-400">•</span>
                      <span className="text-gray-500">{software.downloads}+</span>
                    </div>
                  </div>

                  <div className="flex space-x-2">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 rounded-lg font-medium text-sm"
                    >
                      Télécharger
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                    >
                      <FiHeart className="text-gray-600" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.section>

          {/* Statistiques */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white text-center"
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div>
                <div className="text-3xl font-bold">5000+</div>
                <div className="text-blue-100">Logiciels</div>
              </div>
              <div>
                <div className="text-3xl font-bold">2M+</div>
                <div className="text-blue-100">Téléchargements</div>
              </div>
              <div>
                <div className="text-3xl font-bold">100%</div>
                <div className="text-blue-100">Gratuit</div>
              </div>
              <div>
                <div className="text-3xl font-bold">4.8★</div>
                <div className="text-blue-100">Note moyenne</div>
              </div>
            </div>
          </motion.section>
        </div>
      </main>

      {/* Barre de navigation mobile */}
      <motion.nav
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="fixed bottom-4 left-4 right-4 bg-white/90 backdrop-blur-md rounded-2xl shadow-lg border border-gray-200 md:hidden z-40"
      >
        <div className="flex justify-around items-center p-2">
          {Object.entries(menuSections).slice(0, 4).map(([key, section]) => {
            const Icon = section.icon;
            const isActive = activeSection === key;
            
            return (
              <motion.button
                key={key}
                whileTap={{ scale: 0.9 }}
                onClick={() => setActiveSection(key)}
                className="relative flex flex-col items-center p-3"
              >
                <Icon className={`text-lg ${isActive ? 'text-blue-600' : 'text-gray-400'}`} />
                {isActive && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute -top-1 w-6 h-1 bg-blue-600 rounded-full"
                  />
                )}
              </motion.button>
            );
          })}
        </div>
      </motion.nav>
    </div>
  );
};

export default IdaMenu;