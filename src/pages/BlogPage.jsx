import React,{ useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api"; 
import Sidebar from "../components/Menu/Sidebar";


const BlogPage = () => {
  const { slug } = useParams(); // récupère le slug depuis l’URL
  const [page, setPage] = useState(null);
  const [pageFiles, setPageFiles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPageData = async () => {
      try {
        const response = await api.get(`/services-ressources/${slug}`);
        console.log(response)
        setPage(response.data.data.page);
        setPageFiles(response.data.data.pageFiles || []);
      } catch (error) {
        console.error("Erreur lors du chargement de la page :", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPageData();
  }, [slug]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-60">
        <p className="text-gray-500">Chargement...</p>
      </div>
    );
  }

  if (!page) {
    return (
      <div className="flex justify-center items-center h-60">
        <p className="text-red-600">Page introuvable.</p>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen">
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 md:max-h-[2240px]">
        <div className="w-full overflow-y-auto bg-slate-500/10 md:col-span-2 lg:col-span-3">
          <div className="py-8 lg:py-20">
            <div className="container mx-auto px-4 lg:px-0">
              <div className="flex flex-col lg:flex-row justify-center gap-8">
                {/* Partie principale gauche */}
                <div className="w-full lg:w-2/3 bg-white shadow-sm rounded-2xl p-6">
                  <article className="mb-8">
                    {/* Titre */}
                    <div className="mb-6 border-b pb-4">
                      <h4 className="text-2xl font-semibold mb-3">{page.title}</h4>
                    </div>

                    {/* Contenu HTML */}
                    <div
                      className="prose max-w-none mb-10"
                      dangerouslySetInnerHTML={{ __html: page.body }}
                    />

                    {/* Documents téléchargeables */}
                    {pageFiles && pageFiles.length > 0 && (
                      <div className="mb-8">
                        <p className="uppercase font-semibold mb-3">
                          Document(s) téléchargeable(s) :
                        </p>
                        {pageFiles.map((file, index) => (
                          <p key={index} className="py-2">
                            <a
                              href={`/documents/upload/main/${file.file}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-2 text-blue-600 hover:underline"
                            >
                              <img
                                src={`/img/icon/${page.getLogoAttach?.(file.file)}`}
                                alt="icone"
                                className="w-6 h-6"
                              />
                              {file.file} ({(file.size * 0.000001).toFixed(2)} Mo)
                            </a>
                          </p>
                        ))}
                      </div>
                    )}
                  </article>
                </div>

                {/* Sidebar (facultatif) */}
                {/* <RightSidebar /> */}
              </div>
            </div>
          </div>
        </div>
        <div className="p-0 m-0">
          <Sidebar />
        </div>
      </div>
      <div className="h-10 bg-gradient-to-b from-white to-gray-800"></div>
    </div> 
  );
};

export default BlogPage;
