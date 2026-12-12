
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  getInquiries,
  deleteInquiry
} from "../services/inquiryService";

export default function MyInquiries() {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchInquiries = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await getInquiries();
      setInquiries(data);
    } catch (err) {
      setError("Unable to load inquiries. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInquiries();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this inquiry?")) {
      return;
    }

    try {
      await deleteInquiry(id);
      setInquiries((previous) =>
        previous.filter((q) => q.id !== id)
      );
    } catch (err) {
      setError("Unable to delete inquiry. Please try again.");
    }
  };

  const handleClearAll = async () => {
    if (!window.confirm("Are you sure you want to delete all inquiries?")) {
      return;
    }

    try {
      for (const inquiry of inquiries) {
        await deleteInquiry(inquiry.id);
      }
      setInquiries([]);
    } catch (err) {
      setError("Some inquiries could not be deleted. Please refresh.");
      await fetchInquiries();
    }
  };

  if (loading) {
    return (
      <section className="section narrow">
        <h2>My inquiries</h2>
        <p className="muted">Loading inquiries...</p>
      </section>
    );
  }

  return (
    <section className="section narrow">
      <h2>My inquiries</h2>

      {error && (
        <p className="error" role="alert">{error}</p>
      )}

      {inquiries.length === 0 ? (
        <p className="empty">
          You have not sent any inquiries yet.{" "}
          <Link to="/contact">Send your first inquiry</Link>.
        </p>
      ) : (
        <>
          <ul className="review-list">
            {inquiries.map((q) => (
              <li key={q.id}>
                <h3>{q.destinationName}</h3>

                <p className="muted">
                  Sent {q.createdAt
                    ? new Date(q.createdAt).toLocaleString("en-IN")
                    : "Recently"}
                </p>

                <p>
                  {q.travelers} traveler(s) on {q.travelDate}
                </p>

                <p>{q.message}</p>

                <button
                  className="btn ghost small"
                  onClick={() => handleDelete(q.id)}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>

          <p>
            <button
              className="btn ghost"
              onClick={handleClearAll}
            >
              Clear all
            </button>
          </p>
        </>
      )}
    </section>
  );
}
