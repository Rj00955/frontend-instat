import { motion } from 'framer-motion';
import { 
  Search, 
  TrendingUp, 
  FolderOpen, 
  MapPin, 
  Newspaper,
  ChevronRight,
  Filter
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { FaSearch } from 'react-icons/fa';
import { GoArrowLeft, GoArrowRight } from 'react-icons/go';

const APIURL = "http://localhost:3000";

const Sidebar = () => {
  const [sidebarData, setSidebarData] = useState({
    covid_thematics: [],
    thematics: [],
    regions: [],
    actualites: []
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchSidebarData();
  }, []);

  const fetchSidebarData = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/menu/sidebar');
      const data = await response.json();
      setSidebarData(data.data);
    } catch (error) {
      console.error('Error fetching sidebar data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    // Implémenter la recherche
    console.log('Search term:', searchTerm);
  };

  const containerVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 }
    }
  };

  const hoverEffect = {
    scale: 1.02,
    transition: { duration: 0.2 }
  };

  if (isLoading) {
    return (
      <div className="w-full lg:w-80 bg-white rounded-xl border border-gray-200 p-6">
        <div className="animate-pulse space-y-6">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="space-y-3">
              <div className="h-4 bg-gray-200 rounded w-3/4"></div>
              <div className="h-3 bg-gray-200 rounded w-full"></div>
              <div className="h-3 bg-gray-200 rounded w-5/6"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <motion.aside 
      className="w-full bg-white border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <div className="p-6 space-y-8">
      <motion.div
        variants={itemVariants}
        className="w-full max-w-md mx-auto"
      >
        <form
          onSubmit={handleSearch}
          className="relative bg-white/70 backdrop-blur-md shadow-sm border border-gray-200 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-md"
        >
          <div className="flex items-center">
            {/* Icône à gauche */}
            <div className="pl-4 text-gray-400">
              <Search size={20} />
            </div>

            {/* Champ de recherche */}
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Rechercher une publication, un auteur, une région..."
              className="flex-1 bg-transparent px-3 py-3 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-0 text-sm"
            />

            {/* Bouton animé */}
            <motion.button
              type="submit"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-blue-600 hover:bg-blue-700 text-white h-11 px-4 py-2.5 rounded-l-none rounded-r-2xl font-medium transition-colors duration-300"
            >
              <GoArrowRight />
            </motion.button>
          </div>
        </form>
      </motion.div>


        {/* COVID-19 Section */}
        <motion.div variants={itemVariants}>
          <div className="flex items-center space-x-3 mb-4 pb-3 border-b border-gray-100">
            <div className="p-2 bg-blue-100 rounded-lg">
              <TrendingUp size={20} className="text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800">Impact COVID-19</h3>
          </div>
          <ul className="space-y-2">
            {sidebarData.covid_thematics?.map((thematic, index) => (
              <motion.li key={thematic.id} whileHover={hoverEffect}>
                <a
                  href={`/post/showByThematic/${thematic.slug}`}
                  className="flex items-center space-x-3 p-3 rounded-lg hover:bg-blue-50 transition-all duration-300 group border border-transparent hover:border-blue-100"
                >
                  <ChevronRight size={16} className="text-blue-400 group-hover:text-blue-600 transition-colors" />
                  <span className="text-gray-700 group-hover:text-blue-800 transition-colors text-sm font-medium">
                    {thematic.alias}
                  </span>
                </a>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Thematics Widget */}
        <motion.div variants={itemVariants}>
          <div className="flex items-center space-x-3 mb-4 pb-3 border-b border-gray-100">
            <div className="p-2 bg-blue-100 rounded-lg">
              <FolderOpen size={20} className="text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800">Thématiques</h3>
          </div>
          <div className="grid grid-cols-4 gap-4">
            {sidebarData.thematics?.map((thematic) => (
              <motion.a
                key={thematic.id}
                href={`/post/showByThematic/${thematic.slug}`}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="flex flex-col items-center p-3 rounded-xl transition-all duration-300 group"
              >
                <div className="w-12 h-12 mb-2 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                  <img
                    src={`${APIURL}/img/picto_thematique/${thematic.picto}`}
                    alt={thematic.name}
                    title={thematic.name}
                    className="rounded-lg object-contain text-xs"
                  />
                </div>
                <span className="text-xs font-medium text-center leading-tight group-hover:text-blue-800 bg-blue-300/20 text-blue-500 rounded-full border px-2 border-blue-500/20 transition-colors">
                  {thematic.name.substring(0, 4)}
                </span>
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Regions Widget */}
        <motion.div variants={itemVariants}>
          <div className="flex items-center space-x-3 mb-4 pb-3 border-b border-gray-100">
            <div className="p-2 bg-green-100 rounded-lg">
              <MapPin size={20} className="text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800">Régions</h3>
          </div>
          <div className="grid grid-cols-4 gap-4">
            {sidebarData.regions?.map((region) => (
              <motion.a
                key={region.id}
                href={`/post/showByRegion/${region.slug}`}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="flex flex-col items-center p-3 rounded-xl transition-all duration-300 group"
              >
                <div className="w-12 h-12 mb-2 bg-green-100 rounded-lg flex items-center justify-center group-hover:bg-green-200 transition-colors overflow-hidden">
                  <img
                    src={`${APIURL}/img/picto_region/${region.picto}`}
                    alt={region.name}
                    title={region.name}
                    className="w-10 h-10 object-contain text-xs"
                  />
                </div>
                <span className="text-xs text-green-500 border border-green-500/20 bg-green-300/20 rounded-full px-2 font-medium text-center leading-tight group-hover:text-green-800 transition-colors">
                  {region.name.substring(0, 5)}
                </span>
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Actualités Widget */}
        <motion.div variants={itemVariants}>
          <div className="flex items-center space-x-3 mb-4 pb-3 border-b border-gray-100">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Newspaper size={20} className="text-purple-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800">Actualités</h3>
          </div>
          <div className="space-y-4">
            {sidebarData.actualites?.map((post) => (
              <motion.a
                key={post.id}
                href={`/post/show/${post.slug}`}
                whileHover={{ x: 5 }}
                className="flex items-start space-x-4 p-3 rounded-xl hover:bg-purple-50 transition-all duration-300 group border border-transparent hover:border-purple-100"
              >
                <div className="flex-shrink-0 w-16 h-16 bg-gray-100 rounded-lg overflow-hidden border border-gray-200 group-hover:border-purple-200 transition-colors">
                  <img
                    src={`${APIURL}/images/main/full_size/${post.image}`}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-600 leading-relaxed group-hover:text-purple-800 transition-colors line-clamp-2">
                    {post.excerpt?.substring(0, 50)}...
                  </p>
                  <motion.span 
                    className="inline-block text-xs text-purple-600 font-medium mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    whileHover={{ x: 3 }}
                  >
                    Lire plus →
                  </motion.span>
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>

      </div>
    </motion.aside>
  );
};

export default Sidebar;