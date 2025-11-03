// src/pages/NipcPage.jsx
import React, { useEffect, useState } from "react";
import api from "../services/api"; // Vérifie que ton export par défaut existe bien
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";

// amCharts v4
import * as am4core from "@amcharts/amcharts4/core";
import * as am4charts from "@amcharts/amcharts4/charts";
import am4themes_animated from "@amcharts/amcharts4/themes/animated";
am4core.useTheme(am4themes_animated);

export default function NipcPage() {
  const [lastPost, setLastPost] = useState(null);
  const [databases, setDatabases] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNipcData = async () => {
      try {
        const response = await api.get("/statistiques/bases-de-donnees/nipc");
        const data = response.data;

        // Exemple : { lastPostNipc: {...}, statDbHdrs: [...] }
        setLastPost(data.lastPostNipc);
        setDatabases(data.statDbHdrs || []);

        // Créer le graphique une fois les données récupérées
        createInflationChart();
      } catch (error) {
        console.error("Erreur lors du chargement des données NIPC :", error);
      } finally {
        setLoading(false);
      }
    };

    fetchNipcData();

    // Nettoyage du graphique lors du démontage du composant
    return () => {
      if (am4core.registry.baseSprites.length > 0) {
        am4core.disposeAllCharts();
      }
    };
  }, []);

  // === Création du graphique (Histogramme) ===
  const createInflationChart = () => {
    const chart = am4core.create("inflationChartdiv", am4charts.XYChart);

    chart.data = [
      { month: "Janv", taux: 6.2 },
      { month: "Févr", taux: 6.5 },
      { month: "Mars", taux: 7.1 },
      { month: "Avril", taux: 7.8 },
      { month: "Mai", taux: 8.3 },
      { month: "Juin", taux: 8.7 },
    ]; // 🔁 Exemple statique à remplacer par les vraies données API

    const categoryAxis = chart.xAxes.push(new am4charts.CategoryAxis());
    categoryAxis.dataFields.category = "month";
    categoryAxis.title.text = "Mois";
    categoryAxis.renderer.grid.template.location = 0;
    categoryAxis.renderer.minGridDistance = 30;

    const valueAxis = chart.yAxes.push(new am4charts.ValueAxis());
    valueAxis.title.text = "Taux d’inflation (%)";

    // 👉 Série en colonnes (histogramme)
    const series = chart.series.push(new am4charts.ColumnSeries());
    series.dataFields.valueY = "taux";
    series.dataFields.categoryX = "month";
    series.name = "Inflation";
    series.columns.template.tooltipText = "{categoryX}: [bold]{valueY}%[/]";
    series.columns.template.fillOpacity = 0.8;

    const columnTemplate = series.columns.template;
    columnTemplate.strokeWidth = 1;
    columnTemplate.strokeOpacity = 0.8;
    columnTemplate.stroke = am4core.color("#3b82f6"); // bleu Tailwind
    columnTemplate.fill = am4core.color("#60a5fa");   // bleu plus clair

    // Animation fluide
    chart.hiddenState.properties.opacity = 0;
    chart.cursor = new am4charts.XYCursor();
    chart.legend = new am4charts.Legend();
  };

  // === Rendu principal ===
  return (
    <motion.div
      className="container mx-auto px-4 py-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <h2 className="text-2xl font-semibold mb-6 text-gray-700">
        Indice des prix à la Consommation (IPC)
      </h2>
      <hr className="border-gray-200 mb-6" />

      {loading ? (
        <div className="flex justify-center items-center py-10 text-gray-500">
          <Loader2 className="animate-spin mr-2" /> Chargement...
        </div>
      ) : (
        <>
          {/* Dernière publication */}
          {lastPost && (
            <section className="mb-10">
              <h3 className="text-lg font-semibold mb-3">
                Dernière publication
              </h3>
              <div className="flex flex-col md:flex-row items-start gap-4">
                <a href={`/post/${lastPost.slug}`} className="flex-shrink-0 w-48">
                  <img
                    src={lastPost.image_url}
                    alt={lastPost.title}
                    className="rounded-lg shadow-sm"
                  />
                </a>
                <div>
                  <a
                    href={`/post/${lastPost.slug}`}
                    className="text-lg font-medium text-blue-600 hover:underline"
                  >
                    {lastPost.title}
                  </a>
                  <p className="text-sm text-gray-500 mt-2">
                    <i className="fa fa-calendar-o"></i> &nbsp;
                    {lastPost.datePublication}
                  </p>
                </div>
              </div>
            </section>
          )}

          {/* Histogramme du taux d'inflation */}
          <section className="mb-10">
            <h3 className="text-lg font-semibold mb-3">Taux d'inflation</h3>
            <div
              id="inflationChartdiv"
              style={{ width: "100%", height: "350px" }}
            ></div>
          </section>

          {/* Toutes les données NIPC */}
          <section>
            <h3 className="text-lg font-semibold mb-4">
              Toutes les données NIPC à Madagascar
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {databases.map((db) => (
                <a
                  key={db.code}
                  href={`/bases-de-donnees/nipc/${db.code}`}
                  className="p-4 rounded-xl border border-gray-200 hover:shadow-md transition hover:text-blue-600"
                >
                  <p className="text-lg">{db.name}</p>
                </a>
              ))}
            </div>
          </section>
        </>
      )}
    </motion.div>
  );
}
