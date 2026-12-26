
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import cars from "../data/cars";

export default function Home() {
  const navigate = useNavigate();
  const [location, setLocation] = useState("Cairo");
  const [pickup, setPickup] = useState("");
  const [returnDate, setReturnDate] = useState("");

  function searchCars(e) {
    e.preventDefault();

    if (!pickup || !returnDate) {
      alert("Please select your rental dates.");
      return;
    }

    if (returnDate <= pickup) {
      alert("Return date must be after pickup date.");
      return;
    }

    navigate(
      `/cars?location=${encodeURIComponent(location)}&pickup=${pickup}&return=${returnDate}`
    );
  }

  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">EXPLORE EGYPT YOUR WAY</span>
          <h1>Find Your Perfect Ride.</h1>
          <p>
            Discover the freedom of the road with affordable,
            reliable and premium car rentals across Egypt.
          </p>

          <Link to="/cars" className="primary-button">
            Explore Cars →
          </Link>
        </div>
      </section>

      <section className="search-section">
        <form className="search-box" onSubmit={searchCars}>
          <div className="field">
            <label>Pickup Location</label>
            <select
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            >
              <option>Cairo</option>
              <option>Giza</option>
              <option>Alexandria</option>
              <option>Hurghada</option>
              <option>Sharm El Sheikh</option>
            </select>
          </div>

          <div className="field">
            <label>Pickup Date</label>
            <input
              type="date"
              value={pickup}
              min={new Date().toISOString().split("T")[0]}
              onChange={(e) => setPickup(e.target.value)}
              required
            />
          </div>

          <div className="field">
            <label>Return Date</label>
            <input
              type="date"
              value={returnDate}
              min={pickup || new Date().toISOString().split("T")[0]}
              onChange={(e) => setReturnDate(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="primary-button">
            Search Cars
          </button>
        </form>
      </section>

      <section className="section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">OUR FLEET</span>
            <h2>Featured Vehicles</h2>
            <p>Choose the perfect vehicle for your journey.</p>
          </div>
          <Link to="/cars" className="text-link">View All Cars →</Link>
        </div>

        <div className="cars-grid">
          {cars.slice(0, 3).map((car) => (
            <article className="car-card" key={car.id}>
              <img src={car.image} alt={car.name} />
              <div className="car-info">
                <span className="car-category">{car.category}</span>
                <h3>{car.name}</h3>
                <p>{car.year} · {car.transmission} · {car.seats} Seats</p>
                <div className="car-bottom">
                  <strong>{car.price.toLocaleString("en-EG")} EGP <small>/ day</small></strong>
                  <Link to={`/cars/${car.id}`} className="small-button">
                    Details
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="why-section">
        <span className="eyebrow">WHY DRIVE EGYPT?</span>
        <h2>Rent Smarter. Travel Better.</h2>
        <div className="features-grid">
          <div><span>🚘</span><h3>Premium Fleet</h3><p>Cars for every budget and occasion.</p></div>
          <div><span>💰</span><h3>Clear Pricing</h3><p>Know the daily rental price upfront.</p></div>
          <div><span>📍</span><h3>Multiple Locations</h3><p>Explore destinations across Egypt.</p></div>
        </div>
      </section>
    </>
  );
}
