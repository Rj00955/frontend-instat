import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Play, Pause, ArrowRight, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';

const URL = "http://localhost:3000";

const BannerSlider = () => {
  const [banners, setBanners] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  // Récupération des données
  useEffect(() => {
    const fetchBanners = async () => {
      try {
        setIsLoading(true);
        const response = await api.get('/banners');
        const data = response.data.data;
        
        await new Promise(resolve => setTimeout(resolve, 800));
        setBanners(data);
      } catch (error) {
        console.error('Erreur lors du chargement des bannières:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchBanners();
  }, []);

  // Navigation automatique
  useEffect(() => {
    if (!isPlaying || banners.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === banners.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [currentIndex, isPlaying, banners.length]);

  const goToSlide = useCallback((index) => {
    setCurrentIndex(index);
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentIndex(current => 
      current === banners.length - 1 ? 0 : current + 1
    );
  }, [banners.length]);

  const prevSlide = useCallback(() => {
    setCurrentIndex(current => 
      current === 0 ? banners.length - 1 : current - 1
    );
  }, [banners.length]);

  // Navigation
  const handleSeeMore = useCallback(() => {
    const currentBanner = banners[currentIndex];
    if (currentBanner?.post?.slug) {
      navigate(`/post/${currentBanner.post.slug}`);
    }
  }, [currentIndex, banners, navigate]);

  // Animations élégantes
  const slideVariants = {
    enter: { opacity: 0 },
    center: { 
      opacity: 1,
      transition: { duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }
    },
    exit: { 
      opacity: 0,
      transition: { duration: 0.7, ease: "easeIn" }
    }
  };

  const glassEffect = "bg-white/10 backdrop-blur-md border border-white/20";
  const glassEffectHover = "hover:bg-white/20 hover:backdrop-blur-lg hover:border-white/30";

  // Écran de chargement avec effet glass
  if (isLoading) {
    return (
      <div className="w-full h-[60vh] md:h-[70vh] lg:h-[85vh] bg-gradient-to-br from-slate-900 via-blue-900/20 to-purple-900/10 flex items-center justify-center">
        <div className={`${glassEffect} rounded-2xl p-8 shadow-2xl`}>
          <div className="text-center space-y-4">
            <div className="w-12 h-12 border-2 border-white/30 border-t-white rounded-full animate-spin mx-auto" />
            <p className="text-white/80 font-light">Chargement des contenus...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!banners || banners.length === 0) {
    return (
      <div className="w-full h-[60vh] md:h-[70vh] lg:h-[85vh] bg-gradient-to-br from-slate-900 via-blue-900/20 to-purple-900/10 flex items-center justify-center">
        <div className={`${glassEffect} rounded-2xl p-8 shadow-2xl max-w-md mx-4`}>
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
              <Sparkles className="w-8 h-8 text-white/80" />
            </div>
            <h2 className="text-xl font-semibold text-white mb-2">
              Aucune bannière disponible
            </h2>
            <p className="text-white/70">
              Revenez bientôt pour découvrir notre contenu
            </p>
          </div>
        </div>
      </div>
    );
  }

  const currentBanner = banners[currentIndex];

  return (
    <div className="relative w-full h-[80vh] md:h-[80vh] lg:h-[85vh] overflow-hidden">
      {/* Slide principale */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          className="absolute inset-0 w-full h-full"
        >
          {/* Image de fond */}
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url(${URL}/images/main/full_size/${currentBanner.image})`
            }}
          />
          
          {/* Overlay gradient élégant */}
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900/60 via-blue-900/30 to-purple-900/20" />
          
          {/* Effets de lumière */}
          <div className="absolute top-0 left-0 w-1/3 h-1/3 bg-blue-400/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-1/3 h-1/3 bg-purple-400/10 rounded-full blur-3xl" />
        </motion.div>
      </AnimatePresence>

      {/* Contenu principal avec effet glassmorphism */}
      <div className="relative h-full flex items-center z-10">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-4xl lg:mx-24 md:mx-20">
            <motion.div
              key={`content-${currentIndex}`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className={`${glassEffect} rounded-3xl p-8 shadow-2xl backdrop-blur-xl`}
            >
              <div className="space-y-6">
                {/* Titre */}
                <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-white leading-tight">
                  {currentBanner.post?.title || 'Titre non disponible'}
                </h2>

                {/* Description */}
                <p className="md:text-lg text-white/80 leading-relaxed max-w-3xl font-light">
                  {currentBanner.post?.excerpt || 'Description non disponible'}
                </p>

                {/* Bouton Voir plus avec effet glass */}
                <div className="pt-4">
                  <motion.button
                    onClick={handleSeeMore}
                    className={`flex items-center space-x-3 ${glassEffect} ${glassEffectHover} text-white px-2 py-4 rounded-2xl font-semibold text-lg transition-all duration-500 shadow-2xl backdrop-blur-lg text-sm`}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span>Explorer le contenu</span>
                    <motion.div
                      whileHover={{ x: 5 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ArrowRight className="w-5 h-5" />
                    </motion.div>
                    
                    {/* Effet de brillance */}
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Contrôles de navigation - seulement si plus d'une bannière */}
      {banners.length > 1 && (
        <>
          {/* Boutons de navigation avec effet glass */}
          <div className="absolute inset-y-0 left-0 flex items-center z-20">
            <motion.button
              onClick={prevSlide}
              className={`ml-6 p-4 ${glassEffect} ${glassEffectHover} text-white rounded-2xl shadow-2xl transition-all duration-300 backdrop-blur-lg`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ChevronLeft className="w-6 h-6" />
            </motion.button>
          </div>

          <div className="absolute inset-y-0 right-0 flex items-center z-20">
            <motion.button
              onClick={nextSlide}
              className={`mr-6 p-4 ${glassEffect} ${glassEffectHover} text-white rounded-2xl shadow-2xl transition-all duration-300 backdrop-blur-lg`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ChevronRight className="w-6 h-6" />
            </motion.button>
          </div>

          {/* Indicateurs de slide en bas */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex items-center space-x-4 z-20">
            {/* Bouton play/pause */}
            <motion.button
              onClick={() => setIsPlaying(!isPlaying)}
              className={`p-3 ${glassEffect} ${glassEffectHover} text-white rounded-2xl shadow-2xl transition-all duration-300 backdrop-blur-lg`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
            </motion.button>

            {/* Points indicateurs avec effet glass */}
            <div className={`flex items-center space-x-3 ${glassEffect} rounded-2xl px-4 py-3 shadow-2xl backdrop-blur-lg`}>
              {banners.map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`rounded-full transition-all duration-300 ${
                    index === currentIndex 
                      ? 'bg-white shadow-lg w-8' 
                      : 'bg-white/40 hover:bg-white/60 w-3'
                  }`}
                  style={{ height: '8px' }}
                  whileHover={{ scale: 1.3 }}
                  whileTap={{ scale: 0.8 }}
                />
              ))}
            </div>

            {/* Compteur de slide */}
            <div className={`${glassEffect} text-white px-4 py-3 rounded-2xl shadow-2xl backdrop-blur-lg`}>
              <span className="font-medium">{currentIndex + 1}</span>
              <span className="text-white/60 mx-2">/</span>
              <span className="text-white/80">{banners.length}</span>
            </div>
          </div>

          {/* Barre de progression élégante */}
          {isPlaying && (
            <div className="absolute bottom-0 left-0 w-full h-1 bg-white/10 z-10 backdrop-blur-sm">
              <motion.div
                className="h-full bg-gradient-to-r from-blue-400 to-purple-400 rounded-r-full"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 5, ease: "linear" }}
                key={currentIndex}
              />
            </div>
          )}
        </>
      )}

      {/* Élément décoratif flottant */}
      <motion.div
        className="absolute top-8 right-8 z-0"
        animate={{
          y: [0, -15, 0],
          rotate: [0, 5, -5, 0]
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <div className={`w-12 h-12 ${glassEffect} rounded-2xl flex items-center justify-center backdrop-blur-lg`}>
          <Sparkles className="w-6 h-6 text-white/80" />
        </div>
      </motion.div>
    </div>
  );
};

export default BannerSlider;