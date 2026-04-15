import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import AppContext from "../Context/Context";


const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Nunito:wght@400;500;600&display=swap');

  .gs-home {
    min-height: 100vh;
    background-color: #f5f0e8;
    background-image: 
      radial-gradient(circle at 20% 20%, rgba(139,115,85,0.07) 0%, transparent 50%),
      radial-gradient(circle at 80% 80%, rgba(107,114,63,0.07) 0%, transparent 50%);
    font-family: 'Nunito', sans-serif;
    padding-top: 80px;
  }

  .gs-banner {
    text-align: center;
    padding: 2.5rem 1rem 1.5rem;
    position: relative;
  }

  .gs-banner::after {
    content: '';
    display: block;
    width: 80px;
    height: 3px;
    background: linear-gradient(90deg, #8b7355, #6b723f);
    margin: 1rem auto 0;
    border-radius: 2px;
  }

  .gs-banner h1 {
    font-family: 'Playfair Display', serif;
    font-size: 2.4rem;
    color: #3d2f1f;
    margin: 0 0 0.4rem;
    letter-spacing: -0.5px;
  }

  .gs-banner h1 span {
    font-style: italic;
    color: #8b7355;
  }

  .gs-banner p {
    color: #7a6a55;
    font-size: 1rem;
    margin: 0;
    font-weight: 500;
  }

  .gs-tag {
    display: inline-block;
    background: #6b723f;
    color: #f5f0e8;
    font-family: 'Playfair Display', serif;
    font-size: 0.7rem;
    letter-spacing: 2px;
    text-transform: uppercase;
    padding: 4px 12px;
    border-radius: 2px;
    margin-bottom: 0.8rem;
  }

  .gs-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
    gap: 24px;
    padding: 20px 28px 40px;
    max-width: 1400px;
    margin: 0 auto;
  }

  .gs-card {
    background: #fffdf7;
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 2px 8px rgba(61,47,31,0.08);
    border: 1px solid #e8e0d0;
    transition: transform 0.25s ease, box-shadow 0.25s ease;
    display: flex;
    flex-direction: column;
    position: relative;
  }

  .gs-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 24px rgba(61,47,31,0.14);
  }

  .gs-card.unavailable {
    opacity: 0.7;
    filter: grayscale(30%);
  }

  .gs-sold-badge {
    position: absolute;
    top: 12px;
    right: 12px;
    background: #c0392b;
    color: white;
    font-size: 0.65rem;
    font-weight: 700;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    padding: 3px 10px;
    border-radius: 20px;
    z-index: 2;
    font-family: 'Nunito', sans-serif;
  }

  .gs-card-img-wrap {
    width: 100%;
    height: 170px;
    overflow: hidden;
    background: #f0ebe0;
    position: relative;
  }

  .gs-card-img-wrap img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.4s ease;
  }

  .gs-card:hover .gs-card-img-wrap img {
    transform: scale(1.05);
  }

  .gs-card-body {
    padding: 14px 16px 16px;
    display: flex;
    flex-direction: column;
    flex-grow: 1;
    gap: 6px;
  }

  .gs-card-brand {
    font-size: 0.72rem;
    color: #9e8a6e;
    text-transform: uppercase;
    letter-spacing: 1.2px;
    font-weight: 600;
  }

  .gs-card-name {
    font-family: 'Playfair Display', serif;
    font-size: 1.05rem;
    color: #3d2f1f;
    font-weight: 700;
    line-height: 1.3;
    margin: 0;
  }

  .gs-divider {
    height: 1px;
    background: linear-gradient(90deg, #e8e0d0, transparent);
    margin: 6px 0;
  }

  .gs-card-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: auto;
  }

  .gs-price {
    font-family: 'Playfair Display', serif;
    font-size: 1.2rem;
    color: #6b723f;
    font-weight: 700;
  }

  .gs-btn {
    background: #8b7355;
    color: #fffdf7;
    border: none;
    border-radius: 20px;
    padding: 7px 16px;
    font-size: 0.78rem;
    font-weight: 700;
    font-family: 'Nunito', sans-serif;
    letter-spacing: 0.5px;
    cursor: pointer;
    transition: background 0.2s ease, transform 0.15s ease;
  }

  .gs-btn:hover:not(:disabled) {
    background: #6b723f;
    transform: scale(1.04);
  }

  .gs-btn:disabled {
    background: #c4b99e;
    cursor: not-allowed;
    color: #f5f0e8;
  }

  .gs-empty {
    grid-column: 1 / -1;
    text-align: center;
    padding: 5rem 2rem;
    color: #9e8a6e;
  }

  .gs-empty-icon {
    font-size: 3rem;
    margin-bottom: 1rem;
    display: block;
  }

  .gs-empty h2 {
    font-family: 'Playfair Display', serif;
    font-size: 1.6rem;
    color: #7a6a55;
    font-weight: 400;
    font-style: italic;
  }

  .gs-error {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-height: 60vh;
    color: #9e8a6e;
    gap: 1rem;
  }

  .gs-error p {
    font-family: 'Playfair Display', serif;
    font-style: italic;
    font-size: 1.2rem;
    color: #7a6a55;
  }
