import React from "react";
import { Link } from "react-router-dom";
import "./Header.css";

export default function Header() {
  return (
    <header className="header">
      <div className="header-left">
        JOHN DOE
      </div>

      <nav className="header-right">
        <Link to="/">HOME</Link>
        <Link to="/services">SERVICES</Link>
        <Link to="/portfolio">PORTFOLIO</Link>
        <Link to="/contact">CONTACT</Link>
        <Link to="/mention">MENTIONS LÉGALES</Link>
      </nav>
    </header>
  );
}
