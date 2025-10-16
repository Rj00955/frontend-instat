import React, { useLayoutEffect, useRef } from "react";
import * as am4core from "@amcharts/amcharts4/core";
import * as am4charts from "@amcharts/amcharts4/charts";
import am4themes_animated from "@amcharts/amcharts4/themes/animated";
import am4themes_dataviz from "@amcharts/amcharts4/themes/dataviz";
import api from "../../services/api";

am4core.useTheme(am4themes_animated);
am4core.useTheme(am4themes_dataviz);

export const NipcChart = ({ period, title }) => {
  const chartRef = useRef(null);

  useLayoutEffect(() => {
    const createChart = async () => {
      const { data } = await api.get(`/nipc/${period}`);

      let chart = am4core.create(chartRef.current, am4charts.XYChart);
      chart.data = data;
      chart.responsive.enabled = true; // ✅ Activation du responsive

      // Configuration des axes
      let categoryAxis = chart.yAxes.push(new am4charts.CategoryAxis());
      categoryAxis.dataFields.category = "province";
      categoryAxis.renderer.minGridDistance = 15;
      categoryAxis.renderer.labels.template.fontSize = 12;

      let valueAxis = chart.xAxes.push(new am4charts.ValueAxis());
      valueAxis.extraMax = 0.2;
      valueAxis.min = 0;
      valueAxis.numberFormatter = new am4core.NumberFormatter();
      valueAxis.numberFormatter.numberFormat = "#.00";
      valueAxis.renderer.labels.template.fontSize = 11;

      // Configuration des séries
      let series = chart.series.push(new am4charts.ColumnSeries());
      series.dataFields.valueX = "value";
      series.dataFields.categoryY = "province";
      series.name = title;
      series.columns.template.fill = am4core.color("#157098");
      series.columns.template.width = am4core.percent(70);
      series.columns.template.strokeWidth = 0;
      series.columns.template.cornerRadiusBottomRight = 3;
      series.columns.template.cornerRadiusTopRight = 3;
      series.tooltipText = "{name}:\n[bold]{valueX}%[/]";

      // Configuration des labels
      let labelBullet = series.bullets.push(new am4charts.LabelBullet());
      labelBullet.label.text = "{valueX}%";
      labelBullet.label.horizontalCenter = "left";
      labelBullet.label.fontSize = 11;
      labelBullet.label.fill = am4core.color("#FFFFFF");
      labelBullet.label.paddingLeft = 5;

      chartRef.current.chart = chart;
    };

    createChart();

    return () => {
      if (chartRef.current?.chart) {
        chartRef.current.chart.dispose();
      }
    };
  }, [period, title]);

  return (
    <div 
      ref={chartRef} 
      className="w-full h-full min-h-[320px]"
      style={{ 
        background: "#ffffff",
        borderRadius: "8px",
      }} 
    />
  );
};