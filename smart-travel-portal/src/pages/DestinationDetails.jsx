
import { useParams, Link, useNavigate } from "react-router-dom";
import destinations from "../data/destinations.json";
import destinationInfo from "../data/destinationInfo.json";
import { useFavorites } from "../context/FavoritesContext.jsx";
import { getImage, formatPrice } from "../utils/images.js";
import Reviews from "../components/Reviews.jsx";
import DestinationCard from "../components/DestinationCard.jsx";
import NotFound from "./NotFound.jsx";

function buildItinerary(d) {
  const highlights = d.highlights || [];
  const days = d.days || 2;

  const middle = highlights
    .slice(0, Math.max(days - 2, 0))
    .map((h) => "Visit " + h);

  while (middle.length < days - 2) {
    middle.push("Free day for local food and shopping");
  }

  return ["Arrive, check in and relax", ...middle, "Breakfast and departure"];
}

export default function DestinationDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { favorites, toggleFavorite } = useFavorites();

  const numericId = /^\d+$/.test(id) ? Number(id) : null;
  const d = destinations.find((x) => x.id === numericId);

  if (!d) {
    return <NotFound message={`We could not find a destination with id "${id}".`} />;
  }

  const info = destinationInfo[d.id];
  const budget = info?.budget;

  const budgetTotal = budget
    ? Object.values(budget).reduce((sum, n) => sum + (Number(n) || 0), 0)
    : 0;

  const related = destinations
    .filter((x) => x.category === d.category && x.id !== d.id)
    .slice(0, 3);

  const saved = favorites.includes(d.id);
  const highlights = d.highlights || [];

  return (
    <section className="section details">

      {/* Destination Background Hero */}
      <div
        className="destination-hero"
        style={{ backgroundImage: `url("${getImage(d.image)}")` }}
      >
        <div className="destination-hero-overlay">

          <button className="btn ghost destination-back" onClick={() => navigate(-1)}>
            ← Back to destinations
          </button>

          <div className="destination-hero-content">
            <span className="destination-category">{d.category}</span>

            <h1>{d.name}</h1>

            <p className="destination-location">{d.location}</p>

            <div className="destination-meta">
              <span>★ {d.rating} Rating</span>
              <span>{d.days} Days</span>
              <span>From {formatPrice(d.price)}</span>
            </div>

            <div className="row destination-actions">
              <Link className="btn" to={`/contact?destination=${d.id}`}>
                Send Inquiry
              </Link>

              <Link className="btn ghost" to="/planner">
                Estimate Cost
              </Link>

              <button
                className="btn ghost"
                aria-pressed={saved}
                onClick={() => toggleFavorite(d.id)}
              >
                {saved ? "♥ Saved" : "♡ Save"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* About Destination */}
      <div className="destination-content">

        <div className="destination-heading">
          <span className="section-eyebrow">DISCOVER</span>
          <h2>About {d.name}</h2>
          <p>{d.description}</p>
        </div>

        {/* Travel Essentials */}
        <h2>Travel Essentials</h2>

        <div className="info-grid">

          <div className="info-box">
            <h3>Best Time to Visit</h3>
            <p className="big-text">{d.bestTime || "Seasonal details coming soon"}</p>

            {info?.travel?.climate && (
              <p className="muted">{info.travel.climate}</p>
            )}
          </div>

          <div className="info-box">
            <h3>Estimated Budget</h3>

            {budget ? (
              <>
                <table>
                  <tbody>
                    <tr><th>Stay</th><td>{formatPrice(budget.stay || 0)}</td></tr>
                    <tr><th>Food</th><td>{formatPrice(budget.food || 0)}</td></tr>
                    <tr><th>Transport</th><td>{formatPrice(budget.transport || 0)}</td></tr>
                    <tr><th>Activities</th><td>{formatPrice(budget.activities || 0)}</td></tr>
                    <tr><th>Total</th><td className="total">{formatPrice(budgetTotal)}</td></tr>
                  </tbody>
                </table>

                <p className="muted">
                  About {formatPrice(Math.round(budgetTotal / (d.days || 1)))} per day.
                  Flights are not included.
                </p>
              </>
            ) : (
              <p className="muted">Budget details are coming soon.</p>
            )}
          </div>

        </div>

        {/* Attractions */}
        <div className="destination-section">
          <span className="section-eyebrow">EXPLORE</span>
          <h2>Top Attractions</h2>

          {info?.attractions?.length ? (
            <ul className="attractions">
              {info.attractions.map((a) => <li key={a}>{a}</li>)}
            </ul>
          ) : (
            <ul className="attractions">
              {highlights.length ? highlights.map((h) => <li key={h}>{h}</li>) : <li>Attraction details are coming soon.</li>}
            </ul>
          )}
        </div>

        {/* Travel Information */}
        {info?.travel && (
          <div className="destination-section">
            <span className="section-eyebrow">PLAN YOUR TRIP</span>
            <h2>Travel Information</h2>

            <div className="table-wrap">
              <table>
                <tbody>
                  <tr><th>How to Reach</th><td>{info.travel.reach || "Not available"}</td></tr>
                  <tr><th>Nearest Airport</th><td>{info.travel.airport || "Not available"}</td></tr>
                  <tr><th>Climate</th><td>{info.travel.climate || "Not available"}</td></tr>
                  <tr><th>Languages</th><td>{info.travel.language || "Not available"}</td></tr>
                  <tr><th>Travel Tip</th><td>{info.travel.tip || "Not available"}</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Itinerary */}
        <div className="destination-section">
          <span className="section-eyebrow">YOUR JOURNEY</span>
          <h2>Sample Itinerary</h2>

          <ol className="destination-itinerary">
            {buildItinerary(d).map((step, i) => (
              <li key={i}>
                <strong>Day {i + 1}</strong>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Related Destinations */}
        {related.length > 0 && (
          <div className="destination-section">
            <span className="section-eyebrow">MORE TO EXPLORE</span>
            <h2>More {d.category.toLowerCase()} Destinations</h2>

            <div className="grid">
              {related.map((r) => (
                <DestinationCard key={r.id} destination={r} />
              ))}
            </div>
          </div>
        )}

        {/* Reviews */}
        <div className="destination-reviews">
          <span className="section-eyebrow">SHARE YOUR EXPERIENCE</span>
          <h2>Traveler Reviews</h2>
          <p className="muted">
            Share your experience and help other travelers plan their journey.
          </p>

          <Reviews key={d.id} destinationId={d.id} />
        </div>

      </div>
    </section>
  );
}
