import "./Nav.css";

const LINKS = [
  { id: "home", label: "Curriculum", href: "#home" },
  { id: "about", label: "Platforms", href: "#about" },
  { id: "products", label: "Products", href: "#products" },
];

function Nav() {
  return (
    <nav className="nav">
      <ul className="nav-list">
        {LINKS.map((link) => (
          <li key={link.id}>
            <a href={link.href} className="nav-link">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
      <div className="nav__call-container">
        <button className="nav__call-btn">
          <span class="shadow"></span>
          <span class="edge"></span>
          <span class="front text"> Click me</span>
        </button>
      </div>
    </nav>
  );
}

export default Nav;
