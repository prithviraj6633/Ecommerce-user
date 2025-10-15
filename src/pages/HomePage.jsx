import React, { useState } from "react";

const HomePage = ({ addToCart, cart }) => {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");
  const [selectedBrands, setSelectedBrands] = useState([]);

  const products = [
    { id: 1, name: "Wireless Headphones", brand: "Sony", price: 1999, image: "https://via.placeholder.com/250x200" },
    { id: 2, name: "Smart Watch", brand: "Apple", price: 29999, image: "https://via.placeholder.com/250x200" },
    { id: 3, name: "Running Shoes", brand: "Nike", price: 4999, image: "https://via.placeholder.com/250x200" },
    { id: 4, name: "Gaming Laptop", brand: "Asus", price: 85999, image: "https://via.placeholder.com/250x200" },
  ];

  const brands = [...new Set(products.map(p => p.brand))];

  const toggleBrand = (brand) => {
    if (selectedBrands.includes(brand)) {
      setSelectedBrands(selectedBrands.filter(b => b !== brand));
    } else {
      setSelectedBrands([...selectedBrands, brand]);
    }
  };

  const clearFilters = () => {
    setSelectedBrands([]);
    setSearch("");
  };

  const filteredProducts = products
    .filter(p => p.name.toLowerCase().includes(search.toLowerCase()))
    .filter(p => selectedBrands.length === 0 || selectedBrands.includes(p.brand))
    .sort((a, b) => {
      if (sort === "low") return a.price - b.price;
      if (sort === "high") return b.price - a.price;
      if (sort === "new") return b.id - a.id;
      return 0;
    });

  return (
    <div className="container mt-4">
      {/* Hero Banner */}
      <div className="bg-light p-5 text-center rounded-3 shadow-sm mb-4">
        <h2 className="fw-bold mb-2">
          Welcome to <span className="text-primary">ShopVerse</span>
        </h2>
        <p className="text-muted mb-3">
          Discover top products and your favorite brands — all in one place!
        </p>
        <button className="btn btn-primary px-4">Shop Now</button>
      </div>

      {/* Search & Sort */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div className="input-group w-50">
          <input
            type="text"
            className="form-control"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div>
          <select
            className="form-select"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            style={{ width: "180px" }}
          >
            <option value="">Sort by</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="new">Newest First</option>
          </select>
        </div>
      </div>

      <div className="row">
        {/* Sidebar Filters */}
        <div className="col-md-3 mb-4">
          <div className="card p-3 shadow-sm">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <h5 className="mb-0">Filter By Brand</h5>
              <button className="btn btn-sm btn-outline-secondary" onClick={clearFilters}>
                Clear Filters
              </button>
            </div>
            <hr />
            {brands.map((brand) => (
              <div key={brand} className="form-check">
                <input
                  className="form-check-input"
                  type="checkbox"
                  value={brand}
                  checked={selectedBrands.includes(brand)}
                  onChange={() => toggleBrand(brand)}
                />
                <label className="form-check-label">{brand}</label>
              </div>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="col-md-9">
          <div className="row g-4">
            {filteredProducts.map((item) => (
              <div key={item.id} className="col-md-4 col-sm-6">
                <div className="card h-100 border-0 shadow-sm product-card">
                  <img
                    src={item.image}
                    className="card-img-top"
                    alt={item.name}
                    style={{ height: "200px", objectFit: "cover" }}
                  />
                  <div className="card-body text-center">
                    <h6 className="fw-bold">{item.name}</h6>
                    <p className="text-muted small mb-1">{item.brand}</p>
                    <p className="fw-semibold text-primary mb-2">₹{item.price}</p>
                    <button
                      className="btn btn-sm btn-outline-primary w-100"
                      onClick={() => addToCart(item)} // ✅ uses global addToCart
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
            {filteredProducts.length === 0 && (
              <div className="col-12">
                <p className="text-center text-muted">No products found.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
