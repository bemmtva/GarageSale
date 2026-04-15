import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "./UpdateProduct.css";

const UpdateProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState({});
  const [image, setImage] = useState(null);
  const [updateProduct, setUpdateProduct] = useState({
    id: null,
    name: "",
    description: "",
    brand: "",
    price: "",
    category: "",
    releaseDate: "",
    productAvailable: false,
    stockQuantity: "",
  });

  const categories = ["Laptop", "Headphone", "Mobile", "Electronics", "Toys", "Fashion"];

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(`http://localhost:8080/api/products/${id}`);
        setProduct(response.data);
        setUpdateProduct(response.data);

        const responseImage = await axios.get(
          `http://localhost:8080/api/products/${id}/image`,
          { responseType: "blob" }
        );
        const imageFile = new File([responseImage.data], response.data.imageName, {
          type: responseImage.data.type,
        });
        setImage(imageFile);
      } catch (error) {
        console.error("Error fetching product:", error);
      }
    };
    fetchProduct();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("imageFile", image);
    formData.append(
      "product",
      new Blob([JSON.stringify(updateProduct)], { type: "application/json" })
    );

    axios
      .put(`http://localhost:8080/api/products/${id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      })
      .then(() => {
        alert("Item updated successfully!");
        navigate(`/products/${id}`);
      })
      .catch((error) => {
        console.error("Error updating product:", error);
        alert("Failed to update item. Please try again.");
      });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUpdateProduct({ ...updateProduct, [name]: value });
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  if (!product.name) {
    return <div className="up-loading">Loading item details…</div>;
  }

  return (
    <div className="up-page">
      <div className="up-container">

        <div className="up-header">
          <span className="up-tag">Edit listing</span>
          <h1 className="up-title">Update <span>your item</span></h1>
        </div>

        <form className="up-form" onSubmit={handleSubmit}>

          {/* Name & Brand */}
          <div className="up-row">
            <div className="up-field">
              <label className="up-label">Name</label>
              <input
                className="up-input"
                type="text"
                name="name"
                value={updateProduct.name}
                onChange={handleChange}
                placeholder="Item name"
              />
            </div>
            <div className="up-field">
              <label className="up-label">Brand</label>
              <input
                className="up-input"
                type="text"
                name="brand"
                value={updateProduct.brand}
                onChange={handleChange}
                placeholder="Brand"
              />
            </div>
          </div>

          {/* Description */}
          <div className="up-row full">
            <div className="up-field">
              <label className="up-label">Description</label>
              <input
                className="up-input"
                type="text"
                name="description"
                value={updateProduct.description}
                onChange={handleChange}
                placeholder="Describe the item…"
              />
            </div>
          </div>

          {/* Price & Category */}
          <div className="up-row">
            <div className="up-field">
              <label className="up-label">Price ($)</label>
              <input
                className="up-input"
                type="number"
                name="price"
                value={updateProduct.price}
                onChange={handleChange}
                placeholder="0.00"
              />
            </div>
            <div className="up-field">
              <label className="up-label">Category</label>
              <select
                className="up-select"
                name="category"
                value={updateProduct.category}
                onChange={handleChange}
              >
                <option value="">Select category</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Stock & Date */}
          <div className="up-row">
            <div className="up-field">
              <label className="up-label">Stock Quantity</label>
              <input
                className="up-input"
                type="number"
                name="stockQuantity"
                value={updateProduct.stockQuantity}
                onChange={handleChange}
                placeholder="0"
              />
            </div>
            <div className="up-field">
              <label className="up-label">Listed Date</label>
              <input
                className="up-input"
                type="date"
                name="releaseDate"
                value={updateProduct.releaseDate || ""}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="up-divider" />

          {/* Image */}
          <div className="up-field">
            <label className="up-label">Photo</label>
            <div className="up-img-section">
              {image ? (
                <img
                  className="up-img-preview"
                  src={URL.createObjectURL(image)}
                  alt="Preview"
                />
              ) : (
                <div className="up-img-placeholder">
                  <span>📷</span>
                  No image yet
                </div>
              )}
              <input
                className="up-file-input"
                type="file"
                onChange={handleImageChange}
              />
            </div>
          </div>

          {/* Available checkbox */}
          <label className="up-checkbox-wrap">
            <input
              className="up-checkbox"
              type="checkbox"
              name="productAvailable"
              checked={updateProduct.productAvailable}
              onChange={(e) =>
                setUpdateProduct({ ...updateProduct, productAvailable: e.target.checked })
              }
            />
            <span className="up-checkbox-label">Item is available for sale</span>
          </label>

          {/* Actions */}
          <div className="up-actions">
            <button type="button" className="up-btn-cancel" onClick={() => navigate(-1)}>
              Cancel
            </button>
            <button type="submit" className="up-btn-submit">
              Save Changes
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default UpdateProduct;