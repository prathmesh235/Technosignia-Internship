import { Link, useParams } from "react-router-dom";
import destinations from "../data/destinations.json";
import info from "../data/destinationInfo.json";
import packages from "../data/packages.json";
import { useFavorites } from "../context/FavoritesContext";
import { getImage, onImageError, formatPrice } from "../utils/images";

export default function DestinationDetails() {
  const { id } = useParams();
  const { favorites, toggleFavorite } = useFavorites();
  const d = /^\d+$/.test(id) ? destinations.find(x => x.id === Number(id)) : null;

  if (!d) {
    return (
      <section className="empty">
        <h2>Destination not found</h2>
        <p>This destination does not exist or may have been removed.</p>
        <Link className="btn" to="/destinations">Back to destinations</Link>
      </section>
    );
  }
  const extra = info[d.id] || { bestTime: "Any time", highlights: [] };
  const related = packages.filter(p => p.destinationId === d.id);
  const fav = favorites.includes(d.id);

  return (
    <article className="details">
      <p><Link to="/destinations">Back to destinations</Link></p>
      <div className="two-col">
        <img className="hero-img" src={getImage(d.image)} alt={d.name} onError={onImageError} />
        <div>
          <h1>{d.name}, {d.country}</h1>
          <p className="lead">{d.summary}</p>
          <p><strong>{formatPrice(d.price)}</strong> per person &middot; {d.days} days &middot; Rating {d.rating}</p>
          <p>Best time to visit: {extra.bestTime}</p>
          <p className="actions">
            <Link className="btn" to={`/contact?dest=${d.id}`}>Plan this trip</Link>
            <button type="button" className="fav" aria-pressed={fav} onClick={() => toggleFavorite(d.id)}>{fav ? "Saved" : "Save"}</button>
          </p>
        </div>
      </div>
      {extra.highlights.length > 0 && (<><h2>Highlights</h2><ul>{extra.highlights.map(h => <li key={h}>{h}</li>)}</ul></>)}
      {related.length > 0 && (
        <><h2>Tour packages</h2>
          <ul>{related.map(p => <li key={p.id}><Link to={`/packages/${p.id}`}>{p.title}</Link> ({p.days} days, {formatPrice(p.price)})</li>)}</ul></>
      )}
    </article>
  );
}