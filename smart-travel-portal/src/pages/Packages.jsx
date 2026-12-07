import { Link, useParams } from "react-router-dom";
import packages from "../data/packages.json";
import PackageCard from "../components/PackageCard";
import PackageDetails from "../components/PackageDetails";

export default function Packages() {
  const { id } = useParams();
  if (id !== undefined) {
    const pkg = /^\d+$/.test(id) ? packages.find(p => p.id === Number(id)) : null;
    if (!pkg) {
      return (
        <section className="empty">
          <h2>Package not found</h2>
          <p>This package does not exist.</p>
          <Link className="btn" to="/packages">See all packages</Link>
        </section>
      );
    }
    return <PackageDetails pkg={pkg} />;
  }
  return (
    <>
      <h1>Tour packages</h1>
      <ul className="grid">{packages.map(p => <PackageCard key={p.id} pkg={p} />)}</ul>
    </>
  );
}