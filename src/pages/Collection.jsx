import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import PostsCategory from '../components/Statistics/PostsCategory';
import api from '../services/api';

const Collection = () => {
  const { menuslug, itemslug } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCollection = async () => {
      try {
        setLoading(true);
        const response = await api.get(`/statistiques/${menuslug}/item/${itemslug}`);
        console.log(response);
        
        setData(response.data.data);
      } catch (err) {
        setError('Erreur de connexion');
      } finally {
        setLoading(false);
      }
    };

    fetchCollection();
  }, [menuslug, itemslug]);

  if (loading) {
    return <div className="text-center">Chargement...</div>;
  }

  if (error) {
    return <div className="alert alert-danger">{error}</div>;
  }

  if (!data) {
    return <div className="alert alert-warning">Aucune donnée disponible</div>;
  }

  return <PostsCategory data={data} />;
};

export default Collection;