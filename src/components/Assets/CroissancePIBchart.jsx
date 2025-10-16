import React, { useEffect, useRef } from "react";
import * as am4core from "@amcharts/amcharts4/core";
import * as am4charts from "@amcharts/amcharts4/charts";
import am4themes_animated from "@amcharts/amcharts4/themes/animated";
import am4themes_dataviz from "@amcharts/amcharts4/themes/dataviz";
import api from "../../services/api";

const CroissancePIBChart = () => {
  const chartRef = useRef(null);

  useEffect(() => {
    am4core.useTheme(am4themes_animated);
    am4core.useTheme(am4themes_dataviz);

    const chart = am4core.create(chartRef.current, am4charts.XYChart);
    chart.paddingRight = 20;
    
    // Responsive
    chart.responsive.enabled = true;

    api
      .get("/pibs")
      .then((response) => {
        chart.data = response.data.data;
      })
      .catch((error) => {
        console.error("Erreur lors du chargement des données PIB :", error);
      });

    const categoryAxis = chart.xAxes.push(new am4charts.CategoryAxis());
    categoryAxis.dataFields.category = "year";
    categoryAxis.fontSize = 10;
    categoryAxis.title.text = "Année";
    categoryAxis.renderer.minGridDistance = 10;

    const valueAxis = chart.yAxes.push(new am4charts.ValueAxis());
    valueAxis.title.text = "Taux de croissance (%)";
    valueAxis.extraMin = 0.1;
    valueAxis.numberFormatter.numberFormat = "#.00";
    valueAxis.fontSize = 10;

    const series = chart.series.push(new am4charts.LineSeries());
    series.dataFields.valueY = "taux_croissance";
    series.dataFields.categoryX = "year";
    series.name = "Taux de croissance";
    series.stroke = am4core.color("#592E60");
    series.strokeWidth = 3;
    series.tooltipText = "{name}: [bold]{valueY}%[/]";

    const bullet = series.bullets.push(new am4charts.CircleBullet());
    bullet.circle.radius = 4;
    bullet.circle.strokeWidth = 2;
    bullet.circle.stroke = am4core.color("#fff");
    bullet.circle.fill = am4core.color("#592E60");

    chart.cursor = new am4charts.XYCursor();
    chart.legend = new am4charts.Legend();
    chart.legend.position = "bottom";
    chart.legend.fontSize = 11;

    return () => {
      chart.dispose();
    };
  }, []);

  return (
    <div className="w-full h-full min-h-[300px]">
      <div ref={chartRef} style={{ width: "100%", height: "100%", minHeight: "300px" }}></div>
    </div>
  );
};

export default CroissancePIBChart;