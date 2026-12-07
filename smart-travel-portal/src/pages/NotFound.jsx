import { Link } from "react-router-dom";
export default function NotFound() {
  return (
    <section className="empty">
      <h2>Page not found</h2>
      <p>The page you opened does not exist.</p>
      <Link className="btn" to="/">Go to home</Link>
    </section>
  );
}