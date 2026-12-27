import React from "react";
import "./App.css";

function App() {
  return (
    <div className="app">
      <header>
        <h1>Flipkart</h1>
        <p>Explore Plus ✨</p>
      </header>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search for products..."
        />
        <button>Search</button>
      </div>

      <section className="categories">
        <h2>Shop by Category</h2>
        <p>Mobiles | Fashion | Electronics | Home</p>
      </section>

      <section className="products">
        <h2>Welcome to Flipkart Shopping</h2>
        <p>Discover amazing products and offers!</p>
        <button>Shop Now</button>
      </section>
    </div>
  );
}

export default App;