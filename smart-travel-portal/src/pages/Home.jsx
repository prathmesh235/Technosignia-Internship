import { Link } from "react-router-dom";
import destinations from "../data/destinations.json";
import DestinationList from "../components/DestinationList";

export default function Home() {
  const top = [...destinations].sort((a, b) => b.rating - a.rating).slice(0, 3);
  return (
    <>
      <section className="hero">
        <h1>Find the trip that fits your week</h1>
        <p className="lead">Browse {destinations.length} destinations, filter by budget and style, and keep a shortlist for later.</p>
        <Link className="btn" to="/destinations">Browse destinations</Link>
      </section>
      <h2>Top rated</h2>
      <DestinationList items={top} />
    </>
  );
}