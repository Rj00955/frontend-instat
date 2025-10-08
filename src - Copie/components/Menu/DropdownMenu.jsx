import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../../services/api';

const DropdownMenu = ({ isOpen = false, onClose }) => {
  const [statisticMegamenus, setStatisticMegamenus] = useState([]);
  const [onPublicationThematics, setOnPublicationThematics] = useState([]);
  const [covidThematics, setCovidThematics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await api.get("/menu/navbar");
        const data = response.data.data;
        
        setStatisticMegamenus(data.statistic_megamenus || []);
        setOnPublicationThematics(data.publication_thematics || []);
        setCovidThematics(data.covid_thematics || []);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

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

  if (loading) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
        Erreur: {error}
      </div>
    );
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="absolute top-full left-0 w-full bg-white shadow-2xl border-t border-gray-100 z-50"
          initial="hidden"
          animate="visible"
          exit="exit"
          variants={containerVariants} 
        >
          <div className="container mx-auto px-4">
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 py-8"
              variants={containerVariants}
            >
              {/* Menu dynamique depuis l'API */}
              {statisticMegamenus.map((megamenu) => (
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
                      onPublicationThematics.map((thematic) => (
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

              {/* Bases de données - section statique */}
              <motion.div
                className="space-y-4"
                variants={itemVariants}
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
                  {/* Liens commentés */}
                  {/* <motion.li
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  >
                    <a
                      className="block py-2 px-3 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200 font-medium"
                      href="/databases/trade"
                    >
                      Commerce extérieur
                    </a>
                  </motion.li> */}
                 
                </ul>
              </motion.div>

              {/* Impact covid-19 */}
              <motion.div
                className="space-y-4"
                variants={itemVariants}
              >
                <ul className="space-y-2">
                  <li>
                    <h5 className="text-lg font-bold text-blue-600 uppercase tracking-wide border-b border-gray-200 pb-2 mb-3">
                      Impact covid-19
                    </h5>
                  </li>
                  {covidThematics.map((thematic) => (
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
          
          {/* Footer décoratif */}
          <motion.div
            className="bg-gradient-to-r from-blue-600 to-purple-600 h-1"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default DropdownMenu;

// // Hook personnalisé pour la gestion du dropdown
// const useDropdown = () => {
//   const [isOpen, setIsOpen] = useState(false);

//   const open = () => setIsOpen(true);
//   const close = () => setIsOpen(false);
//   const toggle = () => setIsOpen(!isOpen);

//   return { isOpen, open, close, toggle };
// };

// // Composant parent d'exemple
// const NavigationWithDropdown = () => {
//   const dropdown = useDropdown();

//   return (
//     <nav className="relative">
//       <button
//         onClick={dropdown.toggle}
//         className="flex items-center space-x-2 px-4 py-2 text-gray-700 hover:text-blue-600 font-medium"
//         onMouseEnter={dropdown.open}
//       >
//         <span>Statistiques</span>
//         <motion.svg
//           animate={{ rotate: dropdown.isOpen ? 180 : 0 }}
//           transition={{ duration: 0.2 }}
//           className="w-4 h-4"
//           fill="none"
//           stroke="currentColor"
//           viewBox="0 0 24 24"
//         >
//           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//         </motion.svg>
//       </button>

//       <div 
//         className="relative"
//         onMouseLeave={dropdown.close}
//       >
//         {/* <DropdownMenu isOpen={dropdown.isOpen} /> */}
//       </div>
//     </nav>
//   );
// };
