// components/layout/Header/Header.jsx
import { useState, useEffect } from "react";
import PillNav from "../ReactBits/PillNav/PillNav";
import { FiAirplay } from "react-icons/fi";
import "./Header.css";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Главная", href: "#" },
    { label: "услуги", href: "#about" },
    { label: "Связаться", href: "#contact" },
  ];

  return (
    <>
      {/* Фиксированный хедер (появляется при скролле) */}
      <div
        className={`header-fixed ${isScrolled ? "header-fixed--visible" : ""}`}
      >
        <div className="header-fixed__backdrop">
          <div className="header-fixed__container">
            <PillNav
              logo={<FiAirplay />}
              logoAlt="Company Logo"
              items={navItems}
              activeHref="/"
              className="header-fixed__nav"
              baseColor="#fff"
              pillColor="transparent"
              pillTextColor="#ffffff"
              pillHoverColor="rgba(255, 255, 255, 0.1)"
              pillActiveColor="rgba(255, 255, 255, 0.15)"
              pillBorderColor="rgba(255, 255, 255, 0.3)"
              logoBackground="transparent"
              logoBorderColor="rgba(255, 255, 255, 0.3)"
              hoveredPillTextColor="#000000ff"
            />
          </div>
        </div>
      </div>

      {/* Обычный хедер (всегда видимый) */}
      <div className="header-static">
        <PillNav
          logo={<FiAirplay />}
          logoAlt="Company Logo"
          items={navItems}
          activeHref="/"
          className="header-static__nav"
          baseColor="#fff"
          pillColor="#1a1a1a"
          hoveredPillTextColor="#1a1a1a"
          pillTextColor="#ffffff"
          initialLoadAnimation="true"
        />
      </div>
    </>
  );
};

export default Header;
