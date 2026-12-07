import { Link } from "react-router-dom";
import destinations from "../data/destinations.json";
import { useFavorites } from "../context/FavoritesContext";
import DestinationList from "../components/DestinationList";

export default function Favorites() {
  const { favorites } = useFavorites();
  const items = favorites.map(id => destinations.find(d => d.id === id)).filter(Boolean);
  return (
    <>
      <h1>Favorites</h1>
      {items.length === 0 ? (
        <section className="empty">
          <h2>No favorites yet</h2>
          <p>Save a destination and it will show up here, even after you refresh.</p>
          <Link className="btn" to="/destinations">Browse destinations</Link>
        </section>
      ) : <DestinationList items={items} />}
    </>
  );
}