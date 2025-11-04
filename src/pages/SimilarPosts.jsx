import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowRight } from 'lucide-react';

const SimilarPosts = ({ posts, title = 'Articles similaires' }) => {
  if (!posts || posts.length === 0) {
    return null;
  }

  return (
    <section className="bg-gray-50 py-12">
      <div className="container container-lg">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-2xl font-bold text-gray-900 mb-8 text-center"
        >
          {title}
        </motion.h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {posts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
            >
              {post.image && (
                <div className="h-40 bg-gray-200 overflow-hidden">
                  <img
                    src={`/images/main/full_size/${post.image}`}
                    alt={post.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
              )}
              
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                  <Link 
                    to={`/post/${post.slug}`}
                    className="hover:text-blue-600 transition-colors duration-300"
                  >
                    {post.title}
                  </Link>
                </h3>
                
                <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                  <Calendar className="w-3 h-3" />
                  <span>{post.datePublication}</span>
                </div>
                
                <Link
                  to={`/post/${post.slug}`}
                  className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-700 text-sm font-medium mt-2"
                >
                  <span>Lire la suite</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SimilarPosts;