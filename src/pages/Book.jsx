import { useState } from "react";
import { departments } from "../data.js";

const empty = {
  name: "",
  phone: "",
  department: "general",
  date: "",
  symptoms: "",
};

export default function Book() {
  const [form, setForm] = useState(empty);
  const [done, setDone] = useState(null);

  function update(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  function submit(e) {
    e.preventDefault();
    const request = { ...form, id: crypto.randomUUID(), createdAt: new Date().toISOString() };
    const existing = JSON.parse(localStorage.getItem("haven-appointments") || "[]");
    localStorage.setItem("haven-appointments", JSON.stringify([request, ...existing]));
    setDone(request);
    setForm(empty);
  }

  if (done) {
    return (
      <section className="section narrow">
        <div className="toast-card">
          <p className="eyebrow">Request received</p>
          <h1>You’re on the list, {done.name.split(" ")[0]}.</h1>
          <p>
            This demo stores your request in this browser only. A real hospital would
            confirm by phone. Preferred date: <strong>{done.date}</strong> ·{" "}
            {departments.find((d) => d.id === done.department)?.name}.
          </p>
          <button type="button" className="btn" onClick={() => setDone(null)}>
            Book another visit
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="section narrow">
      <div className="section-head">
        <h1>Book an appointment</h1>
        <p>No account needed. We’ll keep this request on your device for the demo.</p>
      </div>
      <form className="form" onSubmit={submit}>
        <label>
          Full name
          <input name="name" value={form.name} onChange={update} required autoComplete="name" />
        </label>
        <label>
          Phone
          <input
            name="phone"
            value={form.phone}
            onChange={update}
            required
            type="tel"
            autoComplete="tel"
          />
        </label>
        <label>
          Department
          <select name="department" value={form.department} onChange={update}>
            {departments.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Preferred date
          <input name="date" value={form.date} onChange={update} required type="date" />
        </label>
        <label className="full">
          Symptoms or notes
          <textarea
            name="symptoms"
            value={form.symptoms}
            onChange={update}
            required
            rows={4}
            placeholder="A short description helps the clinic prepare."
          />
        </label>
        <button type="submit" className="btn">
          Submit request
        </button>
      </form>
    </section>
  );
}
