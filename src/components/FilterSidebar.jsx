import React from "react";
import { ListGroup, Button } from "react-bootstrap";

function FilterSidebar({ categories, brands, setFilter }) {
  return (
    <div>
      <h5>Filter by Category</h5>
      <ul className="list-group mb-3">
        {Array.isArray(categories) &&
          categories.map(cat => (
            <li
              key={cat.id || cat._id}
              className="list-group-item list-group-item-action"
              onClick={() => setFilter({ type: "category", id: cat.id || cat._id })}
            >
              {cat.name}
            </li>
          ))}
      </ul>

      <h5>Filter by Brand</h5>
      <ul className="list-group mb-3">
        {Array.isArray(brands) &&
          brands.map(brand => (
            <li
              key={brand.id || brand._id}
              className="list-group-item list-group-item-action"
              onClick={() => setFilter({ type: "brand", id: brand.id || brand._id })}
            >
              {brand.name}
            </li>
          ))}
      </ul>

      <button className="btn btn-secondary" onClick={() => setFilter(null)}>
        Clear Filters
      </button>
    </div>
  );
}


export default FilterSidebar;
