// import React, { useState } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { 
//   FaCode, 
//   FaDownload, 
//   FaBook, 
//   FaUsers, 
//   FaEnvelope, 
//   FaBars,
//   FaTimes,
//   FaChevronDown,
//   FaPlay,
//   FaGraduationCap,
//   FaNewspaper,
//   FaCog
// } from 'react-icons/fa';

// const NavigationMenu = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [activeDropdown, setActiveDropdown] = useState(null);

//   const menuItems = [
//     {
//       title: 'Products',
//       icon: <FaCode />,
//       hasDropdown: true,
//       items: [
//         { name: 'IDA Pro', description: 'Interactive DisAssembler Professional' },
//         { name: 'IDA Free', description: 'Free version of IDA' },
//         { name: 'Hex-Rays Decompiler', description: 'C/C++ decompiler plugin' },
//         { name: 'Cloud', description: 'IDA in the cloud' }
//       ]
//     },
//     {
//       title: 'Downloads',
//       icon: <FaDownload />,
//       hasDropdown: true,
//       items: [
//         { name: 'IDA Free', description: 'Download free version' },
//         { name: 'IDA Demo', description: 'Try IDA Pro' },
//         { name: 'Updates', description: 'Latest updates' },
//         { name: 'Previous Versions', description: 'Older releases' }
//       ]
//     },
//     {
//       title: 'Learning',
//       icon: <FaGraduationCap />,
//       hasDropdown: true,
//       items: [
//         { name: 'Documentation', description: 'Complete user guides' },
//         { name: 'Tutorials', description: 'Step-by-step tutorials' },
//         { name: 'Videos', description: 'Video demonstrations' },
//         { name: 'Blog', description: 'Latest insights' }
//       ]
//     },
//     {
//       title: 'Community',
//       icon: <FaUsers />,
//       hasDropdown: false
//     },
//     {
//       title: 'Support',
//       icon: <FaEnvelope />,
//       hasDropdown: false
//     }
//   ];

//   const handleDropdownToggle = (index) => {
//     setActiveDropdown(activeDropdown === index ? null : index);
//   };

//   return (
//     <nav className="bg-white shadow-lg border-b border-gray-200 sticky top-0 z-50">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between items-center h-16">
//           {/* Logo */}
//           <motion.div 
//             className="flex items-center space-x-2"
//             whileHover={{ scale: 1.05 }}
//             transition={{ type: "spring", stiffness: 300 }}
//           >
//             <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
//               <FaCog className="text-white text-sm" />
//             </div>
//             <span className="text-xl font-bold text-gray-900">Hex-Rays</span>
//           </motion.div>

//           {/* Desktop Menu */}
//           <div className="hidden md:flex items-center space-x-1">
//             {menuItems.map((item, index) => (
//               <div key={index} className="relative">
//                 <motion.button
//                   className="flex items-center space-x-1 px-4 py-2 rounded-lg text-gray-700 hover:text-blue-600 hover:bg-blue-50 transition-colors duration-200"
//                   onClick={() => item.hasDropdown && handleDropdownToggle(index)}
//                   whileHover={{ y: -1 }}
//                   whileTap={{ y: 0 }}
//                 >
//                   <span className="text-sm">{item.icon}</span>
//                   <span className="font-medium">{item.title}</span>
//                   {item.hasDropdown && (
//                     <motion.div
//                       animate={{ rotate: activeDropdown === index ? 180 : 0 }}
//                       transition={{ duration: 0.2 }}
//                     >
//                       <FaChevronDown className="text-xs" />
//                     </motion.div>
//                   )}
//                 </motion.button>

//                 {/* Dropdown Menu */}
//                 <AnimatePresence>
//                   {item.hasDropdown && activeDropdown === index && (
//                     <motion.div
//                       initial={{ opacity: 0, y: -10, scale: 0.95 }}
//                       animate={{ opacity: 1, y: 0, scale: 1 }}
//                       exit={{ opacity: 0, y: -10, scale: 0.95 }}
//                       transition={{ duration: 0.2, ease: "easeOut" }}
//                       className="absolute top-full left-0 mt-2 w-72 bg-white rounded-xl shadow-xl border border-gray-100 py-2"
//                     >
//                       {item.items.map((subItem, subIndex) => (
//                         <motion.a
//                           key={subIndex}
//                           href="#"
//                           className="block px-4 py-3 hover:bg-blue-50 transition-colors duration-200"
//                           whileHover={{ x: 4 }}
//                         >
//                           <div className="font-semibold text-gray-900 text-sm">
//                             {subItem.name}
//                           </div>
//                           <div className="text-gray-600 text-xs mt-1">
//                             {subItem.description}
//                           </div>
//                         </motion.a>
//                       ))}
//                     </motion.div>
//                   )}
//                 </AnimatePresence>
//               </div>
//             ))}

