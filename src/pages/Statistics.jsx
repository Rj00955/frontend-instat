import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import StatisticsSubmenus from '../components/Statistics/StatisticsSubmenus';
import PostsCategory from '../components/Statistics/PostsCategory';
import api from '../services/api';

const Statistics = () => {
  const { slug } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStatistics = async () => {
      try {
        setLoading(true);
        const response = await api.get(`/statistiques/${slug}`);
        const result = response.data.data.data;
        
        setData(result);
      } catch (err) {
        setError('Erreur de connexion');
      } finally {
        setLoading(false);
      }
    };

    fetchStatistics();
  }, [slug]);

  if (loading) {
    return (
      <div className="g-py-30">
        <div className="container container-lg">
          <div className="text-center">
            <div className="spinner-border" role="status">
              <span className="sr-only">Chargement...</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="g-py-30">
        <div className="container container-lg">
          <div className="alert alert-danger">
            {error}
          </div>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="g-py-30">
        <div className="container container-lg">
          <div className="alert alert-warning">
            Aucune donnée disponible
          </div>
        </div>
      </div>
    );
  }

  // Si c'est un menu avec sous-menus
  if (data.type === 'menu_with_submenus') {
    return <StatisticsSubmenus menu={data.menu} />;
  } else {
    return <PostsCategory data={data} />;
  }

  return null;
};

export default Statistics;