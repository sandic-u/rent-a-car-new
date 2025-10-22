import { useState } from "react";
import { vehicles } from "../data/vehicles";

export default function Ponuda() {
  const [filter, setFilter] = useState("");
  const [sort, setSort] = useState("");

  const filtrirani = vehicles
    .filter((v) =>
      v.lokacija.toLowerCase().includes(filter.toLowerCase())
    )
    .sort((a, b) => {
      if (sort === "cena") return a.cenaPoDanu - b.cenaPoDanu;
      if (sort === "godina") return b.godina - a.godina;
      return 0;
    });

  const resetuj = () => {
    setFilter("");
    setSort("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Ponuda vozila</h1>

      <div style={{ marginBottom: "15px", display: "flex", gap: "10px" }}>
        <input
          type="text"
          placeholder="Filtriraj po lokaciji..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          style={{
            padding: "8px",
            border: "1px solid #ccc",
            borderRadius: "4px",
          }}
        />

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          style={{
            padding: "8px",
            border: "1px solid #ccc",
            borderRadius: "4px",
          }}
        >
          <option value="">Sortiraj po...</option>
          <option value="cena">Ceni (rastuce)</option>
          <option value="godina">Godini (opadajuće)</option>
        </select>

        <button
          onClick={resetuj}
          style={{
            padding: "8px 16px",
            border: "none",
            borderRadius: "4px",
            backgroundColor: "#0e4d92",
            color: "white",
            cursor: "pointer",
          }}
        >
          Resetuj
        </button>
      </div>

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