//             {/* CTA Button */}
//             <motion.button
//               className="ml-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-lg font-semibold shadow-lg"
//               whileHover={{ 
//                 scale: 1.05,
//                 boxShadow: "0 10px 25px rgba(59, 130, 246, 0.3)"
//               }}
//               whileTap={{ scale: 0.95 }}
//             >
//               <div className="flex items-center space-x-2">
//                 <FaPlay className="text-xs" />
//                 <span>Try IDA Free</span>
//               </div>
//             </motion.button>
//           </div>

//           {/* Mobile Menu Button */}
//           <div className="md:hidden">
//             <motion.button
//               onClick={() => setIsOpen(!isOpen)}
//               className="p-2 rounded-lg text-gray-700 hover:text-blue-600 hover:bg-blue-50"
//               whileTap={{ scale: 0.95 }}
//             >
//               <motion.div
//                 animate={{ rotate: isOpen ? 90 : 0 }}
//                 transition={{ duration: 0.2 }}
//               >
//                 {isOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
//               </motion.div>
//             </motion.button>
//           </div>
//         </div>

//         {/* Mobile Menu */}
//         <AnimatePresence>
//           {isOpen && (
//             <motion.div
//               initial={{ opacity: 0, height: 0 }}
//               animate={{ opacity: 1, height: "auto" }}
//               exit={{ opacity: 0, height: 0 }}
//               transition={{ duration: 0.3, ease: "easeInOut" }}
//               className="md:hidden border-t border-gray-200 py-4"
//             >
//               {menuItems.map((item, index) => (
//                 <div key={index} className="py-2">
//                   <motion.button
//                     className="flex items-center justify-between w-full px-4 py-3 text-left text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg"
//                     onClick={() => item.hasDropdown && handleDropdownToggle(`mobile-${index}`)}
//                     whileHover={{ x: 4 }}
//                   >
//                     <div className="flex items-center space-x-3">
//                       <span>{item.icon}</span>
//                       <span className="font-medium">{item.title}</span>
//                     </div>
//                     {item.hasDropdown && (
//                       <motion.div
//                         animate={{ rotate: activeDropdown === `mobile-${index}` ? 180 : 0 }}
//                         transition={{ duration: 0.2 }}
//                       >
//                         <FaChevronDown className="text-xs" />
//                       </motion.div>
//                     )}
//                   </motion.button>

//                   <AnimatePresence>
//                     {item.hasDropdown && activeDropdown === `mobile-${index}` && (
//                       <motion.div
//                         initial={{ opacity: 0, height: 0 }}
//                         animate={{ opacity: 1, height: "auto" }}
//                         exit={{ opacity: 0, height: 0 }}
//                         transition={{ duration: 0.2 }}
//                         className="ml-8 mt-2"
//                       >
//                         {item.items.map((subItem, subIndex) => (
//                           <motion.a
//                             key={subIndex}
//                             href="#"
//                             className="block px-4 py-2 text-sm text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded"
//                             whileHover={{ x: 4 }}
//                           >
//                             {subItem.name}
//                           </motion.a>
//                         ))}
//                       </motion.div>
//                     )}
//                   </AnimatePresence>
//                 </div>
//               ))}

//               <motion.div
//                 className="mt-4 px-4"
//                 initial={{ opacity: 0, y: 10 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: 0.2 }}
//               >
//                 <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold">
//                   Try IDA Free
//                 </button>
//               </motion.div>
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </div>

//       {/* Overlay for dropdown closing */}
//       <AnimatePresence>
//         {activeDropdown !== null && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             className="fixed inset-0 z-40"
//             onClick={() => setActiveDropdown(null)}
//           />
//         )}
//       </AnimatePresence>
//     </nav>
//   );
// };

