import React, { useEffect, useState } from "react";
import api from "../../services/api";
// ta fonction fetchMegaMenu
const fetchMegaMenu = () => {
  return api.get("/megamenu")
    .then(res => res.data)   // pas besoin de await ici
    .catch(err => {
      console.error("Erreur lors du fetch :", err);
      return null; // ou [] selon ton cas
    });
};

const MyComponent = () => {
  const [megaMenu, setMegaMenu] = useState(null);

  useEffect(() => {
    fetchMegaMenu().then(data => {
      console.log("MegaMenu :", data);
      setMegaMenu(data);
    });
  }, []);

  return (
    <div>
      <h2>Données du MegaMenu :</h2>
      <pre>{JSON.stringify(megaMenu, null, 2)}</pre>
    </div>
  );
};

export default MyComponent;
