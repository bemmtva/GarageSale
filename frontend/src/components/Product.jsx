import { useNavigate, useParams } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import AppContext from "../Context/Context";
import axios from "../axios";
import "./Product.css";

const Product = () => {
  const { id } = useParams();
  const { addToCart, removeFromCart, refreshData } = useContext(AppContext);
  const [product, setProduct] = useState(null);
  const [imageUrl, setImageUrl] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(
          `http://localhost:8080/api/products/${id}`
        );
        setProduct(response.data);

        if (response.data.imageName) {
          const imgRes = await axios.get(
            `http://localhost:8080/api/products/${id}/image`,
            { responseType: "blob" }
          );
          setImageUrl(URL.createObjectURL(imgRes.data));
        }
      } catch (error) {
        console.error("Error fetching product:", error);
      }
    };

    fetchProduct();
  }, [id]);

  const deleteProduct = async () => {
    try {
      await axios.delete(`http://localhost:8080/api/products/${id}`);
      removeFromCart(id);
      alert("Item deleted successfully");
      refreshData();
      navigate("/");
    } catch (error) {
      console.error("Error deleting product:", error);
    }
  };

  const handleEditClick = () => {
    navigate(`/products/update/${id}`);
  };

  const handleAddToCart = () => {
    addToCart(product);
    alert("Added to bag 🛍️");
  };

  if (!product) {
    return <div className="pd-loading">Loading item...</div>;
  }

  return (
    <div className="pd-page">
      <div className="pd-container">

        {/* Image */}
        <div className="pd-image-wrap">
          <img src={imageUrl} alt={product.name} />
        </div>

        {/* Content */}
        <div className="pd-content">

          <div className="pd-meta">
            <span className="pd-category">{product.category}</span>
            <span className="pd-date">
              Listed: {new Date(product.releaseDate).toLocaleDateString()}
            </span>
          </div>

          <h1 className="pd-title">{product.name}</h1>
          <p className="pd-brand">{product.brand}</p>

          <div className="pd-divider" />

          <p className="pd-desc-label">Product description</p>
          <p className="pd-desc">{product.description}</p>

          <div className="pd-price">${product.price}</div>

          <button
            className={`pd-btn-primary ${
              !product.productAvailable ? "disabled" : ""
            }`}
            onClick={handleAddToCart}
            disabled={!product.productAvailable}
          >
            {product.productAvailable ? "Add to bag" : "Out of stock"}
          </button>

          <p className="pd-stock">
            Stock: <span>{product.stockQuantity}</span>
          </p>

          <div className="pd-actions">
            <button className="pd-btn-secondary" onClick={handleEditClick}>
              Update
            </button>

            <button className="pd-btn-danger" onClick={deleteProduct}>
              Delete
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Product;