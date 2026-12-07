import { Link } from "react-router-dom";
import destinations from "../data/destinations.json";
import useLocalStorage from "../utils/useLocalStorage";

export default function MyInquiries() {
  const [inquiries, setInquiries] = useLocalStorage("stp_inquiries", [], Array.isArray);
  const list = inquiries.filter(i => i && typeof i === "object");
  const nameOf = id => destinations.find(d => String(d.id) === String(id))?.name || "Unknown";
  return (
    <>
      <h1>My inquiries</h1>
      {list.length === 0 ? (
        <section className="empty">
          <h2>No inquiries yet</h2>
          <p>Send an inquiry from the Plan a trip page and it will appear here.</p>
          <Link className="btn" to="/contact">Plan a trip</Link>
        </section>
      ) : (
        <ul className="inquiry-list">
          {list.map(i => (
            <li key={i.id} className="card"><div className="card-body">
              <h3>{nameOf(i.destination)} for {i.guests} guest(s)</h3>
              <p className="meta">{i.name} &middot; {i.email} &middot; travel date {i.date}</p>
              <p>{i.message}</p>
              <button type="button" className="btn secondary" onClick={() => setInquiries(list.filter(x => x.id !== i.id))}>Delete</button>
            </div></li>
          ))}
        </ul>
      )}
    </>
  );
}