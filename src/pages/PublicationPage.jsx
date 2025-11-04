import React, { useEffect, useState } from 'react';
import api from '../services/api';
import Sidebar from '../components/Menu/Sidebar';
import CategoryPublication from '../includes/CategoryPublication';

const API_URL = "http://localhost:8000";

function PublicationPage() {
  const [posts, setPosts] = useState([]);
  const [category, setCategory] = useState('');
  const [menu, setMenu] = useState(null);
  const [currentCategory, setCurrentCategory] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await api.get(
          '/statistiques/enquetes-et-recensements/item/recensement-general-de-la-population-et-de-lhabitation-rgph'
        );
        console.log(response .data.data)
        const data = response.data;
        setPosts(data.posts || []);
        setCategory(data.category || '');
        setMenu(data.menu || null);
        setCurrentCategory(data.currentCategory || null);
      } catch (error) {
        console.error('Erreur de chargement :', error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (loading) return <div>Chargement...</div>;

  return (
    <div className="g-py-30">
      <div className="container container-lg">
        <div className="row justify-content-center g-px-10 g-px-lg-0">
          <div className="col-sm-10 col-md-8 col-lg-9 g-mb-50 g-mb-lg-0">
            {/* Titre selon la catégorie */}
            {category === 'level' && posts[0] ? (
              <h4 className="g-mb-15 title font-weight-semibold">
                <img
                  src={`/img/picto_instat/${posts[0].pictoLevel}`}
                  alt=""
                  className="picto_instat"
                />{' '}
                Publication {posts[0].levelName}
              </h4>
            ) : category === 'collection' && menu && currentCategory ? (
              <h4 className="g-mb-15 title font-weight-semibold">
                {menu.megamenu?.name} - {currentCategory.name}
              </h4>
            ) : currentCategory ? (
              <h4 className="g-mb-15 title font-weight-semibold">
                {currentCategory.picto && (
                  <img
                    src={`${API_URL}/img/picto_${category}/${currentCategory.picto}`}
                    alt=""
                    className="picto_instat"
                  />
                )}{' '}
                {currentCategory.name}
              </h4>
            ) : null}

            <hr className="g-border-gray-lighten-2 g-mb-25" />

            {/* Liste des publications */}
            <CategoryPublication posts={posts} />

            {/* Pagination (à ajouter si besoin) */}
          </div>

          {/* Sidebar */}
          <Sidebar />
        </div>
      </div>
    </div>
  );
}

export default PublicationPage;
