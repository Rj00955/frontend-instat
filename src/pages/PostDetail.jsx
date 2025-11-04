import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Download, Tag, ArrowLeft, Share2 } from 'lucide-react';
import api from '../services/api';
import SimilarPosts from './SimilarPosts';
import Sidebar from '../components/Menu/Sidebar';

const API_URL = "http://localhost:8000";

const PostDetail = () => {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [similarPosts, setSimilarPosts] = useState([]);
  const [postFiles, setPostFiles] = useState([]);
  const [similarTitle, setSimilarTitle] = useState('Articles similaires');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPost();
  }, [slug]);

  const fetchPost = async () => {
    try {
        setLoading(true);
        setError(null);
        const response = await api.get(`/post/${slug}`);
        const data = response.data.data;
        
        setPost(data.post);
        setSimilarPosts(data.similarPosts || []);
        setPostFiles(data.postFiles || []);
        setSimilarTitle(data.similar_title || 'Articles similaires');
    } catch (err) {
      console.error('Erreur lors du chargement de l\'article:', err);
      setError('Impossible de charger l\'article. Veuillez réessayer.');
    } finally {
      setLoading(false);
    }
  };

  const getFileLogo = (filename) => {
    const extension = filename.split('.').pop().toLowerCase();
    const logos = {
      pdf: 'pdf.png',
      doc: 'word.png',
      docx: 'word.png',
      xls: 'excel.png',
      xlsx: 'excel.png',
      ppt: 'powerpoint.png',
      pptx: 'powerpoint.png',
      zip: 'archive.png',
      rar: 'archive.png'
    };
    return logos[extension] || 'file.png';
  };

  const formatFileSize = (sizeInBytes) => {
    return `${(sizeInBytes * 0.000001).toFixed(2)} Mo`;
  };

  const shareOnFacebook = () => {
    const url = encodeURIComponent(window.location.href);
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, '_blank');
  };

  const shareOnTwitter = () => {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(post?.title || '');
    window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, '_blank');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="text-gray-600 mt-4 text-lg">Chargement de l'article...</p>
        </div>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto">
          <div className="bg-red-50 border border-red-200 rounded-xl p-8 shadow-sm">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
            <p className="text-red-600 mb-6 text-lg">{error || 'Article non trouvé'}</p>
            <Link
              to="/"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-all duration-300 hover:shadow-lg"
            >
              <ArrowLeft className="w-4 h-4" />
              Retour à l'accueil
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex flex-col">
      {/* Contenu principal avec sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-4 flex-1">
        {/* Contenu de l'article */}
        <div className="lg:col-span-3 overflow-y-auto">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Back Button */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="mb-8"
            >
              <Link
                to="/"
                className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 transition-all duration-300 group"
              >
                <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                <span className="font-medium">Retour à l'accueil</span>
              </Link>
            </motion.div>

            {/* Blog Content */}
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
            >
              {/* Featured Image */}
              {post.image && (
                <motion.div
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8 }}
                  className="relative h-64 sm:h-80 lg:h-96 w-full overflow-hidden"
                >
                  <img
                    src={`${API_URL}/images/main/full_size/${post.image}`}
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </motion.div>
              )}

              <div className="p-6 sm:p-8">
                {/* Title */}
                <motion.h1
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight mb-6"
                >
                  {post.title}
                </motion.h1>

                {/* Metadata */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="flex items-center gap-4 py-4 border-y border-gray-100 mb-6"
                >
                  <div className="flex items-center gap-2 text-gray-600">
                    <Calendar className="w-4 h-4 text-blue-600" />
                    <span className="text-sm font-medium">{post.datePublication}</span>
                  </div>
                </motion.div>

                {/* Blog Post Body */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-p:text-gray-700 prose-li:text-gray-700 prose-strong:text-gray-900 prose-a:text-blue-600 hover:prose-a:text-blue-700 mb-8"
                >
                  <div dangerouslySetInnerHTML={{ __html: post.body }} />
                </motion.div>

                {/* Downloadable Documents */}
                {postFiles.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="bg-gray-50 rounded-xl p-6 mb-8 border border-gray-200"
                  >
                    <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                      <Download className="w-5 h-5 text-blue-600" />
                      Document(s) téléchargeable(s)
                    </h3>
                    <div className="space-y-3">
                      {postFiles.map((postFile, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.6 + index * 0.1 }}
                          className="flex items-center gap-4 p-4 bg-white rounded-lg border border-gray-200 hover:border-blue-300 transition-all duration-300 hover:shadow-sm"
                        >
                          <img
                            src={`/img/icon/${getFileLogo(postFile.file)}`}
                            className="w-8 h-8"
                            alt="File type"
                          />
                          <div className="flex-1 min-w-0">
                            <p className="text-gray-900 font-medium truncate">
                              {postFile.file}
                            </p>
                            <p className="text-gray-500 text-sm">
                              {formatFileSize(postFile.size)}
                            </p>
                          </div>
                          <a
                            target="_blank"
                            rel="noopener noreferrer"
                            href={`/documents/upload/main/${postFile.file}`}
                            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-all duration-300 hover:shadow-lg"
                          >
                            <Download className="w-4 h-4" />
                            <span className="text-sm font-medium">Télécharger</span>
                          </a>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Blog Post Footer */}
                <motion.footer
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.7 }}
                  className="border-t border-gray-100 pt-6"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                      {post.type_post === "publication" && post.levelName && (
                        <Link
                          to={`/post/level/${post.level}`}
                          className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-3 py-2 rounded-full text-sm font-medium hover:bg-blue-100 transition-all duration-300 border border-blue-100"
                        >
                          <Tag className="w-3 h-3" />
                          {post.levelName}
                        </Link>
                      )}
                      
                      {post.id_region && post.region && (
                        <Link
                          to={`/region/${post.region.slug}`}
                          className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-3 py-2 rounded-full text-sm font-medium hover:bg-green-100 transition-all duration-300 border border-green-100"
                        >
                          <Tag className="w-3 h-3" />
                          {post.region.name}
                        </Link>
                      )}
                      
                      {post.thematics && post.thematics.map((thematic, index) => (
                        <Link
                          key={thematic.id || index}
                          to={`/thematique/${thematic.slug}`}
                          className="inline-flex items-center gap-2 bg-purple-50 text-purple-700 px-3 py-2 rounded-full text-sm font-medium hover:bg-purple-100 transition-all duration-300 border border-purple-100"
                        >
                          <Tag className="w-3 h-3" />
                          {thematic.name}
                        </Link>
                      ))}
                    </div>

                    {/* Share Buttons */}
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium text-gray-600">
                        Partager:
                      </span>
                      <div className="flex gap-2">
                        <button
                          onClick={shareOnFacebook}
                          className="w-10 h-10 flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition-all duration-300 hover:shadow-lg transform hover:scale-105"
                          title="Partager sur Facebook"
                        >
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                          </svg>
                        </button>
                        
                        <button
                          onClick={shareOnTwitter}
                          className="w-10 h-10 flex items-center justify-center bg-blue-400 hover:bg-blue-500 text-white rounded-xl transition-all duration-300 hover:shadow-lg transform hover:scale-105"
                          title="Partager sur Twitter"
                        >
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.footer>
              </div>
            </motion.article>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:border-l lg:border-gray-200 bg-gray-50/50">
          <Sidebar />
        </div>
      </div>

      {/* Similar Posts */}
      <SimilarPosts 
        posts={similarPosts} 
        title={similarTitle} 
      />

      {/* Footer visuel */}
      <div className="h-8 bg-gradient-to-t from-gray-800 to-gray-900 mt-auto"></div>
    </div>
  );
};

export default PostDetail;