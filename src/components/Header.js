import React from "react";
import { NavLink } from "react-router-dom";

export default function Header() {
  const NavItem = ({ to, children }) => (
    <NavLink
      to={to}
      end
      className={({ isActive }) => (isActive ? "active" : "")}
    >
      {children}
    </NavLink>
  );

  return (
    <header className="header" role="banner">
      <div className="header-inner">
        <div className="brand">
          <div className="logo">SR</div>
          <div>
            <div style={{fontWeight:700}}>SRP</div>
            <div style={{fontSize:12, color:"var(--muted)"}}>Frontend Developer</div>
          </div>
        </div>

        <nav className="nav" role="navigation" aria-label="Main navigation">
          <NavItem to="/">Home</NavItem>
          <NavItem to="/projects">Projects</NavItem>
          <NavItem to="/about">About</NavItem>
          <NavItem to="/contact">Contact</NavItem>
          <a href="/resume.pdf" style={{marginLeft:8}} download>Resume</a>
        </nav>
      </div>
    </header>
  );
}
