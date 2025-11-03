import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api'; // Assurez-vous que api est configuré avec axios ou fetch

const ShowPage = () => {
  const { slug } = useParams(); // On récupère le slug depuis l'URL
  const [page, setPage] = useState(null);
  const [pageFiles, setPageFiles] = useState([]);

  useEffect(() => {
    const fetchPage = async () => {
      try {
        const response = await api.get(`qui-sommes-nous/${slug}`);
        console.log(response)
        setPage(response.data.data.page); // Assurez-vous que la réponse correspond à votre API
        setPageFiles(response.data.data.pageFiles || []);
      } catch (error) {
        console.error('Erreur lors de la récupération de la page:', error);
      }
    };

    fetchPage();
  }, [slug]);

  if (!page) {
    return <div>Chargement...</div>;
  }

  // Fonction pour obtenir le logo attaché (à adapter selon votre logique)
  const getLogoAttach = (file) => {
    // Remplacez cette fonction par la logique réelle de récupération du logo
    return `pdf.png`; // Exemple générique
  };

  return (
    <div className="g-py-30 g-py-lg-80">
      <div className="container container-lg">
        <div className="row justify-content-center g-px-10 g-px-lg-0">
          <div className="post-container col-sm-10 col-md-8 col-lg-9 g-mb-50 g-mb-lg-0">
            <article className="blog-post g-mb-30">
              <div className="blog-post-header g-mb-20">
                <h4 className="title font-weight-semibold g-mb-15">{page.title}</h4>
                <hr />
              </div>

              <div className="blog-post-body g-mb-50">
                <div dangerouslySetInnerHTML={{ __html: page.body }} />
              </div>

              {pageFiles.length > 0 && (
                <div className="g-mb-20">
                  <p className="text-uppercase font-weight-semibold">
                    Document(s) téléchargeable(s):
                  </p>
                  {pageFiles.map((pageFile, index) => (
                    <p key={index} className="g-py-2">
                      <a
                        target="_blank"
                        rel="noopener noreferrer"
                        href={`${process.env.REACT_APP_API_URL}/documents/upload/main/${pageFile.file}`}
                      >
                        <img
                          src={require(`../../img/icon/${getLogoAttach(pageFile.file)}`)}
                          className="picto-thumb"
                          alt="logo"
                        />{' '}
                        {pageFile.file} ({(pageFile.size * 0.000001).toFixed(2)} Mo)
                      </a>
                    </p>
                  ))}
                </div>
              )}
            </article>
          </div>

          {/* Sidebar à importer si besoin */}
          {/* <RightSidebar /> */}
        </div>
      </div>
    </div>
  );
};

export default ShowPage;
