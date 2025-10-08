
import React, { useState } from 'react';
import Button from './components/Button';
import ProductCard from './components/ProductCard';
import Modal from './components/Modal';
import DataTable from './components/DataTable';

const App = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const products = [
    {
      id: 1,
      name: 'MacBook Pro 16"',
      description: 'Ordinateur portable professionnel avec écran Retina',
      price: 2499,
      originalPrice: 2799,
      discount: 10,
      rating: 4,
      image: '/macbook-pro.jpg',
      isNew: true
    }
    // ... autres produits
  ];

  const tableData = [
    { id: 1, name: 'John Doe', email: 'john@example.com', status: 'Actif' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', status: 'Inactif' }
  ];

  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'name', label: 'Nom' },
    { key: 'email', label: 'Email' },
    { 
      key: 'status', 
      label: 'Statut',
      render: (value) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          value === 'Actif' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
        }`}>
          {value}
        </span>
      )
    }
  ];

  const handleAddToCart = (product) => {
    setLoading(true);
    // Simulation d'appel API
    setTimeout(() => {
      alert(`${product.name} ajouté au panier!`);
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Boutique en ligne</h1>
        
        {/* Boutons d'action */}
        <div className="flex space-x-4 mb-8">
          <Button 
            variant="primary" 
            onClick={() => setIsModalOpen(true)}
          >
            Ouvrir Modal
          </Button>
          
          <Button 
            variant="success" 
            loading={loading}
            onClick={() => setLoading(true)}
          >
            Action Chargement
          </Button>
        </div>

        {/* Grille de produits */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
          {products.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>

        {/* Tableau de données */}
        <DataTable
          data={tableData}
          columns={columns}
          pageSize={5}
          searchable={true}
          sortable={true}
        />

        {/* Modal */}
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="Modal Professionnel"
          size="medium"
        >
          <p className="text-gray-600 mb-4">
            Ceci est un exemple de modal professionnel avec Tailwind CSS.
          </p>
          <div className="flex justify-end space-x-3">
            <Button
              variant="outline"
              onClick={() => setIsModalOpen(false)}
            >
              Annuler
            </Button>
            <Button
              variant="primary"
              onClick={() => setIsModalOpen(false)}
            >
              Confirmer
            </Button>
          </div>
        </Modal>
      </div>
    </div>
  );
};

export default App;

// import React, { useState, useMemo } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import Swal from 'sweetalert2';
// import PostCard from './components/PostCard';
// import FilterBar from './components/FilterBar';
// import { postsData } from './data/postsData';

// function App() {
//   const [filters, setFilters] = useState({
//     theme: '',
//     region: '',
//     search: ''
//   });

//   const filteredPosts = useMemo(() => {
//     return postsData.filter(post => {
//       const matchesTheme = !filters.theme || post.theme === filters.theme;
//       const matchesRegion = !filters.region || post.region === filters.region;
//       const matchesSearch = !filters.search || 
//         post.title.toLowerCase().includes(filters.search.toLowerCase()) ||
//         post.content.toLowerCase().includes(filters.search.toLowerCase());

//       return matchesTheme && matchesRegion && matchesSearch;
//     });
//   }, [filters]);

//   const handleFilterChange = (newFilters) => {
//     setFilters(newFilters);
//   };

//   const handleResetFilters = () => {
//     setFilters({
//       theme: '',
//       region: '',
//       search: ''
//     });
    
//     Swal.fire({
//       title: 'Filtres réinitialisés!',
//       icon: 'success',
//       timer: 1500,
//       showConfirmButton: false
//     });
//   };

//   const themes = [...new Set(postsData.map(post => post.theme))];
//   const regions = [...new Set(postsData.map(post => post.region))];

//   return (
//     <div className="min-h-screen bg-gray-50 py-8">
//       <div className="container mx-auto px-4">
//         <motion.h1 
//           className="text-4xl font-bold text-center text-gray-800 mb-2"
//           initial={{ opacity: 0, y: -20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//         >
//           Blog Posts
//         </motion.h1>
        
//         <motion.p 
//           className="text-center text-gray-600 mb-8"
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ delay: 0.2, duration: 0.6 }}
//         >
//           Découvrez nos articles triés par thématique et région
//         </motion.p>

//         <FilterBar
//           filters={filters}
//           themes={themes}
//           regions={regions}
//           onFilterChange={handleFilterChange}
//           onReset={handleResetFilters}
//         />

//         <div className="mt-8">
//           <motion.div 
//             className="flex justify-between items-center mb-6"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 0.4 }}
//           >
//             <h2 className="text-2xl font-semibold text-gray-700">
//               {filteredPosts.length} post{filteredPosts.length !== 1 ? 's' : ''} trouvé{filteredPosts.length !== 1 ? 's' : ''}
//             </h2>
//           </motion.div>

//           <AnimatePresence mode="wait">
//             {filteredPosts.length === 0 ? (
//               <motion.div
//                 key="no-posts"
//                 className="text-center py-12"
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 exit={{ opacity: 0 }}
//               >
//                 <p className="text-gray-500 text-lg">Aucun post ne correspond à vos critères de recherche.</p>
//               </motion.div>
//             ) : (
//               <motion.div
//                 key="posts-grid"
//                 className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 exit={{ opacity: 0 }}
//                 transition={{ duration: 0.5 }}
//               >
//                 {filteredPosts.map((post, index) => (
//                   <PostCard
//                     key={post.id}
//                     post={post}
//                     index={index}
//                   />
//                 ))}
//               </motion.div>
//             )}
//           </AnimatePresence>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default App;

// // import React from 'react';
// // import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// // import { AuthProvider } from './context/AuthContext';
// // import Header from './components/Layout/Header';
// // import PrivateRoute from './components/Layout/PrivateRoute';

// // // Pages
// // import ArticleList from './pages/Articles/ArticleList';
// // import ArticleDetail from './pages/Articles/ArticleDetail';
// // import CreateArticle from './pages/Articles/CreateArticle';
// // import EditArticle from './pages/Articles/EditArticle';
// // import Login from './pages/Auth/Login';
// // import Register from './pages/Auth/Register';
// // import Home from './pages/Home';
// // function App() {
// //   return (
// //     <AuthProvider>
// //       <Router>
// //         <div className="min-h-screen bg-gray-50">
// //           <Header />
// //           <main>
// //             <Routes>
// //               <Route path="/" element={<Home />} />
// //               <Route path="/articles" element={<ArticleList />} />
// //               <Route path="/articles/:id" element={<ArticleDetail />} />
// //               <Route path="/login" element={<Login />} />
// //               <Route path="/register" element={<Register />} />
              
// //               {/* Protected Routes */}
// //               <Route path="/articles/create" element={
// //                 <PrivateRoute>
// //                   <CreateArticle />
// //                 </PrivateRoute>
// //               } />
// //               <Route path="/articles/:id/edit" element={
// //                 <PrivateRoute>
// //                   <EditArticle />
// //                 </PrivateRoute>
// //               } />
// //             </Routes>
// //           </main>
// //         </div>
// //       </Router>
// //     </AuthProvider>
// //   );
// // }

// // export default App;