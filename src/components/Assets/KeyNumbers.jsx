import React from "react";
import TauxInflationChart from "./TauxInflationsChart";
import CroissancePIBChart from "./CroissancePIBchart";
import PopulationChart from "./Populationchart";
import { NipcChart } from "./NipcChartsContainer.jsx";

export default function KeyNumbers() {
    const charts = [
        { component: <NipcChart period="mensuel" title="Variations mensuelles" />, title: "Variations mensuelles" },
        { component: <NipcChart period="trimestriel" title="Variations trimestrielles" />, title: "Variations trimestrielles" },
        { component: <NipcChart period="annuel" title="Glissements annuels" />, title: "Glissements annuels" },
        { component: <TauxInflationChart />, title: "Taux d'Inflation" },
        { component: <PopulationChart />, title: "Démographie" },
        { component: <CroissancePIBChart />, title: "Croissance du PIB" }
    ];

    return (
        <div className="w-full mx-auto py-8 px-4">
            {/* En-tête */}
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold text-center w-full text-gray-800">Indicateurs Économiques</h2>
            </div>

            {/* Conteneur horizontal avec défilement */}
            <div className="relative bg-white rounded-xl shadow-lg border border-gray-200 p-6">
                <div className="overflow-x-auto pb-4">
                    <div className="flex space-x-6 min-w-max">
                        {charts.map((chart, index) => (
                            <div
                                key={index}
                                className="flex-shrink-0 w-80 lg:w-96 bg-gray-50 rounded-lg p-4 border border-gray-200"
                            >
                                <h3 className="text-lg font-semibold text-gray-700 mb-4 text-center">
                                    {chart.title}
                                </h3>
                                <div className="flex justify-center items-center">
                                    {chart.component}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Indicateur de défilement */}
                <div className="flex justify-center mt-4">
                    <div className="flex space-x-1">
                        {charts.map((_, index) => (
                            <div
                                key={index}
                                className="w-2 h-2 rounded-full bg-gray-300"
                            />
                        ))}
                    </div>
                </div>
            </div>

            {/* Instructions */}
            <div className="flex justify-center mt-4 text-sm text-gray-500">
                <span>← Faites défiler horizontalement pour voir tous les indicateurs →</span>
            </div>
        </div>
    );
}