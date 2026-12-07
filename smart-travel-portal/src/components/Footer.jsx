import { Link } from "react-router-dom";
export default function Footer() {
  return (
    <footer className="site-footer">
      <nav aria-label="Footer">
        <Link to="/">Home</Link><Link to="/destinations">Destinations</Link>
        <Link to="/packages">Packages</Link><Link to="/contact">Plan a trip</Link>
      </nav>
      <p>Smart Travel &amp; Tourism Portal. Frontend demo using local JSON data, no backend.</p>
    </footer>
  );
}