import { useState } from "react";
import destinations from "../data/destinations.json";
import useLocalStorage from "../utils/useLocalStorage";

const empty = { name: "", email: "", phone: "", destination: "", date: "", guests: "1", message: "" };

const rules = {
  name: v => /^[A-Za-z][A-Za-z .'-]{1,49}$/.test(v.trim()) ? "" : "Enter your full name using letters only (at least 2).",
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "" : "Enter a valid email like name@example.com.",
  phone: v => /^[6-9]\d{9}$/.test(v) ? "" : "Enter a 10-digit mobile number.",
  destination: v => destinations.some(d => String(d.id) === v) ? "" : "Choose a destination.",
  date: v => {
    if (!v) return "Pick a travel date.";
    const today = new Date(); today.setHours(0, 0, 0, 0);
    return new Date(v + "T00:00:00") >= today ? "" : "Travel date cannot be in the past.";
  },
  guests: v => Number.isInteger(Number(v)) && Number(v) >= 1 && Number(v) <= 20 ? "" : "Guests must be a whole number from 1 to 20.",
  message: v => v.trim().length >= 10 && v.trim().length <= 500 ? "" : "Message must be 10 to 500 characters."
};

export default function InquiryForm({ initialDestination = "" }) {
  const [form, setForm] = useState({ ...empty, destination: initialDestination });
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);
  const [, setInquiries] = useLocalStorage("stp_inquiries", [], Array.isArray);
  const today = new Date().toISOString().slice(0, 10);

  const update = field => e => {
    const value = field === "phone" ? e.target.value.replace(/\D/g, "").slice(0, 10) : e.target.value;
    setForm(f => ({ ...f, [field]: value }));
    if (errors[field]) setErrors(er => ({ ...er, [field]: rules[field](value) }));
  };
  const blur = field => () => setErrors(er => ({ ...er, [field]: rules[field](form[field]) }));

  const submit = e => {
    e.preventDefault();
    const found = {};
    Object.keys(rules).forEach(f => { const msg = rules[f](form[f]); if (msg) found[f] = msg; });
    setErrors(found); setDone(false);
    if (Object.keys(found).length || busy) return;
    setBusy(true);
    setInquiries(prev => [...prev, { ...form, id: Date.now(), name: form.name.trim(), email: form.email.trim(), createdAt: new Date().toISOString() }]);
    setForm({ ...empty }); setDone(true);
    setTimeout(() => setBusy(false), 800);
  };

  const field = (id, label, input) => (
    <div className="field"><label htmlFor={id}>{label}</label>{input}
      {errors[id] && <span className="error" role="alert">{errors[id]}</span>}</div>
  );
  const common = id => ({ id, name: id, value: form[id], onChange: update(id), onBlur: blur(id), "aria-invalid": !!errors[id] });

  return (
    <form className="inquiry" onSubmit={submit} noValidate>
      {done && <p className="notice" role="status">Thank you! Your inquiry was saved. See it under My inquiries.</p>}
      {field("name", "Full name", <input {...common("name")} autoComplete="name" />)}
      <div className="two-col">
        {field("email", "Email", <input {...common("email")} type="email" autoComplete="email" />)}
        {field("phone", "Mobile number", <input {...common("phone")} type="tel" inputMode="numeric" autoComplete="tel" />)}
      </div>
      {field("destination", "Destination", (
        <select {...common("destination")}>
          <option value="">Choose one</option>
          {destinations.map(d => <option key={d.id} value={String(d.id)}>{d.name}</option>)}
        </select>))}
      <div className="two-col">
        {field("date", "Travel date", <input {...common("date")} type="date" min={today} />)}
        {field("guests", "Guests", <input {...common("guests")} type="number" min="1" max="20" step="1" />)}
      </div>
      {field("message", "Message", <textarea {...common("message")} rows="4" maxLength="500" />)}
      <button className="btn" type="submit" disabled={busy}>Send inquiry</button>
    </form>
  );
}