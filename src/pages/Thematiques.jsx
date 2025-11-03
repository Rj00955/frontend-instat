import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
// import { Card, CardContent } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";

const Thematiques = () => {
  const { slug } = useParams();
  const [data, setData] = useState(null);
  const [posts, setPosts] = useState([]);
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchThematique = async () => {
      try {
        const response = await api.get(`thematique/${slug}`);
        setData(response.data);
        setPosts(response.data.data.posts || []);
        setCategory(response.data.data.category || "");
      } catch (error) {
        console.error("Erreur lors du chargement de la thématique :", error);
      } finally {
        setLoading(false);
      }
    };
    fetchThematique();
  }, [slug]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[50vh]">
        <p>Chargement...</p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="text-center py-10 text-gray-600">
        <p>Aucune donnée trouvée pour cette thématique.</p>
      </div>
    );
  }

  return (
    <div className="py-8">
      <div className="container mx-auto px-4 lg:px-0">
        <div className="flex flex-col lg:flex-row justify-center gap-8">
          {/* Colonne principale */}
          <div className="w-full lg:w-3/4">
            <h4 className="text-xl font-semibold mb-4 flex items-center gap-2">
              {category === "level" && (
                <>
                  <img
                    src={`/img/picto_instat/${posts[0]?.pictoLevel}`}
                    alt=""
                    className="w-6 h-6 inline-block"
                  />
                  Publication {posts[0]?.levelName}
                </>
              )}
              {category === "collection" && (
                <>
                  {data.menu?.megamenu?.name} - {data.currentCategory?.name}
                </>
              )}
              {!["level", "collection"].includes(category) && (
                <>
                  {data.currentCategory?.picto && (
                    <img
                      src={`/img/picto_${category}/${data.currentCategory.picto}`}
                      alt=""
                      className="w-6 h-6 inline-block"
                    />
                  )}
                  {data.currentCategory?.name}
                </>
              )}
            </h4>
            <hr className="border-gray-200 mb-6" />

            {/* Liste des publications */}
            <div className="space-y-4">
              {posts.map((post) => (
                <Card key={post.id}>
                  <CardContent className="p-4">
                    <h5 className="font-semibold text-lg">{post.title}</h5>
                    <p className="text-gray-600 mt-2">{post.excerpt}</p>
                    <Button
                      className="mt-3"
                      onClick={() => (window.location.href = `/post/${post.slug}`)}
                    >
                      Lire la suite
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Pagination (simple placeholder ici, à adapter si backend renvoie des liens) */}
            <div className="flex justify-center mt-6">
              <Button variant="outline">Page suivante</Button>
            </div>
          </div>

          {/* Sidebar droite */}
          <div className="w-full lg:w-1/4">
            {/* Composant de sidebar (tu peux le créer séparément) */}
            <div className="bg-gray-50 p-4 rounded-2xl shadow-sm">
              <h5 className="font-semibold mb-3">Sidebar</h5>
              <p className="text-gray-600 text-sm">
                Contenu complémentaire, liens ou widgets ici.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Thematiques;
