import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaHeart, 
  FaBookmark, 
  FaShare, 
  FaEye, 
  FaClock, 
  FaUser,
  FaCalendar,
  FaTags,
  FaArrowRight,
  FaSearch,
  FaFilter,
  FaStar,
  FaComment,
  FaThumbsUp,
  FaPlay
} from 'react-icons/fa';

const ArticlePresentation = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [hoveredCard, setHoveredCard] = useState(null);
  const [likedArticles, setLikedArticles] = useState(new Set());
  const [bookmarkedArticles, setBookmarkedArticles] = useState(new Set());

  const categories = [
    { id: 'all', name: 'Tous les articles', color: 'from-gray-500 to-gray-700' },
    { id: 'tech', name: 'Technologie', color: 'from-blue-500 to-cyan-500' },
    { id: 'design', name: 'Design', color: 'from-purple-500 to-pink-500' },
    { id: 'business', name: 'Business', color: 'from-green-500 to-emerald-500' },
    { id: 'lifestyle', name: 'Lifestyle', color: 'from-orange-500 to-red-500' }
  ];

  const articles = [
    {
      id: 1,
      title: "L'Intelligence Artificielle révolutionne le développement",
      excerpt: "Découvrez comment l'IA transforme la façon dont nous créons des applications modernes et améliore l'expérience développeur.",
      author: "Marie Dubois",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=100&h=100&fit=crop&crop=face",
      date: "2024-12-15",
      readTime: "8 min",
      category: "tech",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=400&fit=crop",
      likes: 234,
      comments: 18,
      views: 1250,
      featured: true,
      tags: ["IA", "Développement", "Innovation"]
    },
    {
      id: 2,
      title: "Design System : Guide complet pour 2024",
      excerpt: "Créez des interfaces cohérentes et scalables avec les meilleures pratiques du design system moderne.",
      author: "Alexandre Martin",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
      date: "2024-12-12",
      readTime: "12 min",
      category: "design",
      image: "https://images.unsplash.com/photo-1559028012-481c04fa702d?w=800&h=400&fit=crop",
      likes: 187,
      comments: 24,
      views: 890,
      featured: false,
      tags: ["Design", "UI/UX", "System"]
    },
    {
      id: 3,
      title: "Stratégies de croissance pour startups tech",
      excerpt: "Les méthodes éprouvées pour scaler votre startup technologique et atteindre vos objectifs de croissance.",
      author: "Sophie Laurent",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
      date: "2024-12-10",
      readTime: "15 min",
      category: "business",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop",
      likes: 312,
      comments: 35,
      views: 1800,
      featured: true,
      tags: ["Startup", "Croissance", "Business"]
    },
    {
      id: 4,
      title: "Work-Life Balance à l'ère du télétravail",
      excerpt: "Comment maintenir un équilibre sain entre vie professionnelle et personnelle dans un monde de plus en plus connecté.",
      author: "Thomas Petit",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
      date: "2024-12-08",
      readTime: "6 min",
      category: "lifestyle",
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=400&fit=crop",
      likes: 156,
      comments: 12,
      views: 720,
      featured: false,
      tags: ["Lifestyle", "Travail", "Équilibre"]
    },
    {
      id: 5,
      title: "Microservices vs Monolithe : Le débat continue",
      excerpt: "Une analyse approfondie des architectures logicielles modernes et de leurs implications pour votre projet.",
      author: "David Chen",
      avatar: "https://images.unsplash.com/photo-1566492031773-4f4e44671d66?w=100&h=100&fit=crop&crop=face",
      date: "2024-12-06",
      readTime: "10 min",
      category: "tech",
      image: "https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?w=800&h=400&fit=crop",
      likes: 289,
      comments: 41,
      views: 1450,
      featured: false,
      tags: ["Architecture", "Backend", "Microservices"]
    },
    {
      id: 6,
      title: "Animation et micro-interactions en 2024",
      excerpt: "Créez des expériences utilisateur mémorables avec des animations subtiles et des micro-interactions bien pensées.",
      author: "Emma Wilson",
      avatar: "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=100&h=100&fit=crop&crop=face",
      date: "2024-12-04",
      readTime: "9 min",
      category: "design",
      image: "https://images.unsplash.com/photo-1586717799252-bd134ad00e26?w=800&h=400&fit=crop",
      likes: 203,
      comments: 16,
      views: 980,
      featured: true,
      tags: ["Animation", "UX", "Interface"]
    }
  ];

  const filteredArticles = selectedCategory === 'all' 
    ? articles 
    : articles.filter(article => article.category === selectedCategory);

  const handleLike = (articleId) => {
    setLikedArticles(prev => {
      const newSet = new Set(prev);
      if (newSet.has(articleId)) {
        newSet.delete(articleId);
      } else {
        newSet.add(articleId);
      }
      return newSet;
    });
  };

  const handleBookmark = (articleId) => {
    setBookmarkedArticles(prev => {
      const newSet = new Set(prev);
      if (newSet.has(articleId)) {
        newSet.delete(articleId);
      } else {
        newSet.add(articleId);
      }
      return newSet;
    });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 24
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-purple-50/20">
      {/* Header avec gradient animé */}
      <div className="relative overflow-hidden bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900">
        {/* <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.03"%3E%3Ccircle cx="30" cy="30" r="3"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]"></div>
         */}
        <div className="relative max-w-7xl mx-auto px-6 py-20">
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center"
          >
            <motion.h1 
              className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            >
              Articles
              <motion.span 
                className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent ml-4"
                animate={{ 
                  background: [
                    'linear-gradient(to right, #06b6d4, #a855f7)',
                    'linear-gradient(to right, #a855f7, #06b6d4)',
                    'linear-gradient(to right, #06b6d4, #a855f7)'
                  ]
                }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                Premium
              </motion.span>
            </motion.h1>
            
            <motion.p 
              className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              Découvrez notre collection d'articles soigneusement sélectionnés par nos experts
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <div className="relative">
                <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Rechercher un article..."
                  className="w-80 pl-12 pr-4 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl text-white placeholder-slate-300 focus:outline-none focus:border-cyan-400 transition-all duration-300"
                />
              </div>
              
              <motion.button
                className="flex items-center space-x-2 px-6 py-4 bg-gradient-to-r from-cyan-500 to-purple-500 text-white rounded-2xl font-semibold shadow-lg hover:shadow-xl"
                whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(0,0,0,0.3)" }}
                whileTap={{ scale: 0.95 }}
              >
                <FaFilter />
                <span>Filtres</span>
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Particules flottantes */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-white/20 rounded-full"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
                animate={{
                  y: [-20, -100],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 3 + Math.random() * 2,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Filtres de catégories */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <motion.div
          className="flex flex-wrap justify-center gap-4 mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          {categories.map((category) => (
            <motion.button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`relative px-6 py-3 rounded-full font-semibold transition-all duration-300 overflow-hidden ${
                selectedCategory === category.id
                  ? 'text-white shadow-lg scale-105'
                  : 'text-slate-600 hover:text-slate-800 bg-white/80 hover:bg-white shadow-md hover:shadow-lg'
              }`}
              whileHover={{ scale: selectedCategory === category.id ? 1.05 : 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {selectedCategory === category.id && (
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-r ${category.color}`}
                  layoutId="activeCategory"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <span className="relative z-10">{category.name}</span>
            </motion.button>
          ))}
        </motion.div>

        {/* Grille d'articles */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          key={selectedCategory}
        >
          <AnimatePresence mode="wait">
            {filteredArticles.map((article, index) => (
              <motion.article
                key={article.id}
                variants={itemVariants}
                layout
                className={`group relative bg-white/80 backdrop-blur-sm rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-white/50 ${
                  article.featured ? 'ring-2 ring-gradient-to-r ring-cyan-500/50' : ''
                }`}
                onMouseEnter={() => setHoveredCard(article.id)}
                onMouseLeave={() => setHoveredCard(null)}
                whileHover={{ 
                  y: -8,
                  transition: { type: "spring", stiffness: 300 }
                }}
              >
                {/* Badge Featured */}
                {article.featured && (
                  <motion.div
                    className="absolute top-4 left-4 z-20 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold"
                    initial={{ scale: 0, rotate: -10 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: index * 0.1 + 0.5 }}
                  >
                    <FaStar className="inline mr-1" />
                    Populaire
                  </motion.div>
                )}

                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <motion.img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  
                  {/* Actions overlay */}
                  <motion.div
                    className="absolute top-4 right-4 flex space-x-2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: hoveredCard === article.id ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <motion.button
                      onClick={() => handleBookmark(article.id)}
                      className={`p-2 rounded-full backdrop-blur-sm transition-colors ${
                        bookmarkedArticles.has(article.id)
                          ? 'bg-yellow-500 text-white'
                          : 'bg-white/20 text-white hover:bg-white/30'
                      }`}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <FaBookmark className="text-sm" />
                    </motion.button>
                    
                    <motion.button
                      className="p-2 rounded-full bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 transition-colors"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <FaShare className="text-sm" />
                    </motion.button>
                  </motion.div>

                  {/* Play button pour les articles vidéo */}
                  {Math.random() > 0.7 && (
                    <motion.div
                      className="absolute inset-0 flex items-center justify-center"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: hoveredCard === article.id ? 1 : 0 }}
                    >
                      <motion.button
                        className="w-16 h-16 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <FaPlay className="text-slate-800 ml-1" />
                      </motion.button>
                    </motion.div>
                  )}
                </div>

                {/* Contenu */}
                <div className="p-6">
                  {/* Métadonnées */}
                  <div className="flex items-center justify-between mb-4 text-sm text-slate-500">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-1">
                        <FaCalendar className="text-xs" />
                        <span>{new Date(article.date).toLocaleDateString('fr-FR')}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <FaClock className="text-xs" />
                        <span>{article.readTime}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <span className="flex items-center space-x-1">
                        <FaEye className="text-xs" />
                        <span>{article.views}</span>
                      </span>
                    </div>
                  </div>

                  {/* Titre */}
                  <motion.h3 
                    className="text-xl font-bold text-slate-800 mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors"
                    layoutId={`title-${article.id}`}
                  >
                    {article.title}
                  </motion.h3>

                  {/* Extrait */}
                  <p className="text-slate-600 mb-4 line-clamp-3 leading-relaxed">
                    {article.excerpt}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {article.tags.map((tag, tagIndex) => (
                      <motion.span
                        key={tagIndex}
                        className="px-2 py-1 bg-slate-100 text-slate-600 rounded-lg text-xs font-medium"
                        whileHover={{ scale: 1.05, backgroundColor: '#e2e8f0' }}
                      >
                        #{tag}
                      </motion.span>
                    ))}
                  </div>

                  {/* Auteur et actions */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <motion.img
                        src={article.avatar}
                        alt={article.author}
                        className="w-10 h-10 rounded-full object-cover"
                        whileHover={{ scale: 1.1 }}
                      />
                      <div>
                        <div className="font-semibold text-slate-800 text-sm">{article.author}</div>
                        <div className="text-xs text-slate-500">Expert</div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      <motion.button
                        onClick={() => handleLike(article.id)}
                        className={`flex items-center space-x-1 text-sm transition-colors ${
                          likedArticles.has(article.id) 
                            ? 'text-red-500' 
                            : 'text-slate-500 hover:text-red-500'
                        }`}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <FaHeart className={likedArticles.has(article.id) ? 'fill-current' : ''} />
                        <span>{article.likes + (likedArticles.has(article.id) ? 1 : 0)}</span>
                      </motion.button>

                      <div className="flex items-center space-x-1 text-sm text-slate-500">
                        <FaComment />
                        <span>{article.comments}</span>
                      </div>
                    </div>
                  </div>

                  {/* Bouton de lecture */}
                  <motion.button
                    className="w-full mt-6 bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-2xl font-semibold flex items-center justify-center space-x-2 opacity-0 group-hover:opacity-100 transition-all duration-300"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span>Lire l'article</span>
                    <FaArrowRight className="text-sm" />
                  </motion.button>
                </div>

                {/* Effet de glow au hover */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  initial={false}
                />
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bouton Load More */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
        >
          <motion.button
            className="px-12 py-4 bg-gradient-to-r from-slate-800 to-slate-900 text-white rounded-2xl font-semibold shadow-lg hover:shadow-xl relative overflow-hidden group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="relative z-10">Charger plus d'articles</span>
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};

export default ArticlePresentation;