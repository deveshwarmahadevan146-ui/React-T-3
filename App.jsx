import { useState } from "react";
import "./App.css";

function App() {

  const [products] = useState([
    { id: 1, name: "Laptop" },
    { id: 2, name: "Mobile" },
    { id: 3, name: "Headphones" },
    { id: 4, name: "Keyboard" }
  ]);

  const [layout, setLayout] = useState("grid");
  const [filter, setFilter] = useState("");
  const [hovered, setHovered] = useState(null);

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div>
      <h1>Product List</h1>

      {/* Filter Input */}
      <input
        type="text"
        placeholder="Search product..."
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      />

      {/* Toggle Layout */}
      <button onClick={() => setLayout(layout === "grid" ? "list" : "grid")}>
        Toggle Layout
      </button>

      {/* Conditional Rendering */}
      {filteredProducts.length === 0 ? (
        <p>No products available</p>
      ) : (
        <div className={layout === "grid" ? "grid" : "list"}>
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className={hovered === product.id ? "item hover" : "item"}
              onMouseEnter={() => setHovered(product.id)}
              onMouseLeave={() => setHovered(null)}
            >
              {product.name}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;