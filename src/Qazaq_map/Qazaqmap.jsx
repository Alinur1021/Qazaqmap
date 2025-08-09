import React from "react";

function Qazaqmap({ coordinates }) {
  return (
    <div className="map-box">
      <p>🗺 Координаттар:</p>
      <p>Ені (lat): {coordinates.lat}</p>
      <p>Бойлығы (lng): {coordinates.lng}</p>
      <p>(Карта визуализация бар)</p>
    </div>
  );
}

export default Qazaqmap;
