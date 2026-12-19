
import { useState } from "react";
import "./Recommendations.css";
import {
  getRecommendations,
  isApiConfigured,
} from "../services/recommendationService";

const mockProducts = [
  {
    productId: "P24718",
    name: "Premium Home Decor",
    category: "Home",
    subcategory: "Decor",
    brand: "Boat",
    price: 6302.25,
    finalPrice: 6302.25,
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=600",
  },
  {
    productId: "P18342",
    name: "Wireless Headphones",
    category: "Electronics",
    subcategory: "Audio",
    brand: "Sony",
    price: 4500,
    finalPrice: 3200,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
  },
  {
    productId: "P35210",
    name: "Classic Wrist Watch",
    category: "Fashion",
    subcategory: "Accessories",
    brand: "Casio",
    price: 2800,
    finalPrice: 2400,
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
  },
  {
    productId: "P41925",
    name: "Running Sneakers",
    category: "Fashion",
    subcategory: "Shoes",
    brand: "Nike",
    price: 3900,
    finalPrice: 3500,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
  },
];

function Recommendations() {
  const [customerId, setCustomerId] = useState("");
  const [products, setProducts] = useState([]);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [demoMode, setDemoMode] = useState(false);

  async function handleSearch(e) {
    e.preventDefault();

    const enteredId = customerId.trim();

    if (!enteredId) {
      setError("Please enter a Customer ID first.");
      setProducts([]);
      setSearched(false);
      return;
    }

    setError("");
    setLoading(true);
    setSearched(false);
    setProducts([]);

    try {
      if (isApiConfigured()) {
        const result = await getRecommendations(enteredId);

        const formattedProducts = result.map((product) => ({
          ...product,
          name: product.name || product.productName || product.productId,
          image: product.imageUrl || product.image || "",
        }));

        setProducts(formattedProducts);
        setDemoMode(false);
      } else {
        await new Promise((resolve) => setTimeout(resolve, 600));

        setProducts(mockProducts);
        setDemoMode(true);
      }

      setSearched(true);
    } catch (err) {
      setError(
        err.message || "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="recommendations-page">
      <div className="recommendations-heading">
        <div>
          <span className="recommendations-label">
            PERSONALIZED SHOPPING
          </span>
          <h1>Product Recommendations</h1>
          <p>
            Discover products selected for each customer.
          </p>
        </div>
      </div>

      <section className="recommendation-search-card">
        <h2>Find Your Recommendations</h2>
        <p>Enter a Customer ID to discover personalized products.</p>

        <form onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Enter Customer ID"
            value={customerId}
            onChange={(e) => {
              setCustomerId(e.target.value);
              setError("");
            }}
          />

          <button type="submit" disabled={loading}>
            {loading ? "Loading..." : "Get Recommendations"}
          </button>
        </form>

        {error && (
          <p className="recommendation-error" role="alert">
            {error}
          </p>
        )}
      </section>

      {loading && (
        <div className="recommendations-empty">
          <h2>Finding the Best Products...</h2>
          <p>Please wait while we prepare recommendations.</p>
        </div>
      )}

      {!loading && searched && products.length > 0 && (
        <section className="recommended-products-section">
          <div className="recommended-products-heading">
            <div>
              <h2>Recommended Products</h2>
              <p>Suggestions for Customer: {customerId.trim()}</p>
              {demoMode && (
                <small>Demo data — real API is not connected yet.</small>
              )}
            </div>

            <span>{products.length} Products</span>
          </div>

          <div className="recommended-products-grid">
            {products.map((product) => (
              <article
                className="recommendation-product-card"
                key={product.productId}
              >
                <div className="recommendation-product-image">
                  {product.image ? (
                    <img src={product.image} alt={product.name} />
                  ) : (
                    <div className="image-unavailable">
                      Product image unavailable
                    </div>
                  )}

                  <span>Recommended</span>
                </div>

                <div className="recommendation-product-info">
                  <span className="recommendation-category">
                    {product.category || "Category unavailable"}
                    {product.subcategory
                      ? ` / ${product.subcategory}`
                      : ""}
                  </span>

                  <h3>{product.name || product.productId}</h3>

                  <p className="recommendation-brand">
                    Brand: {product.brand || "Not available"}
                  </p>

                  <div className="recommendation-rating">
                    ★ {product.rating ?? "Not rated"}
                  </div>

                  <div className="recommendation-prices">
                    <strong>
                      {product.finalPrice != null
                        ? `$${Number(product.finalPrice).toLocaleString("en-US")}`
                        : "Price unavailable"}
                    </strong>

                    {product.price != null &&
                      product.finalPrice != null &&
                      Number(product.price) > Number(product.finalPrice) && (
                        <del>
                          ${Number(product.price).toLocaleString("en-US")}
                        </del>
                      )}
                  </div>

                  <small>Product ID: {product.productId}</small>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {!loading && searched && products.length === 0 && !error && (
        <div className="recommendations-empty">
          <h2>No Recommendations Found</h2>
          <p>We couldn't find products for this customer.</p>
        </div>
      )}

      {!loading && !searched && (
        <div className="recommendations-empty">
          <h2>Personalized for You</h2>
          <p>
            Enter a Customer ID to see recommended products.
          </p>
        </div>
      )}
    </main>
  );
}

export default Recommendations;
