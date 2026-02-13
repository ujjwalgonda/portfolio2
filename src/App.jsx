import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import FestiveCollection from "./Pages/Collections/FestiveCollection";
import CollectionPage from "./Pages/Collections/collectionPage";
import BridalCouture from "./Pages/Collections/bridalCouture";
import LuxuryPretWear from "./Pages/Collections/LuxuryPretWear";
import DesignerDupattas from "./Pages/Collections/DesignerDupattas";


function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/collection/:id" element={<CollectionPage />} />
        <Route path="/bridal-couture" element={<BridalCouture />} />
        <Route path="/festive-collection" element={<FestiveCollection />} />
        <Route path="/luxury-pret-wear" element={<LuxuryPretWear />} />
        <Route path="/designer-dupattas" element={<DesignerDupattas />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
