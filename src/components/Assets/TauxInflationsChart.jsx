import React, { useEffect, useRef } from "react";
import * as am4core from "@amcharts/amcharts4/core";
import * as am4charts from "@amcharts/amcharts4/charts";
import am4themes_animated from "@amcharts/amcharts4/themes/animated";
import am4themes_dataviz from "@amcharts/amcharts4/themes/dataviz";
import api from "../../services/api";

const TauxInflationChart = () => {
  const chartRef = useRef(null);

  useEffect(() => {
    am4core.useTheme(am4themes_animated);
    am4core.useTheme(am4themes_dataviz);

    const chart = am4core.create(chartRef.current, am4charts.XYChart);
    chart.paddingRight = 20;
    chart.responsive.enabled = true; // ✅ Activation du responsive

    api
      .get("/inflations")
      .then((response) => {
        chart.data = response.data.data;
        console.log(chart.data);
        
      })
      .catch((error) => {
        console.error("Erreur lors du chargement des données inflation :", error);
      });

    const categoryAxis = chart.xAxes.push(new am4charts.CategoryAxis());
    categoryAxis.dataFields.category = "year";
    categoryAxis.fontSize = 10;
    categoryAxis.title.text = "Année";
    categoryAxis.renderer.minGridDistance = 10;

    const valueAxis = chart.yAxes.push(new am4charts.ValueAxis());
    valueAxis.title.text = "Taux d'inflation (%)";
    valueAxis.extraMin = 0.1;
    valueAxis.numberFormatter.numberFormat = "#.00";
    valueAxis.fontSize = 10;

    const series = chart.series.push(new am4charts.ColumnSeries());
    series.dataFields.categoryX = "year";
    series.dataFields.valueY = "taux_inflation";
    series.name = "Taux d'inflation";
    series.columns.template.tooltipText = "{name}:\n[bold]{valueY}%[/]";
    series.columns.template.fill = am4core.color("#F7AA40");
    series.columns.template.width = am4core.percent(50);

    series.showOnInit = true;

    return () => {
      chart.dispose();
    };
  }, []);

  return (
    <div className="w-full h-full min-h-[300px]">
      <div
        ref={chartRef}
        style={{ width: "100%", height: "100%", minHeight: "300px" }}
      ></div>
    </div>
  );
};

export default TauxInflationChart;