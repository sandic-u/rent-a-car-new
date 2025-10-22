import { useState } from "react";
import Button from "../components/Button";
import InputField from "../components/InputField";

export default function Kontakt() {
  const [ime, setIme] = useState("");
  const [email, setEmail] = useState("");
  const [poruka, setPoruka] = useState("");
  const [greska, setGreska] = useState("");
  const [uspeh, setUspeh] = useState(false);

  const validirajEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const posaljiFormu = () => {
    if (!ime || !email || !poruka) {
      setGreska("Sva polja su obavezna!");
      setUspeh(false);
      return;
    }
    if (!validirajEmail(email)) {
      setGreska("Email adresa nije ispravna!");
      setUspeh(false);
      return;
    }

    setGreska("");
    setUspeh(true);
    console.log({ ime, email, poruka });

    // reset
    setIme("");
    setEmail("");
    setPoruka("");
  };

  return (
    <div style={{ maxWidth: "400px", margin: "40px auto", textAlign: "center" }}>
      <h1>Kontakt</h1>
      <p>Pošaljite nam poruku, odgovorićemo u najkraćem roku.</p>

      <InputField label="Ime i prezime" value={ime} onChange={(e) => setIme(e.target.value)} />
      <InputField label="Email adresa" value={email} onChange={(e) => setEmail(e.target.value)} type="email" />
      <InputField label="Poruka" value={poruka} onChange={(e) => setPoruka(e.target.value)} />

      {greska && <p style={{ color: "red" }}>{greska}</p>}
      {uspeh && <p style={{ color: "green" }}>Poruka je uspešno poslata!</p>}

      <Button text="Pošalji" onClick={posaljiFormu} color="#0e4d92" />
    </div>
  );
}