// export default NavigationMenu;
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaCode, 
  FaDownload, 
  FaBook, 
  FaUsers, 
  FaEnvelope, 
  FaBars,
  FaTimes,
  FaChevronDown,
  FaPlay,
  FaGraduationCap,
  FaNewspaper,
  FaCog,
  FaShieldAlt,
  FaRocket,
  FaCloud,
  FaTools,
  FaBug,
  FaLightbulb
} from 'react-icons/fa';

const NavigationMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [hoveredItem, setHoveredItem] = useState(null);
  const timeoutRef = useRef(null);

  const menuItems = [
    {
      title: 'Products',
      icon: <FaCode className="text-blue-500" />,
      hasDropdown: true,
      color: 'blue',
      items: [
        { 
          name: 'IDA Pro', 
          description: 'Interactive DisAssembler Professional', 
          icon: <FaShieldAlt className="text-blue-500" />,
          badge: 'Professional'
        },
        { 
          name: 'IDA Free', 
          description: 'Free version of IDA', 
          icon: <FaRocket className="text-green-500" />,
          badge: 'Free'
        },
        { 
          name: 'Hex-Rays Decompiler', 
          description: 'C/C++ decompiler plugin', 
          icon: <FaTools className="text-purple-500" />,
          badge: 'Plugin'
        },
        { 
          name: 'IDA Cloud', 
          description: 'IDA in the cloud', 
          icon: <FaCloud className="text-cyan-500" />,
          badge: 'Cloud'
        }
      ]
    },
    {
      title: 'Downloads',
      icon: <FaDownload className="text-green-500" />,
      hasDropdown: true,
      color: 'green',
      items: [
        { 
          name: 'IDA Free Download', 
          description: 'Download free version instantly', 
          icon: <FaRocket className="text-green-500" />,
          badge: 'Popular'
        },
        { 
          name: 'IDA Pro Demo', 
          description: 'Try IDA Pro for evaluation', 
          icon: <FaPlay className="text-blue-500" />,
          badge: 'Demo'
        },
        { 
          name: 'Latest Updates', 
          description: 'Get the newest features', 
          icon: <FaLightbulb className="text-yellow-500" />,
          badge: 'New'
        },
        { 
          name: 'Previous Versions', 
          description: 'Access older releases', 
          icon: <FaShieldAlt className="text-gray-500" />,
          badge: 'Archive'
        }
      ]
    },
    {
      title: 'Learning',
      icon: <FaGraduationCap className="text-purple-500" />,
      hasDropdown: true,
      color: 'purple',
      items: [
        { 
          name: 'Documentation', 
          description: 'Complete user guides & API reference', 
          icon: <FaBook className="text-blue-500" />,
          badge: 'Docs'
        },
        { 
          name: 'Tutorials', 
          description: 'Step-by-step learning paths', 
          icon: <FaGraduationCap className="text-purple-500" />,
          badge: 'Learn'
        },
        { 
          name: 'Video Library', 
          description: 'Expert demonstrations & walkthroughs', 
          icon: <FaPlay className="text-red-500" />,
          badge: 'Video'
        },
        { 
          name: 'Technical Blog', 
          description: 'Latest insights & research', 
          icon: <FaNewspaper className="text-orange-500" />,
          badge: 'Blog'
        }
      ]
    },
    {
      title: 'Community',
      icon: <FaUsers className="text-orange-500" />,
      hasDropdown: true,
      color: 'orange',
      items: [
        { 
          name: 'Forums', 
          description: 'Connect with other users', 
          icon: <FaUsers className="text-orange-500" />,
          badge: 'Forum'
        },
        { 
          name: 'Bug Reports', 
          description: 'Report issues & feedback', 
          icon: <FaBug className="text-red-500" />,
          badge: 'Issues'
        }
      ]
    },
    {
      title: 'Support',
      icon: <FaEnvelope className="text-red-500" />,
      hasDropdown: false,
      color: 'red'
    }
  ];

  const handleMouseEnter = (index) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    
    if (menuItems[index].hasDropdown) {
      setHoveredItem(index);
      setActiveDropdown(index);
    }
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setHoveredItem(null);
      setActiveDropdown(null);
    }, 150);
  };

  const handleDropdownMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  };

  const colorVariants = {
    blue: 'from-blue-500/10 via-blue-500/5 to-transparent border-blue-200/50',
    green: 'from-green-500/10 via-green-500/5 to-transparent border-green-200/50',
    purple: 'from-purple-500/10 via-purple-500/5 to-transparent border-purple-200/50',
    orange: 'from-orange-500/10 via-orange-500/5 to-transparent border-orange-200/50',
    red: 'from-red-500/10 via-red-500/5 to-transparent border-red-200/50'
  };

  const glowVariants = {
    blue: 'shadow-blue-500/25',
    green: 'shadow-green-500/25',
    purple: 'shadow-purple-500/25',
    orange: 'shadow-orange-500/25',
    red: 'shadow-red-500/25'
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return (
    <nav className="bg-white/80 backdrop-blur-xl shadow-2xl border-b border-gray-100/50 sticky top-0 z-50">
      <div className="absolute inset-0 bg-gradient-to-r from-blue-50/30 via-purple-50/20 to-cyan-50/30"></div>
      
      <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <motion.div 
            className="flex items-center space-x-3 group cursor-pointer"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
          >
            <motion.div 
              className="relative w-10 h-10 bg-gradient-to-br from-blue-600 via-purple-600 to-cyan-600 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
            >
              <FaCog className="text-white text-lg" />
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-400 rounded-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
            </motion.div>
            <div>
              <span className="text-2xl font-black bg-gradient-to-r from-gray-900 via-blue-900 to-purple-900 bg-clip-text text-transparent">
                Hex-Rays
              </span>
              <div className="text-xs text-gray-500 font-medium -mt-1">Reverse Engineering</div>
            </div>
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-2">
            {menuItems.map((item, index) => (
              <div 
                key={index} 
                className="relative"
                onMouseEnter={() => handleMouseEnter(index)}
                onMouseLeave={handleMouseLeave}
              >
                <motion.button
                  className={`relative flex items-center space-x-2 px-5 py-3 rounded-2xl font-semibold text-gray-700 transition-all duration-300 overflow-hidden group ${
                    hoveredItem === index ? 'text-gray-900' : 'hover:text-gray-900'
                  }`}
                  whileHover={{ y: -2 }}
                  whileTap={{ y: 0, scale: 0.98 }}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${colorVariants[item.color]} opacity-0 group-hover:opacity-100 transition-all duration-300 border ${hoveredItem === index ? 'opacity-100' : ''}`}></div>
                  <div className="relative z-10 flex items-center space-x-2">
                    <motion.span 
                      className="text-base"
                      animate={{ scale: hoveredItem === index ? 1.1 : 1 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      {item.icon}
                    </motion.span>
                    <span className="font-bold tracking-tight">{item.title}</span>
                    {item.hasDropdown && (
                      <motion.div
                        animate={{ 
                          rotate: activeDropdown === index ? 180 : 0,
                          scale: hoveredItem === index ? 1.1 : 1
                        }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                      >
                        <FaChevronDown className="text-xs" />
                      </motion.div>
                    )}
                  </div>
                  
                  {/* Hover effect background */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-white/50 to-white/20 opacity-0 group-hover:opacity-100"
                    layoutId={`hover-bg-${index}`}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                </motion.button>

                {/* Enhanced Dropdown Menu */}
                <AnimatePresence mode="wait">
                  {item.hasDropdown && activeDropdown === index && (
                    <motion.div
                      initial={{ 
                        opacity: 0, 
                        y: -20, 
                        scale: 0.9,
                        filter: "blur(4px)"
                      }}
                      animate={{ 
                        opacity: 1, 
                        y: 0, 
                        scale: 1,
                        filter: "blur(0px)"
                      }}
                      exit={{ 
                        opacity: 0, 
                        y: -10, 
                        scale: 0.95,
                        filter: "blur(4px)",
                        transition: { duration: 0.2 }
                      }}
                      transition={{ 
                        duration: 0.4, 
                        ease: [0.25, 0.46, 0.45, 0.94],
                        staggerChildren: 0.1
                      }}
                      className={`absolute top-full left-1/2 transform -translate-x-1/2 mt-4 w-80 bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 py-3 ${glowVariants[item.color]}`}
                      onMouseEnter={handleDropdownMouseEnter}
                      onMouseLeave={handleMouseLeave}
                    >
                      <div className={`absolute inset-0 bg-gradient-to-br ${colorVariants[item.color]} rounded-3xl`}></div>
                      <div className="relative z-10">
                        {item.items.map((subItem, subIndex) => (
                          <motion.a
                            key={subIndex}
                            href="#"
                            className="group relative block px-5 py-4 hover:bg-white/40 transition-all duration-300 first:rounded-t-3xl last:rounded-b-3xl"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: subIndex * 0.1 }}
                            whileHover={{ 
                              x: 8,
                              transition: { type: "spring", stiffness: 300 }
                            }}
                          >
                            <div className="flex items-start space-x-4">
                              <motion.div 
                                className="flex-shrink-0 w-10 h-10 bg-white/80 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300"
                                whileHover={{ 
                                  scale: 1.1,
                                  rotate: 5,
                                  boxShadow: "0 10px 25px rgba(0,0,0,0.1)"
                                }}
                              >
                                {subItem.icon}
                              </motion.div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center space-x-2">
                                  <div className="font-bold text-gray-900 text-base group-hover:text-gray-800 transition-colors">
                                    {subItem.name}
                                  </div>
                                  <motion.span 
                                    className={`px-2 py-1 text-xs font-bold rounded-full bg-gradient-to-r ${
                                      subItem.badge === 'Free' ? 'from-green-500 to-emerald-500 text-white' :
                                      subItem.badge === 'New' ? 'from-yellow-500 to-orange-500 text-white' :
                                      subItem.badge === 'Popular' ? 'from-blue-500 to-purple-500 text-white' :
                                      'from-gray-500 to-gray-600 text-white'
                                    }`}
                                    whileHover={{ scale: 1.05 }}
                                  >
                                    {subItem.badge}
                                  </motion.span>
                                </div>
                                <div className="text-gray-600 text-sm mt-1 leading-relaxed">
                                  {subItem.description}
                                </div>
                              </div>
                            </div>
                            
                            {/* Hover indicator */}
                            <motion.div
                              className="absolute left-0 top-1/2 w-1 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                              style={{ height: '60%', transform: 'translateY(-50%)' }}
                              layoutId={`indicator-${index}-${subIndex}`}
                            />
                          </motion.a>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}

            {/* Enhanced CTA Button */}
            <motion.button
              className="relative ml-6 bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 text-white px-8 py-3 rounded-2xl font-bold shadow-2xl overflow-hidden group"
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 20px 40px rgba(59, 130, 246, 0.4)"
              }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <motion.div 
                className="relative z-10 flex items-center space-x-2"
                whileHover={{ x: 2 }}
              >
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                >
                  <FaPlay className="text-sm" />
                </motion.div>
                <span>Try IDA Free</span>
              </motion.div>
              
              {/* Animated background particles */}
              <div className="absolute inset-0 overflow-hidden rounded-2xl">
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-2 h-2 bg-white/30 rounded-full"
                    animate={{
                      x: [-10, 150],
                      y: [10 + i * 15, 10 + i * 15],
                      opacity: [0, 1, 0],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      delay: i * 0.8,
                      ease: "easeInOut"
                    }}
                  />
                ))}
              </div>
            </motion.button>
          </div>

          {/* Enhanced Mobile Menu Button */}
          <div className="lg:hidden">
            <motion.button
              onClick={() => setIsOpen(!isOpen)}
              className="relative p-3 rounded-2xl text-gray-700 hover:text-blue-600 hover:bg-blue-50/50 transition-all duration-300"
              whileTap={{ scale: 0.9 }}
            >
              <motion.div
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
              >
                {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
              </motion.div>
            </motion.button>
          </div>
        </div>

        {/* Enhanced Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0, y: -20 }}
              animate={{ opacity: 1, height: "auto", y: 0 }}
              exit={{ opacity: 0, height: 0, y: -20 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="lg:hidden border-t border-gray-100/50 py-6 bg-white/50 backdrop-blur-xl rounded-b-3xl"
            >
              {menuItems.map((item, index) => (
                <motion.div 
                  key={index} 
                  className="py-2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <motion.button
                    className="flex items-center justify-between w-full px-6 py-4 text-left text-gray-700 hover:text-blue-600 hover:bg-blue-50/50 rounded-2xl mx-4 font-semibold transition-all duration-300"
                    whileHover={{ x: 8 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="flex items-center space-x-3">
                      <span className="text-lg">{item.icon}</span>
                      <span>{item.title}</span>
                    </div>
                    {item.hasDropdown && <FaChevronDown className="text-sm" />}
                  </motion.button>
                </motion.div>
              ))}

              <motion.div
                className="mt-6 px-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-2xl font-bold shadow-xl">
                  Try IDA Free
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

export default NavigationMenu;