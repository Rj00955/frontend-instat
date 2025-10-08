import React from 'react';
import { motion } from 'framer-motion';
import Swal from 'sweetalert2';

const PostCard = ({ post, index }) => {
  const handleCardClick = () => {
    Swal.fire({
      title: post.title,
      html: `
        <div class="text-left">
          <p class="mb-4">${post.content}</p>
          <div class="flex flex-wrap gap-2 mb-4">
            <span class="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">${post.theme}</span>
            <span class="px-2 py-1 bg-green-100 text-green-800 text-xs rounded">${post.region}</span>
          </div>
          <p class="text-sm text-gray-600">Publié le ${post.date}</p>
        </div>
      `,
      showCancelButton: true,
      confirmButtonText: 'Fermer',
      cancelButtonText: 'Partager',
      showCloseButton: true,
      width: '600px'
    }).then((result) => {
      if (result.dismiss === Swal.DismissReason.cancel) {
        Swal.fire({
          title: 'Partager',
          text: `Lien de partage pour "${post.title}"`,
          icon: 'info',
          confirmButtonText: 'OK'
        });
      }
    });
  };

  return (
    <motion.div
      className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer hover:shadow-lg transition-shadow duration-300"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
      onClick={handleCardClick}
    >
      <div className="h-48 bg-gradient-to-r from-blue-500 to-purple-600 relative">
        <div className="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center">
          <h3 className="text-white text-xl font-bold text-center px-4">
            {post.title}
          </h3>
        </div>
      </div>
      
      <div className="p-6">
        <p className="text-gray-600 mb-4 line-clamp-3">
          {post.content}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-4">
          <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
            {post.theme}
          </span>
          <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
            {post.region}
          </span>
        </div>
        
        <div className="flex justify-between items-center text-sm text-gray-500">
          <span>{post.date}</span>
          <span className="flex items-center">
            <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 12a2 2 0 100-4 2 2 0 000 4z"/>
              <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd"/>
            </svg>
            Lire
          </span>
        </div>
      </div>
    </motion.div>
  );
};
export default PostCard;
