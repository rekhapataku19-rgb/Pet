const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <h2 className="logo">PetCare+</h2>

        <ul className="nav-links">
          {/* 🤖 AI HELP – FIRST */}
          <li><a href="#ai">🤖 AI Help</a></li>

          <li><a href="#home">Home</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#book">Book Now</a></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
