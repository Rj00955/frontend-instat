import React, { useEffect } from 'react';
import * as am4core from '@amcharts/amcharts4/core';
import * as am4maps from '@amcharts/amcharts4/maps';
import madagascarRegionHigh from '@amcharts/amcharts4-geodata/json/madagascarRegionHigh';
import am4themes_animated from '@amcharts/amcharts4/themes/animated';
import api from '../services/api';

const MadagascarEnChriffresMap = () => {
  useEffect(() => {
    // Initialisation de la carte
    let map = am4core.create("mapdiv", am4maps.MapChart);
    map.geodata = madagascarRegionHigh;
    map.projection = new am4maps.projections.Miller();

    // Série de polygones
    let polygonSeries = map.series.push(new am4maps.MapPolygonSeries());
    polygonSeries.useGeodata = true;
    polygonSeries.tooltip.getFillFromObject = false;
    polygonSeries.tooltip.label.fill = am4core.color('#000');
    polygonSeries.tooltip.background.fill = am4core.color('#fff');
    polygonSeries.tooltip.background.stroke = am4core.color("#a2ad0c");
    polygonSeries.tooltip.background.strokeWidth = 1.5;

    // Template pour les polygones
    let polygonTemplate = polygonSeries.mapPolygons.template;
    polygonTemplate.applyOnClones = true;
    polygonTemplate.tooltipText = "{name}";
    polygonTemplate.cursorOverStyle = am4core.MouseCursorStyle.pointer;
    polygonTemplate.fill = am4core.color('#D0D868');
    polygonTemplate.strokeOpacity = 0.5;
    polygonTemplate.togglable = true;

    // Gestion du clic sur une région
    let lastSelected;
    polygonTemplate.events.on("hit", async function(ev) {
      if (lastSelected) lastSelected.isActive = false;
      lastSelected = ev.target;
      ev.target.series.chart.zoomToMapObject(ev.target, 2, true);

      const code = ev.target.dataItem.dataContext.id;
      try {
        const response = await api.get(`/madagascar-en-chiffres/region/getRegion/${code}`);
        if (response.state === "404") {
          console.error("Région non trouvée");
          return;
        }
        const container = document.querySelector("div.region-details-container");
        container.style.display = 'none';
        container.innerHTML = response;
        container.style.display = 'block';
      } catch (error) {
        console.error("Erreur lors du chargement des données: ", error);
      }
    });

    // Mini-carte
    map.smallMap = new am4maps.SmallMap();
    map.smallMap.align = "right";
    map.smallMap.valign = "top";
    map.smallMap.fillOpacity = 0.6;
    map.smallMap.background.fillOpacity = 0.6;
    map.smallMap.series.push(polygonSeries);

    // Bouton home
    let homeButton = map.chartContainer.createChild(am4core.Button);
    homeButton.padding(5, 5, 5, 5);
    homeButton.align = "left";
    homeButton.marginRight = 15;
    homeButton.cursorOverStyle = am4core.MouseCursorStyle.pointer;
    homeButton.events.on("hit", function() { map.goHome(); });
    homeButton.icon = new am4core.Sprite();
    homeButton.icon.path = "M16,8 L14,8 L14,16 L10,16 L10,10 L6,10 L6,16 L2,16 L2,8 L0,8 L8,0 L16,8 Z M16,8";

    // Contrôle de zoom
    map.zoomControl = new am4maps.ZoomControl();
    map.zoomControl.align = "left";
    map.zoomControl.valign = "top";
    map.zoomControl.cursorOverStyle = am4core.MouseCursorStyle.pointer;
    map.zoomControl.dx = -5;
    map.zoomControl.dy = 35;
    map.zoomControl.scale = 0.9;
    map.zoomControl.fontSize = 14;

    // États (hover/active)
    let hoverState = polygonTemplate.states.create("hover");
    hoverState.properties.fill = am4core.color("#a2ad0c");
    let activeState = polygonTemplate.states.create("active");
    activeState.properties.fill = am4core.color("#a2ad0c");

    // Nettoyage
    return () => {
      map.dispose();
    };
  }, []);

  return (
    <div className="w-full min-h-screen">
      <div id="mapdiv" style={{ width: "100%", height: "100vh" }}></div>
      <div className="region-details-container" style={{ display: 'none' }}></div>
    </div>
  );
};

export default MadagascarEnChriffresMap;
