
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import cars from "../data/cars";

export default function Booking() {
  const [params] = useSearchParams();
  const selectedCar = cars.find(
    (car) => car.id === Number(params.get("car"))
  );

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    location: selectedCar?.location || "Cairo",
    pickup: "",
    returnDate: ""
  });

  const [success, setSuccess] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (form.returnDate <= form.pickup) {
      alert("Return date must be after pickup date.");
      return;
    }

    setSuccess(true);
  }

  if (success) {
    return (
      <section className="section page-section confirmation">
        <span className="success-icon">✓</span>
        <h1>Booking Request Received!</h1>
        <p>
          Thank you, {form.name}. Your demo booking request
          has been submitted successfully.
        </p>
        <p>Our team would contact you to confirm availability.</p>
        <p className="muted">This is a front-end demonstration, not a real booking.</p>
        <button className="primary-button" onClick={() => setSuccess(false)}>
          Make Another Booking
        </button>
      </section>
    );
  }

  return (
    <section className="section page-section">
      <span className="eyebrow">RESERVE YOUR RIDE</span>
      <h1>Book Your Car</h1>
      <p>Complete your information to request a rental.</p>

      <form className="booking-form" onSubmit={handleSubmit}>
        {selectedCar && (
          <div className="selected-car">
            <img src={selectedCar.image} alt={selectedCar.name} />
            <div>
              <strong>{selectedCar.name}</strong>
              <p>{selectedCar.price.toLocaleString("en-EG")} EGP / day</p>
            </div>
          </div>
        )}

        <div className="form-grid">
          <div className="field">
            <label>Full Name</label>
            <input name="name" value={form.name} onChange={handleChange}
              placeholder="Your full name" required />
          </div>

          <div className="field">
            <label>Email Address</label>
            <input name="email" type="email" value={form.email}
              onChange={handleChange} placeholder="you@example.com" required />
          </div>

          <div className="field">
            <label>Phone Number</label>
            <input name="phone" type="tel" value={form.phone}
              onChange={handleChange} placeholder="+20 100 000 0000"
              pattern="(\+20|0020|0)?1[0125][0-9]{8}"
              title="Enter a valid Egyptian mobile number" required />
          </div>

          <div className="field">
            <label>Pickup Location</label>
            <select name="location" value={form.location} onChange={handleChange}>
              <option>Cairo</option>
              <option>Giza</option>
              <option>Alexandria</option>
              <option>Hurghada</option>
              <option>Sharm El Sheikh</option>
            </select>
          </div>

          <div className="field">
            <label>Pickup Date</label>
            <input type="date" name="pickup" value={form.pickup}
              min={new Date().toISOString().split("T")[0]}
              onChange={handleChange} required />
          </div>

          <div className="field">
            <label>Return Date</label>
            <input type="date" name="returnDate" value={form.returnDate}
              min={form.pickup || new Date().toISOString().split("T")[0]}
              onChange={handleChange} required />
          </div>
        </div>

        <button className="primary-button full-button" type="submit">
          Submit Booking Request
        </button>
      </form>
    </section>
  );
}
