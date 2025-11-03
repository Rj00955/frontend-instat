import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Clock, ArrowRight, Loader } from "lucide-react";
import Sidebar from "../Menu/Sidebar";
import api from "../../services/api";

const APIURL = "http://localhost:8000";

const CategoryPublication = () => {
  const { menuslug, itemslug } = useParams();

  const [posts, setPosts] = useState([]);
  const [currentCategory, setCurrentCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (menuslug) fetchPosts();
  }, [menuslug, itemslug]);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      setError(null);

      const endpoint = itemslug
        ? `/statistiques/${menuslug}/item/${itemslug}`
        : `/statistiques/${menuslug}`;

      const response = await api.get(endpoint);
      const data = response.data.data || {};

      setPosts(data.posts?.data || []);
      setCurrentCategory(data.currentCategory || null);
    } catch (err) {
      console.error("Erreur lors du chargement des publications:", err);
      setError("Impossible de charger les publications. Veuillez réessayer.");
    } finally {
      setLoading(false);
    }
  };

  if (loading)
    return (
      <div className="flex justify-center items-center py-20">
        <Loader className="w-12 h-12 animate-spin text-blue-600" />
      </div>
    );

  if (error)
    return (
      <div className="flex justify-center items-center py-20">
        <p className="text-red-600">{error}</p>
      </div>
    );

  if (!posts.length)
    return (
      <div className="flex justify-center items-center py-20">
        <p>Aucune publication disponible pour cette catégorie.</p>
      </div>
    );

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 min-h-screen">
      {/* Colonne principale */}
      <div className="md:col-span-2 lg:col-span-3 bg-gray-50 p-6">
        <h2 className="text-2xl font-semibold text-blue-600 mb-6 capitalize">
          Publications : {currentCategory?.name || menuslug.replace(/-/g, " ")}
        </h2>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
          }}
          initial="hidden"
          animate="visible"
        >
          <AnimatePresence>
            {posts.map((post) => (
              <motion.article
                key={post.id}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
                }}
                layout
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl border border-gray-200"
              >
                {post.image && (
                  <div className="relative overflow-hidden bg-gray-200">
                    <motion.img
                      src={`${APIURL}/images/main/full_size/${post.image}`}
                      alt={post.title}
                      className="w-full h-56 object-cover"
                    />
                  </div>
                )}

                <div className="p-6">
                  <h3 className="font-semibold text-gray-900 leading-tight mb-3 line-clamp-2">
                    <a
                      href={`/post/${post.slug}`}
                      className="text-blue-600 hover:text-blue-700"
                    >
                      {post.title || "Titre non disponible"}
                    </a>
                  </h3>

                  <div className="flex items-center gap-4 py-3 border-y border-gray-100 mb-4 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      <span>{post.DiffDateUpd || "Récemment"}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>
                        {post.dayUpd || "1"} {post.monthUpd || "Jan"}{" "}
                        {post.yearUpd || "2024"}
                      </span>
                    </div>
                  </div>

                  <div
                    className="text-gray-700 leading-relaxed mb-4 line-clamp-3 prose prose-sm max-w-none"
                    dangerouslySetInnerHTML={{
                      __html:
                        post.body ||
                        "<p>Aucun extrait disponible pour cet article.</p>",
                    }}
                  />

                  <a
                    href={`/post/${post.slug}`}
                    className="inline-flex items-center gap-2 text-blue-600 hover:text-white bg-blue-500/20 hover:bg-blue-500 rounded-full border border-blue-300 px-3 py-1 font-medium text-sm transition-colors duration-300"
                  >
                    Lire l'article <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Sidebar */}
      <div className="p-0 border-l border-gray-200 bg-white">
        <Sidebar />
      </div>
    </div>
  );
};

export default CategoryPublication;
