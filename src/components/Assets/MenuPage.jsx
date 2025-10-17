import React, { useEffect, useState } from "react";
import { useParams, Link, data } from "react-router-dom";
import api from "../../services/api"; // ton instance Axios ou fetch wrapper
import Sidebar from "../Menu/Sidebar";

const MenuPage = () => {
  const { slug } = useParams(); // récupère {slug} depuis l’URL
  const [menu, setMenu] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        setLoading(true);
        const response = await api.get(`/statistiques/${slug}`);
        console.log (response.data.data )
        setMenu(response.data.data);
      } catch (err) {
        console.error("Erreur lors du chargement du menu :", err);
        setError("Impossible de charger les données.");
      } finally {
        setLoading(false);
      }
    };

    fetchMenu();
  }, [slug]);

  if (loading) return <div className="text-center py-10">Chargement...</div>;
  if (error) return <div className="text-center text-red-500 py-10">{error}</div>;
  if (!menu) return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 md:max-h-[2240px]">
        <div className="w-full overflow-y-auto bg-slate-500/10 md:col-span-2 lg:col-span-3">
         <div className="py-8 lg:py-20">
      <div className="container mx-auto px-4 lg:px-0">
        <div className="flex flex-col lg:flex-row justify-center gap-8">
          {/* Partie principale */}
          <div className="w-full lg:w-3/4 bg-white rounded-2xl shadow p-6">
            <h4 className="text-2xl font-semibold mb-4">{menu.name}</h4>
            <hr className="mb-4 border-gray-300" />
            <div className="w-full">
              <nav className="flex flex-col divide-y divide-gray-200">
                {menu.menu_items && menu.menu_items.length > 0 ? (
                  menu.menu_items.map((item) => (
                    <Link
                      key={item.slug}
                      to={`/statistics/collections/${menu.slug}/${item.slug}`}
                      className="group px-4 py-3 flex items-center justify-between hover:bg-gray-100 transition"
                    >
                      <h5 className="text-lg font-medium flex items-center gap-2">
                        <i className="fa fa-chevron-right text-gray-500 group-hover:text-blue-600"></i>
                        {item.label}
                      </h5>
                    </Link>
                  ))
                ) : (
                  <p className="text-gray-500 italic px-4 py-2">
                    Aucun élément de menu disponible.
                  </p>
                )}
              </nav>
            </div>
          </div>

          {/* Barre latérale */}
          <aside className="w-full lg:w-1/4">
            {/* Tu pourras importer ton composant de sidebar ici */}
            {/* <RightSidebar /> */}
          </aside>
        </div>
      </div>
    </div>

        </div>
        <div className="p-0 m-0">
          <Sidebar />
        </div>
      </div>
      );
};

export default MenuPage;
