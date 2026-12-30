import navigation from "../../data/navigation";
import "./Navbar.scss";

function Navbar() {
  return (
    <header className="navbar">
      <a href="#home" className="navbar__logo">
        viiisu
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

      <span className="navbar__info">PHOTOGRAPHY</span>
    </header>
  );
}

export default Navbar;