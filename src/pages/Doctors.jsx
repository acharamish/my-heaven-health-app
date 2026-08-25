import { Link } from "react-router-dom";
import { doctors } from "../data.js";

export default function Doctors() {
  return (
    <section className="section">
      <div className="section-head">
        <h1>Our doctors</h1>
        <p>A compact specialist team across five clinics. Availability shown is demo data.</p>
      </div>
      <div className="grid cards-3">
        {doctors.map((doc) => (
          <article key={doc.id} className="card doctor">
            <div className="avatar" style={{ background: doc.tone }} aria-hidden="true">
              {doc.initials}
            </div>
            {doc.available ? (
              <span className="badge">Available today</span>
            ) : (
              <span className="badge badge-muted">Next clinic tomorrow</span>
            )}
            <h3>{doc.name}</h3>
            <p>{doc.specialty}</p>
            <Link to="/book" className="btn btn-sm btn-ghost">
              Book with this clinic
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
