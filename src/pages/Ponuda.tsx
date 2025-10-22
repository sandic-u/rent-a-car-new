import { useState } from "react";
import { vehicles } from "../data/vehicles";

export default function Ponuda() {
  const [filter, setFilter] = useState("");

  const filtrirani = vehicles.filter((v) =>
    v.lokacija.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <h1>Ponuda vozila</h1>
      <input
        type="text"
        placeholder="Filtriraj po lokaciji..."
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        style={{
          padding: "8px",
          border: "1px solid #ccc",
          borderRadius: "4px",
          marginBottom: "20px",
        }}
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
        }}
      >
        {filtrirani.map((v) => (
          <div
            key={v.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "10px",
              boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
            }}
          >
            <img
              src={v.slika}
              alt={v.model}
              style={{ width: "100%", borderRadius: "10px" }}
            />
            <h3>
              {v.marka} {v.model}
            </h3>
            <p>Godina: {v.godina}</p>
            <p>Cena: {v.cenaPoDanu}€/dan</p>
            <p>Lokacija: {v.lokacija}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
