import navigation from "../../data/navigation";
import "./Navbar.scss";


import logo from "../../assets/images/logo/isotipo v negro.png";

function Navbar() {
  return (
    <header className="navbar">

    <a href="/#home" className="navbar__logo">
        <img src={logo} alt="viiisu logo" />
    </a>



      <nav className="navbar__navigation" aria-label="Main navigation">
        {navigation.map((item, index) => (
          <a
            key={item.href}
            href={item.href}
            className={`navbar__link ${
              index === 0 ? "navbar__link--active" : ""
            }`}
          >
            <span className="navbar__indicator" />
            <span>{item.label}</span>
          </a>
        ))}
      </nav>

      {/* <span className="navbar__info">Albert P. C</span> */}
    </header>
  );
}

export default Navbar;