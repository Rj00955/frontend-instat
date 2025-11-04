import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import Sidebar from "../components/Menu/Sidebar";

const API_URL = "http://localhost:8000";

const ShowPage = () => {
  const { slug } = useParams();
  const [page, setPage] = useState(null);
  const [pageFiles, setPageFiles] = useState([]);

  useEffect(() => {
    const fetchPage = async () => {
      try {
        const response = await api.get(`qui-sommes-nous/${slug}`);
        setPage(response.data.data.data.page);
        setPageFiles(response.data.data.data.pageFiles || []);
      } catch (error) {
        console.error("Erreur lors de la récupération de la page:", error);
      }
    };

    fetchPage();
  }, [slug]);

  if (!page) {
    return (
      <div className="flex items-center justify-center h-screen text-gray-500 text-lg">
        Chargement...
      </div>
    );
  }

  const getLogoAttach = (file) => {
    return `pdf.png`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex flex-col">
      {/* Contenu principal */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 md:max-h-[2240px]">
        <div className="w-full overflow-y-auto bg-slate-500/10 md:col-span-2 lg:col-span-3 p-10">
          <article className="space-y-6">
            {/* Titre */}
            <header className="border-b pb-4 mb-4">
              <h1 className="text-3xl font-bold text-gray-800 mb-2">
                {page.title}
              </h1>
              <div className="w-16 h-1 bg-blue-500 rounded-full"></div>
            </header>

            {/* Corps de la page */}
            <div
              className="prose max-w-none text-gray-700 leading-relaxed prose-a:text-blue-600 prose-a:underline hover:prose-a:text-blue-700"
              dangerouslySetInnerHTML={{ __html: page.body }}
            />

            {/* Liste des fichiers */}
            {pageFiles.length > 0 && (
              <div className="mt-8">
                <h2 className="text-lg font-semibold text-gray-800 uppercase tracking-wide mb-3">
                  Documents téléchargeables
                </h2>
                <ul className="space-y-3">
                  {pageFiles.map((pageFile, index) => (
                    <li
                      key={index}
                      className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg hover:bg-gray-100 transition"
                    >
                      <img
                        src={(`${API_URL}/img/icon/${getLogoAttach(pageFile.file)}`)}
                        alt="logo"
                        className="w-8 h-8 object-contain"
                      />
                      <a
                        href={`${import.meta.env.REACT_APP_API_URL}/documents/upload/main/${pageFile.file}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-800 font-medium break-all"
                      >
                        {pageFile.file}{" "}
                        <span className="text-gray-500 text-sm ml-2">
                          ({(pageFile.size * 0.000001).toFixed(2)} Mo)
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </article>
        </div>
        <div className="p-0 m-0">
          <Sidebar />
        </div>
      </div>
      {/* Footer visuel */}
      <div className="h-12 bg-gradient-to-t from-gray-800 to-gray-900 mt-auto"></div>
    </div>
  );
};

export default ShowPage;
