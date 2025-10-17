
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Header from './components/Layout/Header';
import PrivateRoute from './components/Layout/PrivateRoute';
import MenuTopBar from './components/Menu/MenuTopBar';
import MenuNavBar from './components/Menu/MenuNavBar';

// Pages
import ArticleList from './pages/Articles/ArticleList';
import ArticleDetail from './pages/Articles/ArticleDetail';
import CreateArticle from './pages/Articles/CreateArticle';
import EditArticle from './pages/Articles/EditArticle';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import Home from './pages/Home';
import Footer from './components/Layout/Footer';
import NationalPostsGrid from './components/Posts/NationalPostsGrid';
import MenuPage from './components/Assets/MenuPage';


function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <MenuTopBar />
          <MenuNavBar />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              
              <Route path="/menus" element={<Register />} />

              
              <Route path="/statistics/:slug" element={<MenuPage />} />
              {/* Protected Routes
              <Route path="/articles/create" element={
                <PrivateRoute>
                  <CreateArticle />
                </PrivateRoute>
              } />
              <Route path="/articles/:id/edit" element={
                <PrivateRoute>
                  <EditArticle />
                </PrivateRoute>
              } /> */}
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;