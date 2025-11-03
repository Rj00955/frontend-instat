import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, ArrowRight, Tag, Loader } from 'lucide-react';
import api from '../../services/api';

const APIURL = "http://localhost:8000"

const CategoryPostsGrid = ( { slug } ) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [loadedImages, setLoadedImages] = useState(new Set());

  useEffect(() => {
    fetchPosts();
    console.log(posts);
    
  }, []);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      setError(null);
      console.log(slug);
      
      const response = await api.get(`/thematique/${slug}`);
      const data = response.data.data.posts.data;
      console.log(data);
      
      setPosts(data );
    } catch (error) {
      console.error('Erreur lors du chargement des posts:', err);
      setError('Impossible de charger les articles. Veuillez réessayer.');
    } finally {
      setLoading(false);
    }
  };

  const handleImageLoad = (postId) => {
    setLoadedImages(prev => new Set(prev).add(postId));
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

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 20 
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  const imageVariants = {
    hidden: { scale: 1.1, opacity: 0 },
    visible: { 
      scale: 1, 
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  // États de chargement et d'erreur
  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="text-center">
          <Loader className="w-12 h-12 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-gray-600 text-lg">Chargement des articles...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="text-center">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md">
            <p className="text-red-600 mb-4">{error}</p>
            <button
              onClick={fetchPosts}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors duration-300"
            >
              Réessayer
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!posts || posts.length === 0) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="text-center">
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 max-w-md">
            <p className="text-gray-600 mb-2">Aucun article disponible</p>
            <p className="text-gray-500 text-sm">Les articles seront publiés prochainement.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12 px-2 sm:px-4 md:px-0"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <AnimatePresence>
        {posts.map((post) => (
          <motion.article
            key={post.id}
            variants={cardVariants}
            layout
            className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 border border-1 hover:border-gray-300"
          >
            {/* Image Container */}
            {post.image && (
              <div className="relative overflow-hidden bg-gray-200">
                <motion.div
                  className="relative h-48 lg:h-56"
                  initial="hidden"
                  animate={loadedImages.has(post.id) ? "visible" : "hidden"}
                >
                  <motion.img
                    src={`${APIURL}/images/main/full_size/${post.image}`}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    variants={imageVariants} 
                    onLoad={() => handleImageLoad(post.id)}
                    onError={(e) => {
                      // Fallback si l'image ne charge pas
                      e.target.style.display = 'none';
                    }}
                  />
                  
                  {/* Date Badge */}
                  <motion.div 
                    className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm rounded-lg shadow-lg p-3 text-center min-w-16"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3, duration: 0.4 }}
                  >
                    <div className="text-blue-600 font-bold text-lg leading-none">
                      {post.dayUpd || '15'}
                    </div>
                    <div className="text-gray-600 text-xs uppercase font-semibold mt-1">
                      {post.monthUpd || 'Jan'}
                    </div>
                    <div className="text-gray-500 text-xs">
                      {post.yearUpd || '2024'}
                    </div>
                  </motion.div>

                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </motion.div>
              </div>
            )}

            {/* Content */}
            <div className="p-6">
              {/* Title */}
              <motion.h3 
                className="font-semibold text-gray-900 leading-tight mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors duration-300"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <a href={`/post/${post.slug}`} className="hover:no-underline text-blue-500">
                  {post.title || 'Titre non disponible'}
                </a>
              </motion.h3>

              {/* Metadata */}
              <div className="flex items-center gap-4 py-3 border-y border-gray-100 mb-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Clock className="w-4 h-4" />
                  <span>{post.DiffDateUpd || 'Récemment'}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Calendar className="w-4 h-4" />
                  <span>
                    {post.dayUpd || '1'} {post.monthUpd || 'Jan'} {post.yearUpd || '2024'}
                  </span>
                </div>
              </div>

              {/* Excerpt */}
              <div 
                className="text-gray-700 leading-relaxed mb-4 line-clamp-3 prose prose-sm max-w-none"
                dangerouslySetInnerHTML={{ 
                  __html: post.body || '<p>Aucun extrait disponible pour cet article.</p>' 
                }}
              />

              {/* Read More Link */}
              <motion.div whileHover={{ x: 5 }} className="mb-5">
                <a 
                  href={`/post/${post.slug}`}
                  className="inline-flex hover:text-white hover:border-blue-500/50 items-center gap-2 text-blue-600 hover:text-blue-700 bg-blue-500/20 hover:bg-blue-500/50 rounded-full border border-2 border-blue-300 px-3 py-1 font-medium text-sm transition-colors duration-300 group/link"
                >
                  <span>Lire l'article</span>
                  <ArrowRight className="w-4 h-4 transform group-hover/link:translate-x-1 transition-transform duration-300" />
                </a>
              </motion.div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-100">
                {post.id_regionD && (
                  <motion.a 
                    href={`/region/${post.region.slug}`}
                    whileHover={{ scale: 1.05 }}
                    className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-medium hover:bg-blue-100 transition-colors duration-300"
                  >
                    <Tag className="w-3 h-3" />
                    {post.region.name}
                  </motion.a>
                )}
                
                {post.level && (
                  <motion.a 
                    href={`/post/level/${post.level}`}
                    whileHover={{ scale: 1.05 }}
                    className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-medium hover:bg-blue-100 transition-colors duration-300"
                  >
                    <Tag className="w-3 h-3" />
                    {post.level}
                  </motion.a>
                )}
                
                {post.thematics && post.thematics.map((thematic, index) => (
                  <motion.a
                    key={thematic.slug || index}
                    href={`/post/thematic/${thematic.slug}`}
                    whileHover={{ scale: 1.05 }}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1 * index }}
                    className="inline-flex items-center gap-1 bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-medium hover:bg-gray-200 transition-colors duration-300"
                  >
                    <Tag className="w-3 h-3" />
                    {thematic.name}
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </AnimatePresence>
    </motion.div>
  );
};

export default CategoryPostsGrid;