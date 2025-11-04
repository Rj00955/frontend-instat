import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../../services/api";

const MenuPage = () => {
  const [menuData, setMenuData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { slug } = useParams();

  useEffect(() => {
    fetchMenu();
  }, []);

  const fetchMenu = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.get(`/statistiques/${slug}`); // back endpoint
      console.log(response);
      
      setMenuData(response.data.data);
    } catch (err) {
      console.error("Erreur lors du chargement du menu :", err);
      setError("Impossible de charger le menu. Veuillez réessayer.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p>Chargement du menu...</p>;
  if (error) return <p>{error}</p>;
  if (!menuData) return <p>Aucun menu disponible</p>;

  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {menuData.map((menu) => (
        <div key={menu.id} className="bg-white p-4 rounded shadow">
          <h3 className="font-bold text-lg">{menu.name}</h3>
          <p className="text-sm text-gray-500">{menu.description}</p>
          {menu.items?.length > 0 ? (
            menu.items.map((item) => (
              <Link
                key={item.id}
                to={`/statistics/${menu.slug}/item/${item.slug}`}
                className="text-blue-600 hover:underline block mt-2"
              >
                {item.name}
              </Link>
            ))
          ) : (
            <Link
              to={`/statistics/${menu.slug}`}
              className="text-blue-600 hover:underline mt-2 block"
            >
              Voir les publications
            </Link>
          )}
        </div>
      ))}
    </div>
  );
};

export default MenuPage;
