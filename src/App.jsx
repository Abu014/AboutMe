import Hero from "./components/sections/Hero/Hero.jsx";
import "./assets/style/global.css";
import { FiAirplay } from "react-icons/fi";
import TechnologiesCarousel from "./components/sections/TechnologiesCarousel/TechnologiesCarousel.jsx";
import Skils from "./components/sections/Skils/Skils.jsx";
import Header from "./components/ui/Header/Header.jsx";
import Structure from "./components/sections/Structure/Structure.jsx";
import Contact from "./components/sections/Contact/Contact.jsx";
const App = () => {
  return (
    <div className="gradient-animated">
      <div className="content-wrapper">
        <div className="main-content">
          <Header />
          <Hero />
          <TechnologiesCarousel />
          <Skils />
          <Structure />
          <Contact />
        </div>
      </div>
    </div>
  );
};

export default App;
