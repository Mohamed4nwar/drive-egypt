
import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import cars from "../data/cars";

export default function Cars() {
  const [params] = useSearchParams();
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [transmission, setTransmission] = useState("All");

  const location = params.get("location") || "All";

  const filteredCars = useMemo(() => {
    return cars.filter((car) => {
      const matchesCategory =
        category === "All" || car.category === category;

      const matchesSearch =
        car.name.toLowerCase().includes(search.toLowerCase());

      const matchesTransmission =
        transmission === "All" || car.transmission === transmission;

      const matchesLocation =
        location === "All" || car.location === location;

      return matchesCategory && matchesSearch &&
        matchesTransmission && matchesLocation;
    });
  }, [category, search, transmission, location]);

  return (
    <section className="section page-section">
      <span className="eyebrow">OUR COLLECTION</span>
      <h1>Find Your Perfect Car</h1>
      <p>Explore our selection of vehicles available for rent in Egypt.</p>

      <div className="filters">
        <input
          type="search"
          placeholder="Search car name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option>All</option>
          <option>Sedan</option>
          <option>SUV</option>
          <option>Luxury</option>
          <option>Economy</option>
        </select>

        <select
          value={transmission}
          onChange={(e) => setTransmission(e.target.value)}
        >
          <option>All</option>
          <option>Automatic</option>
          <option>Manual</option>
        </select>
      </div>

      <p className="results-count">
        {filteredCars.length} vehicles found
        {location !== "All" ? ` in ${location}` : ""}
      </p>

      <div className="cars-grid">
        {filteredCars.map((car) => (
          <article className="car-card" key={car.id}>
            <img src={car.image} alt={car.name} />
            <div className="car-info">
              <span className="car-category">{car.category}</span>
              <h3>{car.name}</h3>
              <p>{car.year} · {car.transmission} · {car.seats} Seats</p>
              <div className="car-bottom">
                <strong>{car.price.toLocaleString("en-EG")} EGP <small>/ day</small></strong>
                <Link to={`/cars/${car.id}`} className="small-button">
                  View Details
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      {filteredCars.length === 0 && (
        <div className="empty-state">
          <h3>No cars found</h3>
          <p>Try changing your search or filters.</p>
        </div>
      )}
    </section>
  );
}
