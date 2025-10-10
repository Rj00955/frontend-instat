import { motion } from 'framer-motion';
import { 
  Facebook, 
  MapPin, 
  Phone, 
  Mail, 
  Globe, 
  ArrowRight, 
  Copyright,
  Send,
  Users,
  Briefcase,
  Link2,
  MessageCircle,
  BarChart3,
  Shield
} from 'lucide-react';

const Footer = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        duration: 0.8
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const hoverCard = {
    y: -2,
    transition: { duration: 0.3, ease: "easeOut" }
  };

  const menuItems = [
    { icon: <BarChart3 size={16} />, label: "Actualité", href: "/actus" },
    { icon: <Briefcase size={16} />, label: "Recrutements et appels d'Offres", href: "/recrutement" },
    { icon: <Link2 size={16} />, label: "Liens utiles", href: "/liens-utiles" },
    { icon: <MessageCircle size={16} />, label: "Contact", href: "/contact" }
  ];

  const contactInfo = [
    { icon: <MapPin size={16} />, text: "INSTAT - Rue Jules RANAIVO - ANOSY, BP 485 Antananarivo 101" },
    { icon: <Phone size={16} />, text: "+261 32 11 086 66" },
    { icon: <Mail size={16} />, text: "infos@instat.mg" },
    { icon: <Globe size={16} />, text: "www.instat.mg", link: "/" }
  ];

  return (
    <footer className="bg-gray-900 text-white">
      {/* Header Section - Full Width */}
      <motion.div 
        className="w-full bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 border-b border-gray-600/30"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="container mx-auto px-6 py-8">
          <div className="flex flex-col lg:flex-row items-center justify-between space-y-6 lg:space-y-0">
            {/* Logo and Slogan */}
            <motion.div 
              className="flex items-center space-x-6 flex-col md:flex-row"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-sm border border-white/20 mb-5 md:mb-0">
                <img 
                  src="/images/main/logo/instat-logo_147.png" 
                  alt="INSTAT Logo" 
                  className="h-20 w-auto filter brightness-0 invert"
                />
              </div>
              <div className="text-center lg:text-left">
                <h1 className="text-2xl lg:text-3xl font-bold text-white mb-2">
                  INSTAT MADAGASCAR
                </h1>
                <motion.p 
                  className="text-blue-100 text-lg lg:text-xl italic font-light"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  "La statistique, un outil de gouvernance au service du développement"
                </motion.p>
              </div>
            </motion.div>

            {/* Social Media */}
            <motion.div 
              className="flex items-center space-x-4"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
            >
              <motion.a
                href="https://www.facebook.com/INSTATMadagascar"
                target="_blank"
                rel="noopener noreferrer"
                variants={itemVariants}
                whileHover={{ scale: 1.1, backgroundColor: "#0f1113ff" }}
                className="bg-white/10 hover:bg-blue-600 p-3 rounded-xl backdrop-blur-sm transition-all duration-300 border border-white/20 flex items-center justify-center group"
              >
                <Facebook size={20} className="group-hover:scale-110 transition-transform" />
              </motion.a>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-6 py-12">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          
          {/* Quick Links */}
          <motion.div 
            className="lg:col-span-1"
            variants={itemVariants}
          >
            <motion.div 
              className="bg-gray-800/50 rounded-xl p-6 border border-gray-700 hover:border-blue-500/30 transition-all duration-300 h-full"
              whileHover={hoverCard}
            >
              <h3 className="text-xl font-semibold mb-6 pb-3 border-b border-gray-600 flex items-center space-x-3">
                <div className="w-1 h-6 bg-blue-500 rounded-full"></div>
                <span className="text-white">Navigation</span>
              </h3>
              <ul className="space-y-2">
                {menuItems.map((item, index) => (
                  <motion.li key={index} whileHover={{ x: 3 }}>
                    <a 
                      href={item.href}
                      className="flex items-center space-x-3 p-3 rounded-lg hover:bg-white/5 transition-all duration-300 group border border-transparent hover:border-white/10"
                    >
                      <div className="text-blue-400 group-hover:text-blue-300 transition-colors p-2 bg-blue-500/10 rounded-lg">
                        {item.icon}
                      </div>
                      <span className="text-gray-300 group-hover:text-white transition-colors flex-1">
                        {item.label}
                      </span>
                      <ArrowRight size={14} className="text-gray-500 group-hover:text-blue-400 transform group-hover:translate-x-1 transition-all" />
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </motion.div>

          {/* Contact Information */}
          <motion.div 
            className="lg:col-span-1"
            variants={itemVariants}
          >
            <motion.div 
              className="bg-gray-800/50 rounded-xl p-6 border border-gray-700 hover:border-green-500/30 transition-all duration-300 h-full"
              whileHover={hoverCard}
            >
              <h3 className="text-xl font-semibold mb-6 pb-3 border-b border-gray-600 flex items-center space-x-3">
                <div className="w-1 h-6 bg-green-500 rounded-full"></div>
                <span className="text-white">Coordonnées</span>
              </h3>
              <ul className="space-y-4">
                {contactInfo.map((item, index) => (
                  <motion.li 
                    key={index}
                    className="flex items-start space-x-4 p-3 rounded-lg hover:bg-white/5 transition-all duration-300 group border border-transparent hover:border-white/10"
                    whileHover={{ x: 3 }}
                  >
                    <div className="text-green-400 p-2 bg-green-500/10 rounded-lg mt-0.5 group-hover:scale-110 transition-transform">
                      {item.icon}
                    </div>
                    {item.link ? (
                      <a 
                        href={item.link}
                        className="text-gray-300 hover:text-green-400 transition-colors duration-300 text-sm leading-relaxed flex-1 group-hover:underline"
                      >
                        {item.text}
                      </a>
                    ) : (
                      <span className="text-gray-300 text-sm leading-relaxed flex-1">
                        {item.text}
                      </span>
                    )}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </motion.div>

          {/* Newsletter */}
          <motion.div 
            className="lg:col-span-1"
            variants={itemVariants}
          >
            <motion.div 
              className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 border border-blue-600/30 hover:border-blue-400/50 transition-all duration-300 h-full"
              whileHover={hoverCard}
            >
              <h3 className="text-xl font-semibold mb-6 pb-3 border-b border-blue-600/30 flex items-center space-x-3">
                <div className="w-1 h-6 bg-cyan-400 rounded-full"></div>
                <span className="text-white">Newsletter</span>
              </h3>
              
              <div className="space-y-6">
                <div>
                  <p className="text-gray-300 mb-2 text-sm leading-relaxed">
                    Restez informé des dernières publications statistiques et actualités.
                  </p>
                  <p className="text-blue-300 text-xs flex items-center space-x-1">
                    <Shield size={12} />
                    <span>Respect de votre vie privée</span>
                  </p>
                </div>
                
                <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
                  <motion.div whileHover={{ scale: 1.02 }}>
                    <input
                      type="email"
                      placeholder="votre.email@domaine.com"
                      className="w-full px-4 py-3 bg-white/5 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all duration-300 text-white placeholder-gray-400 text-sm backdrop-blur-sm"
                      required
                    />
                  </motion.div>
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white py-3.5 rounded-lg font-medium transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg hover:shadow-blue-500/20 group"
                  >
                    <span>S'abonner</span>
                    <Send size={16} className="group-hover:translate-x-1 transition-transform" />
                  </motion.button>
                </form>
                
                <motion.p 
                  className="text-xs text-gray-400 text-center pt-2 border-t border-gray-700/50"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                >
                  Désabonnement possible à tout moment
                </motion.p>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Copyright Section */}
      <motion.div 
        className="border-t border-gray-700 bg-gray-800/50 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="container mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row justify-center items-center space-y-3 md:space-y-0">
            <motion.div 
              className="flex items-center space-x-2 text-gray-400 text-sm"
              whileHover={{ scale: 1.02 }}
            >
              <Copyright size={14} />
              <span>
                INSTAT {new Date().getFullYear()} - Tous droits réservés
              </span>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </footer>
  );
};

export default Footer;