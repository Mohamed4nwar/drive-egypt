
import { Link, useParams } from "react-router-dom";
import cars from "../data/cars";

export default function CarDetails() {
  const { id } = useParams();
  const car = cars.find((item) => item.id === Number(id));

  if (!car) {
    return (
      <section className="section page-section empty-state">
        <h1>Car Not Found</h1>
        <Link to="/cars" className="primary-button">Browse Cars</Link>
      </section>
    );
  }

  return (
    <section className="section page-section">
      <Link to="/cars" className="text-link">← Back to Cars</Link>

      <div className="details-layout">
        <img className="details-image" src={car.image} alt={car.name} />

        <div className="details-info">
          <span className="eyebrow">{car.category}</span>
          <h1>{car.name}</h1>
          <p>{car.description}</p>

          <h2>
            {car.price.toLocaleString("en-EG")} EGP
            <small> / day</small>
          </h2>

          <div className="spec-grid">
            <div><span>Year</span><strong>{car.year}</strong></div>
            <div><span>Transmission</span><strong>{car.transmission}</strong></div>
            <div><span>Fuel</span><strong>{car.fuel}</strong></div>
            <div><span>Seats</span><strong>{car.seats}</strong></div>
            <div><span>Location</span><strong>{car.location}</strong></div>
          </div>

          <Link
            to={`/booking?car=${car.id}`}
            className="primary-button full-button"
          >
            Book This Car
          </Link>
        </div>
      </div>
    </section>
  );
}
