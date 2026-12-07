import { useSearchParams } from "react-router-dom";
import destinations from "../data/destinations.json";
import InquiryForm from "../components/InquiryForm";

export default function Contact() {
  const [params] = useSearchParams();
  const dest = params.get("dest");
  const initial = destinations.some(d => String(d.id) === dest) ? dest : "";
  return (
    <>
      <h1>Plan a trip</h1>
      <p className="lead">Tell us where and when. Your inquiry is saved in this browser.</p>
      <InquiryForm key={initial} initialDestination={initial} />
    </>
  );
}