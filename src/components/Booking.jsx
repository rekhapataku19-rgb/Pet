
import "./Booking.css"
git initconst Booking = () => {
  return (
    <section className="booking" id="book">
      <div className="booking-card">
        <h2>Book Your Pet’s Care 🐾</h2>
        <p>Premium care for your lovely pet</p>

        <form className="booking-form">
          <input type="text" placeholder="Your Name" required />
          <input type="text" placeholder="Pet's Name" required />

          <select required>
            <option value="">Select Service</option>
            <option>Pet Grooming</option>
            <option>Dog Walking</option>
            <option>Vet Visit</option>
            <option>Pet Training</option>
          </select>

          <input type="date" required />

          <button type="submit">Book Now</button>
        </form>
      </div>
    </section>
  );
};

export default Booking;