`;

const Home = ({ selectedCategory }) => {
  const { data, isError, addToCart, refreshData } = useContext(AppContext);
  const [products, setProducts] = useState([]);
  const [isDataFetched, setIsDataFetched] = useState(false);

  useEffect(() => {
    if (!isDataFetched) {
      refreshData();
      setIsDataFetched(true);
    }
  }, [refreshData, isDataFetched]);

  useEffect(() => {
    if (data && data.length > 0) {
      const fetchImagesAndUpdateProducts = async () => {
        const updatedProducts = await Promise.all(
          data.map(async (product) => {
            try {
              const response = await axios.get(
                `http://localhost:8080/api/products/${product.id}/image`,
                { responseType: "blob" }
              );
              const imageUrl = URL.createObjectURL(response.data);
              return { ...product, imageUrl };
            } catch (error) {
              console.error("Error fetching image for product ID:", product.id, error);
              return { ...product, imageUrl: null };
            }
          })
        );
        setProducts(updatedProducts);
      };
      fetchImagesAndUpdateProducts();
    }
  }, [data]);

  const filteredProducts = selectedCategory
    ? products.filter((product) => product.category === selectedCategory)
    : products;

  if (isError) {
    return (
      <div className="gs-error">
        <style>{styles}</style>
        <p>Can't reach the sale right now…</p>
      </div>
    );
  }

  return (
    <div className="gs-home">
      <style>{styles}</style>

      <div className="gs-banner">
        <span className="gs-tag">Everything must go</span>
        <p>Preloved items looking for a new home 🏡</p>
      </div>

      <div className="gs-grid">
        {filteredProducts.length === 0 ? (
          <div className="gs-empty">
            <span className="gs-empty-icon">🪴</span>
            <h2>Nothing here yet — check back soon!</h2>
          </div>
        ) : (
          filteredProducts.map((product) => {
            const { id, brand, name, price, productAvailable, imageUrl } = product;
            return (
              <div
                key={id}
                className={`gs-card ${!productAvailable ? "unavailable" : ""}`}
              >
                {!productAvailable && (
                  <span className="gs-sold-badge">Sold</span>
                )}
                <Link to={`/products/${id}`} style={{ textDecoration: "none", color: "inherit", display: "flex", flexDirection: "column", flexGrow: 1 }}>
                  <div className="gs-card-img-wrap">
                    {imageUrl ? (
                      <img src={imageUrl} alt={name} />
                    ) : (
                      <div style={{
                        width: "100%", height: "100%",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: "2.5rem", color: "#c4b99e"
                      }}>📦</div>
                    )}
                  </div>
                  <div className="gs-card-body">
                    {brand && <span className="gs-card-brand">{brand}</span>}
                    <h5 className="gs-card-name">{name}</h5>
                    <div className="gs-divider" />
                    <div className="gs-card-footer">
                      <span className="gs-price">${price}</span>
                      <button
                        className="gs-btn"
                        onClick={(e) => {
                          e.preventDefault();
                          addToCart(product);
                        }}
                        disabled={!productAvailable}
                      >
                        {productAvailable ? "Add to Bag" : "Sold"}
                      </button>
                    </div>
                  </div>
                </Link>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default Home;