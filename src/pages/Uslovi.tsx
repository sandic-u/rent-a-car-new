export default function Uslovi() {
  return (
    <div style={{ padding: "40px", maxWidth: "700px", margin: "auto" }}>
      <h1 style={{ textAlign: "center", color: "#0e4d92" }}>Uslovi najma</h1>
      <p style={{ lineHeight: "1.6", fontSize: "1.1rem" }}>
        Pre nego što iznajmite vozilo, molimo vas da pažljivo pročitate sledeće
        uslove korišćenja:
      </p>
      <ul style={{ lineHeight: "1.8", fontSize: "1.05rem" }}>
        <li>Minimalna starost vozača je 21 godina.</li>
        <li>Vozač mora imati važeću vozačku dozvolu najmanje 2 godine.</li>
        <li>Vozilo se vraća sa istom količinom goriva kao pri preuzimanju.</li>
        <li>Kašnjenje pri vraćanju vozila može biti dodatno naplaćeno.</li>
        <li>Sva vozila su osigurana u skladu sa zakonom Republike Srbije.</li>
      </ul>
      <p style={{ fontWeight: "bold", marginTop: "20px" }}>
        Zahvaljujemo vam na poverenju i želimo vam prijatnu vožnju! 🚗
      </p>
    </div>
  );
}
