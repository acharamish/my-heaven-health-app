import { HOSPITAL } from "../data.js";

export default function Contact() {
  return (
    <section className="section">
      <div className="section-head">
        <h1>Contact & emergency</h1>
        <p>If this is a medical emergency, call local emergency services first.</p>
      </div>
      <div className="grid cards-3">
        <article className="card emergency">
          <p className="eyebrow">Emergency</p>
          <h2>{HOSPITAL.emergency}</h2>
          <p>Ambulance and ER triage. Do not use the chatbot for life-threatening symptoms.</p>
        </article>
        <article className="card">
          <p className="eyebrow">Main desk</p>
          <h2>{HOSPITAL.phone}</h2>
          <p>{HOSPITAL.hours}</p>
        </article>
        <article className="card">
          <p className="eyebrow">Campus</p>
          <h2>Visit us</h2>
          <p>{HOSPITAL.address}</p>
        </article>
      </div>
      <div className="map" role="img" aria-label="Map placeholder for Haven Health campus">
        <div>
          <strong>Map preview</strong>
          <p>{HOSPITAL.address}</p>
          <p className="muted">Static placeholder — no mapping API in this demo.</p>
        </div>
      </div>
    </section>
  );
}
