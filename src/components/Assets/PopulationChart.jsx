import React, { useEffect, useRef } from "react";
import * as am4core from "@amcharts/amcharts4/core";
import * as am4charts from "@amcharts/amcharts4/charts";
import am4themes_animated from "@amcharts/amcharts4/themes/animated";
import am4themes_dataviz from "@amcharts/amcharts4/themes/dataviz";

const PopulationChart = () => {
  const chartRef = useRef(null);

  useEffect(() => {
    am4core.useTheme(am4themes_animated);
    am4core.useTheme(am4themes_dataviz);

    const chart = am4core.create(chartRef.current, am4charts.PieChart);
    chart.innerRadius = am4core.percent(40);
    chart.responsive.enabled = true; // ✅ Activation du responsive

    fetch("http://localhost:8000/api/populations")
      .then((res) => res.json())
      .then((data) => {
        chart.data = data.data;
      });

    const pieSeries = chart.series.push(new am4charts.PieSeries());
    pieSeries.dataFields.value = "value";
    pieSeries.dataFields.category = "year";

    pieSeries.slices.template.stroke = am4core.color("#fff");
    pieSeries.slices.template.strokeWidth = 2;
    pieSeries.slices.template.strokeOpacity = 1;

    pieSeries.slices.template.tooltipText = "{category}: [bold]{value.formatNumber('#,###')}[/]";
    pieSeries.slices.template.cursorOverStyle = [
      { property: "cursor", value: "pointer" },
    ];

    pieSeries.hiddenState.properties.opacity = 1;
    pieSeries.hiddenState.properties.startAngle = -90;
    pieSeries.hiddenState.properties.endAngle = -90;

    chart.legend = new am4charts.Legend();
    chart.legend.position = "bottom";
    chart.legend.fontSize = 11;
    chart.legend.labels.template.fill = am4core.color("#555");

    return () => {
      chart.dispose();
    };
  }, []);

  return (
    <div className="w-full h-full min-h-[350px]">
      <div
        ref={chartRef}
        style={{ width: "100%", height: "100%", minHeight: "350px" }}
      ></div>
    </div>
  );
};

export default PopulationChart;