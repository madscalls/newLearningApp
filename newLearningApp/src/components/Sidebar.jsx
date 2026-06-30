import "./Sidebar.css";
import star from "../../src/assets/star.png";

function Sidebar({ items, active, onSelect }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">Product</div>
      <nav className="sidebar-nav">
        {items.map((item) => (
          <button
            key={item.id}
            className={
              "sidebar-link" +
              (active === item.id ? " sidebar-link-active" : "")
            }
            onClick={() => onSelect(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>
      <img src={star} alt="star" className="star sidebar__star-1" />
      <img src={star} alt="star" className="star sidebar__star-2" />
      <img src={star} alt="star" className="star sidebar__star-3" />
      <img src={star} alt="star" className="star sidebar__star-4" />
      <img src={star} alt="star" className="star sidebar__star-5" />
    </aside>
  );
}

export default Sidebar;
