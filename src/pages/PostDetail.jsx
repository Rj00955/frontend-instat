import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Download, Tag, ArrowLeft, Share2 } from 'lucide-react';
import api from '../services/api';
import SimilarPosts from './SimilarPosts';
import Sidebar from '../components/Menu/Sidebar';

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
      
      if (response.data.success) {
        const data = response.data.data;
        setPost(data.post);
        setSimilarPosts(data.similarPosts || []);
        setPostFiles(data.postFiles || []);
        setSimilarTitle(data.similar_title || 'Articles similaires');
      } else {
        setError(response.data.message || 'Article non trouvé');
      }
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
      <div className="g-py-30 g-py-lg-80">
        <div className="container container-lg">
          <div className="text-center py-20">
            <div className="spinner-border text-blue-600" role="status">
              <span className="sr-only">Chargement...</span>
            </div>
            <p className="text-gray-600 mt-4">Chargement de l'article...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="g-py-30 g-py-lg-80">
        <div className="container container-lg">
          <div className="text-center py-20">
            <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md mx-auto">
              <p className="text-red-600 mb-4">{error || 'Article non trouvé'}</p>
              <Link
                to="/"
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors duration-300"
              >
                Retour à l'accueil
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="g-py-30 g-py-lg-80">
      <div className="container container-lg">
        <div className="row justify-content-center g-px-10 g-px-lg-0">
          {/* Principal Content */}
          <div className="post-container col-sm-10 col-md-8 col-lg-9 g-mb-50 g-mb-lg-0">
            {/* Back Button */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="mb-6"
            >
              <Link
                to="/"
                className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 transition-colors duration-300"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Retour à l'accueil</span>
              </Link>
            </motion.div>

            {/* Blog Content */}
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="blog-post g-mb-30"
            >
              {/* Blog Post Header */}
              <div className="blog-post-header g-mb-20">
                {/* Featured Image */}
                {post.image && (
                  <motion.div
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    className="g-h300 g-lg-h400 bg-cover g-mb-20 img-w90 rounded-xl overflow-hidden shadow-lg"
                    style={{
                      backgroundImage: `url(/images/main/full_size/${post.image})`
                    }}
                  />
                )}

                {/* Title */}
                <motion.h1
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="title font-weight-semibold g-mb-15 text-3xl lg:text-4xl text-gray-900 leading-tight"
                >
                  {post.title}
                </motion.h1>

                {/* Metadata */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="d-flex align-items-center g-py-10 g-border-y g-border-gray-lighten-3"
                >
                  <div className="g-pr-15 flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-blue-600" />
                    <p className="g-font-size-14 g-text-primary text-gray-600">
                      {post.datePublication}
                    </p>
                  </div>
                </motion.div>
              </div>
              {/* END Blog Post Header */}

              {/* Blog Post Body */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="blog-post-body g-mb-50 prose prose-lg max-w-none"
              >
                <div 
                  className="text-gray-700 leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: post.body }}
                />
              </motion.div>
              {/* END Blog Post Body */}

              {/* Downloadable Documents */}
              {postFiles.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="g-mb-20 bg-gray-50 rounded-lg p-6"
                >
                  <p className="text-uppercase font-weight-semibold text-gray-800 mb-4">
                    Document(s) téléchargeable(s):
                  </p>
                  <div className="space-y-3">
                    {postFiles.map((postFile, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.6 + index * 0.1 }}
                        className="flex items-center gap-3 g-py-2 hover:bg-white rounded-lg p-3 transition-colors duration-200"
                      >
                        <img
                          src={`/img/icon/${getFileLogo(postFile.file)}`}
                          className="picto-thumb w-6 h-6"
                          alt="File type"
                        />
                        <a
                          target="_blank"
                          rel="noopener noreferrer"
                          href={`/documents/upload/main/${postFile.file}`}
                          className="text-blue-600 hover:text-blue-700 flex items-center gap-2 transition-colors duration-200"
                        >
                          <span className="flex-1">
                            {postFile.file} ({formatFileSize(postFile.size)})
                          </span>
                          <Download className="w-4 h-4" />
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
                className="blog-post-footer g-border-y g-border-gray-lighten-2 g-py-20"
              >
                <div className="row justify-content-between align-items-center">
                  {/* Tags */}
                  <div className="col-12 col-sm-auto g-mb-20 g-mb-sm-0">
                    <div className="flex flex-wrap gap-2">
                      {post.type_post === "publication" && post.levelName && (
                        <Link
                          to={`/post/level/${post.level}`}
                          className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 px-3 py-2 rounded-full text-sm font-medium hover:bg-blue-100 transition-colors duration-300"
                        >
                          <Tag className="w-3 h-3" />
                          {post.levelName}
                        </Link>
                      )}
                      
                      {post.id_region && post.region && (
                        <Link
                          to={`/region/${post.region.slug}`}
                          className="inline-flex items-center gap-1 bg-green-50 text-green-700 px-3 py-2 rounded-full text-sm font-medium hover:bg-green-100 transition-colors duration-300"
                        >
                          <Tag className="w-3 h-3" />
                          {post.region.name}
                        </Link>
                      )}
                      
                      {post.thematics && post.thematics.map((thematic, index) => (
                        <Link
                          key={thematic.id || index}
                          to={`/thematique/${thematic.slug}`}
                          className="inline-flex items-center gap-1 bg-purple-50 text-purple-700 px-3 py-2 rounded-full text-sm font-medium hover:bg-purple-100 transition-colors duration-300"
                        >
                          <Tag className="w-3 h-3" />
                          {thematic.name}
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* Share Buttons */}
                  <div className="col-12 col-sm-auto g-mt-10">
                    <div className="d-flex align-items-center">
                      <span className="text-uppercase g-mr-10 text-gray-600 text-sm font-medium">
                        Partager:
                      </span>
                      <div className="flex gap-2">
                        <button
                          onClick={shareOnFacebook}
                          className="w-10 h-10 flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white rounded-full transition-colors duration-300"
                          title="Partager sur Facebook"
                        >
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                          </svg>
                        </button>
                        
                        <button
                          onClick={shareOnTwitter}
                          className="w-10 h-10 flex items-center justify-center bg-blue-400 hover:bg-blue-500 text-white rounded-full transition-colors duration-300"
                          title="Partager sur Twitter"
                        >
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.footer>
              {/* END Blog Post Footer */}
            </motion.article>
            {/* END article */}
          </div>
          {/* end Principal Content */}

          {/* Right Sidebar */}
          <div className="col-sm-10 col-md-4 col-lg-3">
            <Sidebar />
          </div>
        </div>
      </div>

      {/* Similar Posts */}
      <SimilarPosts 
        posts={similarPosts} 
        title={similarTitle} 
      />
    </div>
  );
};

export default PostDetail;