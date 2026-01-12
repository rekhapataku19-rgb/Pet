import grooming from "../assets/Pet Grooming.jpg";
import walking from "../assets/Dog Walking.jpg";
import vet from "../assets/Veterinary care.jpg";
import boarding from "../assets/Pet Boarding.jpg";
import food from "../assets/Pet Food & Nutrition.jpg";
import training from "../assets/Training Sessions.jpg";
import"./Services.css";

const services = [
  {
    title: "Pet Grooming",
    img: grooming,
    text: "From baths to nail clipping, we make your pet shine."
  },
  {
    title: "Dog Walking",
    img: walking,
    text: "Energizing walks that keep your pet active."
  },
  {
    title: "Veterinary Care",
    img: vet,
    text: "Professional checkups and emergency care."
  },
  {
    title: "Pet Boarding",
    img: boarding,
    text: "Comfortable and safe overnight stays."
  },
  {
    title: "Pet Food & Nutrition",
    img: food,
    text: "High-quality food and expert diet plans."
  },
  {
    title: "Training Sessions",
    img: training,
    text: "Fun and effective training programs."
  }
];

const Services = () => {
  return (
    <section className="services" id="services">
      <h2>Our Services</h2>

      <div className="service-grid">
        {services.map((s, i) => (
          <div className="card" key={i}>
            <img src={s.img} alt={s.title} />
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
