import React, { useEffect, useState } from "react";
import api from "../services/api";

export default function MadagascarEnChiffresTable() {
  const [regions, setRegions] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await api.get("/madagascar-en-chiffres");
        setRegions(response.data);
      } catch (error) {
        console.error("Erreur lors du chargement des données :", error);
      }
    };
    fetchData();
  }, []);

  // Regrouper les données par "datatype_name" (comme dans Blade)
  const groupedData = regions.reduce((acc, region) => {
    if (!acc[region.datatype_name]) {
      acc[region.datatype_name] = [];
    }
    acc[region.datatype_name].push(region);
    return acc;
  }, {});

  return (
    <div className="table-responsive overflow-x-auto">
      <table className="table-auto w-full border-collapse">
        <tbody>
          {Object.entries(groupedData).map(([datatypeName, items]) => (
            <React.Fragment key={datatypeName}>
              {/* En-tête de section */}
              <tr className="bg-gray-100">
                <th className="w-10"></th>
                <th className="text-blue-600 font-medium text-lg py-2">
                  {datatypeName}
                </th>
              </tr>

              {/* Lignes des indicateurs */}
              {items.map((region, index) => (
                <tr key={index} className="border-b">
                  <td className="w-10"></td>
                  <td className="py-2">
                    {region.indicator_name}{" "}
                    <span className="font-medium">
                      {region.year} :{" "}
                      <b>{region.value}</b>{" "}
                      <span dangerouslySetInnerHTML={{ __html: region.unityFormatted }} />
                    </span>
                    {region.source && (
                      <p className="text-blue-600 italic text-sm mt-1">
                        {region.link_source ? (
                          <a
                            href={region.link_source}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Source : {region.source}
                          </a>
                        ) : (
                          <>Source : {region.source}</>
                        )}
                      </p>
                    )}
                  </td>
                </tr>
              ))}
            </React.Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );
}
