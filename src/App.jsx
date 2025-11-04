import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import MenuTopBar from './components/Menu/MenuTopBar';
import MenuNavBar from './components/Menu/MenuNavBar';
import Home from './pages/Home';
import Footer from './components/Layout/Footer';
import LayoutCategory from './pages/LayoutCategory';
import RegionCategory from './pages/RegionCategory';
import MadagascarEnChiffresMap from './pages/MadagascarEnChiffresMap';
import ShowPage from './pages/ShowPage';
import Thematiques from './pages/Thematiques';
import NipcTable from './pages/NipcTable';
import Statistics from './pages/Statistics';
import Collection from './pages/Collection';
import PostDetail from './pages/PostDetail';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <MenuTopBar />
          <MenuNavBar />
          <main>
            <Routes>
              <Route path="/*" element={<Home />} />
              <Route path="/thematique/:slug" element={<LayoutCategory />} />
              <Route path="/region/:slug" element={<RegionCategory />} />
              <Route path="/qui-sommes-nous/:slug" element={<ShowPage/>} /> 
              <Route path="/services-ressources/:slug" element={<ShowPage/>} />
              <Route path="/madagascar-chiffres" element={<MadagascarEnChiffresMap/>} />
              <Route path="/thematique/:slug" element={<Thematiques/>} />
              <Route path="/post/:slug" element={<PostDetail/>} />
              <Route path="/statistiques/bases-de-donnees/nipc" element={<NipcTable/>} />
              {/* Nouvelles routes pour les statistiques */}
              <Route path="/statistiques/:slug" element={<Statistics />} />
              <Route path="/statistiques/:menuslug/item/:itemslug" element={<Collection />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;