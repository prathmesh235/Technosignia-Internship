import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";
import ThemeToggle from "./ThemeToggle";

const links = [
  ["/", "Home"], ["/destinations", "Destinations"], ["/packages", "Packages"],
  ["/favorites", "Favorites"], ["/contact", "Plan a trip"], ["/my-inquiries", "My inquiries"]
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const { favorites } = useFavorites();
  return (
    <header className="site-header">
      <Link to="/" className="brand">Smart Travel</Link>
      <button type="button" className="menu-btn" aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(o => !o)}>Menu</button>
      <nav id="main-nav" className={open ? "open" : ""} aria-label="Main">
        {links.map(([to, label]) => (
          <NavLink key={to} to={to} end={to === "/"} onClick={() => setOpen(false)}>
            {label}{to === "/favorites" && <span className="badge">{favorites.length}</span>}
          </NavLink>
        ))}
        <ThemeToggle />
      </nav>
    </header>
  );
}