import { useState } from "react";
import Sidebar from "./components/Sidebar";
import "./App.css";
import Nav from "./components/Nav";

const NAV_ITEMS = [
  { id: "overview", label: "Overview" },
  { id: "features", label: "Features" },
  { id: "pricing", label: "Pricing" },
  { id: "settings", label: "Settings" },
];

function App() {
  const [active, setActive] = useState("overview");

  return (
    <div className="app">
      <Sidebar items={NAV_ITEMS} active={active} onSelect={setActive} />

      <main className="content">
        <h1 className="content-title">
          {NAV_ITEMS.find((item) => item.id === active)?.label}
        </h1>
        <p className="content-text">
          <h5 className="content__title">Little Minds, Big results</h5>
        </p>
      </main>
      <Nav />
    </div>
  );
}

export default App;
