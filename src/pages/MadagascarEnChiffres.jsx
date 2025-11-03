import React, { useEffect, useState } from "react";
import api from "../services/api"; // import de ton instance Axios
import { Link } from "react-router-dom";
// import RightSidebar from "../includes/front/RightSidebar"; // si tu veux inclure la sidebar

const MadagascarEnChiffres = () => {
  const [pages, setPages] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔹 Récupération des données à l’appel API
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await api.get("/madagascar-en-chiffres");
        // ⚠️ Adapte selon la structure exacte de ton backend
        console.log(response);
        
        setPages(response.data.data.pages || []);

      } catch (error) {
        console.error("Erreur lors du chargement des données :", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // 🔹 États de chargement ou d’erreur
  if (loading) {
    return (
      <div className="flex justify-center items-center h-60">
        <p className="text-gray-500">Chargement des données...</p>
      </div>
    );
  }

  return (
    <div className="py-8 lg:py-20">
      <div className="container mx-auto px-4 lg:px-0">
        <div className="flex flex-col lg:flex-row justify-center gap-8">
          {/* Partie principale gauche */}
          <div className="w-full lg:w-2/3 bg-white shadow-sm rounded-2xl p-6">
            <h4 className="text-2xl font-semibold mb-3">
              Madagascar en chiffres
            </h4>
            <hr className="mb-6" />

            {/* Liste des pages */}
            <div className="space-y-3">
              {pages.length > 0 ? (
                pages.map((page) => (
                  <Link
                    key={page.slug}
                    to={`/madagascar-en-chiffres/${page.slug}`}
                    className="block p-4 rounded-lg border hover:bg-gray-50 transition"
                  >
                    <h5 className="text-lg font-medium flex items-center gap-2 text-gray-700">
                      <i className="fa fa-chevron-right text-blue-500"></i>
                      {page.title}
                    </h5>
                  </Link>
                ))
              ) : (
                <p className="text-gray-500">
                  Aucune donnée disponible pour le moment.
                </p>
              )}
            </div>
          </div>

          {/* Sidebar (facultatif) */}
          {/* <RightSidebar /> */}
        </div>
      </div>
    </div>
  );
};

export default MadagascarEnChiffres;
