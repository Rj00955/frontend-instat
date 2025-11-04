import React from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

const StatisticsSubmenus = ({ menu }) => {
  return (
    <section className="w-full min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4 sm:px-8 lg:px-16">
      <div className="max-w-6xl mx-auto">
        {/* Titre principal */}
        <div className="text-center mb-10">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-2">
            {menu?.name || "Statistiques"}
          </h1>
          <p className="text-gray-500 text-sm sm:text-base">
            Sélectionnez un sous-menu pour afficher les détails.
          </p>
          <div className="w-20 h-1 bg-blue-500 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Liste des sous-menus */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {menu?.menu_items?.length > 0 ? (
            menu.menu_items.map((item) => (
              <Link
                key={item.id}
                to={`/statistiques/${menu.slug}/item/${item.slug}`}
                className="group flex items-center justify-between p-6 bg-white shadow-md rounded-2xl border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div>
                  <h5 className="text-lg font-semibold text-gray-800 group-hover:text-blue-600 transition-colors">
                    {item.label}
                  </h5>
                  <p className="text-sm text-gray-500 mt-1">
                    Cliquez pour voir les données détaillées
                  </p>
                </div>
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-100 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all">
                  <ChevronRight size={22} />
                </div>
              </Link>
            ))
          ) : (
            <div className="col-span-full text-center py-10 text-gray-500">
              Aucun sous-menu disponible.
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default StatisticsSubmenus;
