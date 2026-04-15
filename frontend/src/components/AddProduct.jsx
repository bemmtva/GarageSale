import React, { useState } from "react";
import axios from "axios";
import "./AddProduct.css";

const AddProduct = () => {
  const [product, setProduct] = useState({
    name: "",
    brand: "",
    description: "",
    price: "",
    category: "",
    stockQuantity: "",
    releaseDate: "",
    productAvailable: false,
  });

  const [image, setImage] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProduct({ ...product, [name]: value });
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  const submitHandler = (event) => {
    event.preventDefault();

    const formData = new FormData();
    formData.append("imageFile", image);
    formData.append(
      "product",
      new Blob([JSON.stringify(product)], { type: "application/json" })
    );

    axios
      .post("http://localhost:8080/api/products", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      })
      .then(() => {
        alert("Item added successfully 🛍️");
      })
      .catch(() => {
        alert("Error adding item");
      });
  };

  return (
    <div className="ap-page">
      <div className="ap-container">

        <div className="ap-header">
          <span className="ap-tag">New listing</span>
          <h1 className="ap-title">
            Add <span>your item</span>
          </h1>
        </div>

        <form className="ap-form" onSubmit={submitHandler}>

          {/* Name + Brand */}
          <div className="ap-row">
            <div className="ap-field">
              <label>Name</label>
              <input
                type="text"
                name="name"
                value={product.name}
                onChange={handleInputChange}
                placeholder="Item name"
              />
            </div>

            <div className="ap-field">
              <label>Brand</label>
              <input
                type="text"
                name="brand"
                value={product.brand}
                onChange={handleInputChange}
                placeholder="Brand"
              />
            </div>
          </div>

          {/* Description */}
          <div className="ap-field">
            <label>Description</label>
            <input
              type="text"
              name="description"
              value={product.description}
              onChange={handleInputChange}
              placeholder="Describe the item..."
            />
          </div>

          {/* Price + Category */}
          <div className="ap-row">
            <div className="ap-field">
              <label>Price ($)</label>
              <input
                type="number"
                name="price"
                value={product.price}
                onChange={handleInputChange}
              />
            </div>

            <div className="ap-field">
              <label>Category</label>
              <select
                name="category"
                value={product.category}
                onChange={handleInputChange}
              >
                <option value="">Select</option>
                <option value="Laptop">Laptop</option>
                <option value="Headphone">Headphone</option>
                <option value="Mobile">Mobile</option>
                <option value="Electronics">Electronics</option>
                <option value="Toys">Toys</option>
                <option value="Fashion">Fashion</option>
              </select>
            </div>
          </div>

          {/* Stock + Date */}
          <div className="ap-row">
            <div className="ap-field">
              <label>Stock</label>
              <input
                type="number"
                name="stockQuantity"
                value={product.stockQuantity}
                onChange={handleInputChange}
              />
            </div>

            <div className="ap-field">
              <label>Date</label>
              <input
                type="date"
                name="releaseDate"
                value={product.releaseDate}
                onChange={handleInputChange}
              />
            </div>
          </div>

          {/* Image */}
          <div className="ap-field">
            <label>Photo</label>
            <input type="file" onChange={handleImageChange} />
          </div>

          {/* Checkbox */}
          <label className="ap-checkbox">
            <input
              type="checkbox"
              checked={product.productAvailable}
              onChange={(e) =>
                setProduct({
                  ...product,
                  productAvailable: e.target.checked,
                })
              }
            />
            Item available for sale
          </label>

          {/* Buttons */}
          <div className="ap-actions">
            <button type="submit" className="ap-btn-primary">
              Publish item
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default AddProduct;