import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Ponuda from "./pages/Ponuda";
import Kontakt from "./pages/Kontakt";
import Uslovi from "./pages/Uslovi";
import Navbar from "./components/Navbar";

export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/ponuda" element={<Ponuda />} />
        <Route path="/kontakt" element={<Kontakt />} />
        <Route path="/uslovi" element={<Uslovi />} />
      </Routes>
    </Router>
  );
}
// Finalna verzija aplikacije spremna
