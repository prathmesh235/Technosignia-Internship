import { Link } from "react-router-dom";
import destinations from "../data/destinations.json";
import { formatPrice } from "../utils/images";

export default function PackageDetails({ pkg }) {
  const dest = destinations.find(d => d.id === pkg.destinationId);
  return (
    <article className="details">
      <p><Link to="/packages">Back to packages</Link></p>
      <h1>{pkg.title}</h1>
      <p className="lead">{pkg.days} days in {dest ? dest.name : "multiple places"} &middot; {formatPrice(pkg.price)} per person</p>
      <div className="two-col">
        <section><h2>Included</h2><ul>{pkg.includes.map(i => <li key={i}>{i}</li>)}</ul></section>
        <section><h2>Itinerary</h2><ol>{pkg.itinerary.map((step, i) => <li key={i}>{step}</li>)}</ol></section>
      </div>
      <Link className="btn" to={`/contact?dest=${pkg.destinationId}`}>Enquire about this package</Link>
    </article>
  );
}