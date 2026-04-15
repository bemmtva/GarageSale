import React, { useEffect, useState } from "react";
import axios from "axios";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Nunito:wght@400;500;600;700&display=swap');

  .gs-nav {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 1000;
    background: #3d2f1f;
    font-family: 'Nunito', sans-serif;
    box-shadow: 0 2px 12px rgba(61,47,31,0.25);
    padding: 0 24px;
    height: 64px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
  }

  .gs-nav-brand {
    font-family: 'Playfair Display', serif;
    font-size: 1.3rem;
    color: #f5f0e8;
    text-decoration: none;
    white-space: nowrap;
    display: flex;
    align-items: center;
    gap: 8px;
    letter-spacing: -0.3px;
  }

  .gs-nav-brand span {
    font-style: italic;
    color: #c4a97a;
  }

  .gs-nav-brand:hover {
    color: #f5f0e8;
  }

  .gs-nav-links {
    display: flex;
    align-items: center;
    gap: 4px;
    list-style: none;
    margin: 0;
    padding: 0;
  }

  .gs-nav-link {
    color: #d4c9b5 !important;
    text-decoration: none;
    font-size: 0.88rem;
    font-weight: 600;
    padding: 6px 14px;
    border-radius: 20px;
    transition: background 0.2s, color 0.2s;
    white-space: nowrap;
  }

  .gs-nav-link:hover {
    background: rgba(245,240,232,0.1);
    color: #f5f0e8 !important;
  }

  .gs-nav-link.active {
    background: rgba(196,169,122,0.15);
    color: #c4a97a !important;
  }

  /* Dropdown */
  .gs-dropdown {
    position: relative;
  }

  .gs-dropdown-toggle {
    background: none;
    border: none;
    color: #d4c9b5;
    font-size: 0.88rem;
    font-weight: 600;
    font-family: 'Nunito', sans-serif;
    padding: 6px 14px;
    border-radius: 20px;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 5px;
    transition: background 0.2s, color 0.2s;
  }

  .gs-dropdown-toggle:hover {
    background: rgba(245,240,232,0.1);
    color: #f5f0e8;
  }

  .gs-dropdown-menu {
    position: absolute;
    top: calc(100% + 8px);
    left: 0;
    background: #fffdf7;
    border-radius: 10px;
    box-shadow: 0 8px 24px rgba(61,47,31,0.18);
    border: 1px solid #e8e0d0;
    min-width: 160px;
    overflow: hidden;
    animation: dropIn 0.18s ease;
  }

  @keyframes dropIn {
    from { opacity: 0; transform: translateY(-6px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .gs-dropdown-item {
    display: block;
    width: 100%;
    background: none;
    border: none;
    text-align: left;
    padding: 10px 18px;
    font-size: 0.88rem;
    font-family: 'Nunito', sans-serif;
    font-weight: 600;
    color: #5a4232;
    cursor: pointer;
    transition: background 0.15s;
  }

  .gs-dropdown-item:hover {
    background: #f5f0e8;
    color: #3d2f1f;
  }

  /* Right side */
  .gs-nav-right {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-shrink: 0;
  }

  /* Search */
  .gs-search-wrap {
    position: relative;
  }

  .gs-search-input {
    background: rgba(245,240,232,0.1);
    border: 1.5px solid rgba(245,240,232,0.2);
    border-radius: 20px;
    padding: 7px 16px 7px 36px;
    color: #f5f0e8;
    font-size: 0.85rem;
    font-family: 'Nunito', sans-serif;
    width: 180px;
    transition: all 0.2s;
    outline: none;
  }

  .gs-search-input::placeholder {
    color: rgba(245,240,232,0.45);
  }

  .gs-search-input:focus {
    background: rgba(245,240,232,0.15);
    border-color: #c4a97a;
    width: 220px;
  }

  .gs-search-icon {
    position: absolute;
    left: 12px;
    top: 50%;
    transform: translateY(-50%);
    color: rgba(245,240,232,0.45);
    font-size: 0.85rem;
    pointer-events: none;
  }

  .gs-search-results {
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    background: #fffdf7;
    border-radius: 10px;
    box-shadow: 0 8px 24px rgba(61,47,31,0.18);
    border: 1px solid #e8e0d0;
    min-width: 240px;
    max-height: 280px;
    overflow-y: auto;
    animation: dropIn 0.18s ease;
    z-index: 100;
  }

  .gs-search-result-item {
    display: block;
    padding: 10px 16px;
    color: #5a4232;
    text-decoration: none;
    font-size: 0.88rem;
    font-weight: 600;
    border-bottom: 1px solid #f0ebe0;
    transition: background 0.15s;
    font-family: 'Nunito', sans-serif;
  }

  .gs-search-result-item:hover {
    background: #f5f0e8;
    color: #3d2f1f;
  }

  .gs-search-result-item:last-child {
    border-bottom: none;
  }

  .gs-no-results {
    padding: 14px 16px;
    color: #9e8a6e;
    font-size: 0.85rem;
    font-style: italic;
    font-family: 'Playfair Display', serif;
  }

  /* Cart button */
  .gs-cart-btn {
    background: #8b7355;
    color: #f5f0e8;
    border: none;
    border-radius: 20px;
    padding: 7px 16px;
    font-size: 0.85rem;
    font-weight: 700;
    font-family: 'Nunito', sans-serif;
    cursor: pointer;
    text-decoration: none;
    display: flex;
    align-items: center;
    gap: 6px;
    transition: background 0.2s;
    white-space: nowrap;
  }

  .gs-cart-btn:hover {
    background: #6b723f;
    color: #f5f0e8;
  }

  /* Theme toggle */
  .gs-theme-btn {
    background: rgba(245,240,232,0.1);
    border: 1.5px solid rgba(245,240,232,0.15);
    color: #c4a97a;
    border-radius: 50%;
    width: 34px;
    height: 34px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    font-size: 0.9rem;
    transition: background 0.2s;
    flex-shrink: 0;
  }

  .gs-theme-btn:hover {
    background: rgba(245,240,232,0.18);
  }

  /* Add product link */
  .gs-add-btn {
    background: #6b723f;
    color: #f5f0e8 !important;
    border-radius: 20px;
    padding: 6px 14px;
    font-size: 0.85rem;
    font-weight: 700;
    text-decoration: none;
    transition: background 0.2s;
    white-space: nowrap;
  }

  .gs-add-btn:hover {
    background: #8b7355;
    color: #f5f0e8 !important;
  }
`;

const Navbar = ({ onSelectCategory }) => {
  const getInitialTheme = () => localStorage.getItem("theme") || "light-theme";
  const [theme, setTheme] = useState(getInitialTheme());
  const [input, setInput] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [noResults, setNoResults] = useState(false);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [showCategories, setShowCategories] = useState(false);

  const categories = ["Laptop", "Headphone", "Mobile", "Electronics", "Toys", "Fashion"];

  const handleChange = async (value) => {
    setInput(value);
    if (value.length >= 1) {
      setShowSearchResults(true);
      try {
        const response = await axios.get(
          `http://localhost:8080/api/products/search?keyword=${value}`
        );
        setSearchResults(response.data);
        setNoResults(response.data.length === 0);
      } catch (error) {
        console.error("Error searching:", error);
      }
    } else {
      setShowSearchResults(false);
      setSearchResults([]);
      setNoResults(false);
    }
  };

  const handleCategorySelect = (category) => {
    onSelectCategory(category);
    setShowCategories(false);
  };

  const toggleTheme = () => {
    const newTheme = theme === "dark-theme" ? "light-theme" : "dark-theme";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
  };

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClick = (e) => {
      if (!e.target.closest(".gs-dropdown") && !e.target.closest(".gs-search-wrap")) {
        setShowCategories(false);
        setShowSearchResults(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <>
      <style>{styles}</style>
      <nav className="gs-nav">
        {/* Brand */}
        <a href="/" className="gs-nav-brand">
          🏷️ <span>Garage Sale</span>
        </a>

        {/* Nav links */}
        <ul className="gs-nav-links">
          <li>
            <a href="/" className="gs-nav-link active">Home</a>
          </li>
          <li>
            <a href="/add_product" className="gs-add-btn">+ List Item</a>
          </li>
          <li className="gs-dropdown">
            <button
              className="gs-dropdown-toggle"
              onClick={() => setShowCategories((v) => !v)}
            >
              Browse ▾
            </button>
            {showCategories && (
              <div className="gs-dropdown-menu">
                <button
                  className="gs-dropdown-item"
                  onClick={() => handleCategorySelect("")}
                >
                  All Items
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    className="gs-dropdown-item"
                    onClick={() => handleCategorySelect(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}
          </li>
        </ul>

        {/* Right side */}
        <div className="gs-nav-right">
          {/* Search */}
          <div className="gs-search-wrap">
            <span className="gs-search-icon">🔍</span>
            <input
              className="gs-search-input"
              type="search"
              placeholder="Search items…"
              value={input}
              onChange={(e) => handleChange(e.target.value)}
            />
            {showSearchResults && (
              <div className="gs-search-results">
                {searchResults.length > 0 ? (
                  searchResults.map((result) => (
                    <a
                      key={result.id}
                      href={`/products/${result.id}`}
                      className="gs-search-result-item"
                    >
                      {result.name}
                    </a>
                  ))
                ) : noResults ? (
                  <p className="gs-no-results">Nothing found for "{input}"</p>
                ) : null}
              </div>
            )}
          </div>


          {/* Cart */}
          <a href="/cart" className="gs-cart-btn">
            🛍️ Bag
          </a>
        </div>
      </nav>
    </>
  );
};

export default Navbar;