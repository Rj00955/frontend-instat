import React from 'react';
import CategoryPublications from './CategoryPublications';
import Sidebar from '../Menu/Sidebar';

const API_URL = "http://localhost:8000";

const PostsCategory = ({ data }) => {
  const { menu, currentCategory, posts, category } = data;

  const getTitle = () => {
    if (category === "level") {
      return (
        <h4 className="g-mb-15 title font-weight-semibold">
          <img 
            src={`${API_URL}/img/picto_instat/${posts[0]?.pictoLevel}`} 
            className="picto_instat" 
            alt="Picto"
          />
          Publication {posts[0]?.levelName}
        </h4>
      );
    } else if (category === "collection") {
      return (
        <h4 className="g-mb-15 title font-weight-semibold">
          {menu.megamenu?.name} - {currentCategory.name}
        </h4>
      );
    } else {
      return (
        <h4 className="g-mb-15 title font-weight-semibold">
          {currentCategory.picto && (
            <img 
              src={`${API_URL}/img/picto_${category}/${currentCategory.picto}`} 
              className="picto_instat" 
              alt="Picto"
            />
          )}
          {currentCategory.name}
        </h4>
      );
    }
  };

  return (
    <div className="w-full min-h-screen">
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 md:max-h-[2240px]">
        <div className="w-full overflow-y-auto bg-slate-500/10 md:col-span-2 lg:col-span-3">
          <div className="text-blue-500 rounded-full text-lg p-5">
            {getTitle()}
          </div>
          <div className="p-2 md:p-4 lg:p-6">
            <CategoryPublications posts={posts.data} />
          </div>
        </div>
        <div className="p-0 m-0">
          <Sidebar />
        </div>
      </div>
      <div className="h-10 bg-gradient-to-b from-white to-gray-800"></div>
    </div>
  );
};

export default PostsCategory;