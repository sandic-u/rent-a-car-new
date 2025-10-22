import Button from "../components/Button";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        textAlign: "center",
        padding: "60px 20px",
        background: "linear-gradient(180deg, #f2f6ff, #ffffff)",
      }}
    >
      <h1 style={{ fontSize: "2.5rem", color: "#0e4d92" }}>
        Dobrodošli u Rent-A-Car
      </h1>
      <p style={{ fontSize: "1.2rem", margin: "20px 0" }}>
        Najlakši način da iznajmite vozilo u Srbiji.  
        Brzo, pouzdano i povoljno!
      </p>
      <Button
        text="Pogledaj ponudu"
        onClick={() => navigate("/ponuda")}
        color="#0e4d92"
      />
    </div>
  );
}
