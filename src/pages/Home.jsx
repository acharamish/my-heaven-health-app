import { Link } from "react-router-dom";
import { departments, HOSPITAL } from "../data.js";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Community hospital · Riverside</p>
          <h1>
            Care that feels
            <span> calm and close.</span>
          </h1>
          <p className="lede">
            {HOSPITAL.name} brings specialists and same-day clinics together in one
            quiet, modern campus. Book a visit in minutes — no account required.
          </p>
          <div className="hero-actions">
            <Link to="/book" className="btn">
              Book Appointment
            </Link>
            <Link to="/doctors" className="btn btn-ghost">
              Meet our doctors
            </Link>
          </div>
        </div>
        <div className="hero-card" aria-hidden="true">
          <div className="pulse" />
          <p className="hero-stat">
            <strong>24/7</strong>
            Emergency coverage
          </p>
          <p className="hero-stat">
            <strong>5</strong>
            Core departments
          </p>
          <p className="hero-stat">
            <strong>Same day</strong>
            Clinic slots
          </p>
        </div>
      </section>

      <section className="section" id="about">
        <div className="section-head">
          <h2>About Haven</h2>
          <p>
            We designed this campus around quieter waiting rooms, clear wayfinding,
            and doctors who have time to listen. This public demo has no logins and
            stores appointment requests only in your browser.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h2>Departments</h2>
          <p>Choose a specialty or start with General Medicine if you are unsure.</p>
        </div>
        <div className="grid cards-5">
          {departments.map((d) => (
            <article key={d.id} className="card">
              <span className="dept-icon">{d.icon}</span>
              <h3>{d.name}</h3>
              <p>{d.blurb}</p>
              <Link to="/book" className="text-link">
                Book this clinic →
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
