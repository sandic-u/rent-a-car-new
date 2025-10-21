import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Ponuda from "./pages/Ponuda";
import Kontakt from "./pages/Kontakt";
import Uslovi from "./pages/Uslovi";

export default function App() {
  return (
    <Router>
      <nav style={{ display: "flex", gap: "15px", padding: "10px" }}>
        <Link to="/">Home</Link>
        <Link to="/ponuda">Ponuda</Link>
        <Link to="/kontakt">Kontakt</Link>
        <Link to="/uslovi">Uslovi</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/ponuda" element={<Ponuda />} />
        <Route path="/kontakt" element={<Kontakt />} />
        <Route path="/uslovi" element={<Uslovi />} />
      </Routes>
    </Router>
  );
}
