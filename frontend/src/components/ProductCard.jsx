import React from "react";
import { Card, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const ProductCard = ({ product, onCartUpdate }) => {

  const navigate = useNavigate();

  // =====================================================
  // IMAGE URL
  // =====================================================

  const getImageUrl = () => {

    if (!product?.imageUrl) {
      return "/Images/Iphone.webp";
    }

    // If backend already sends complete URL
    if (
      product.imageUrl.startsWith("http://") ||
      product.imageUrl.startsWith("https://")
    ) {
      return product.imageUrl;
    }

    // Remove /images/ or /Images/ if already present
    const fileName = product.imageUrl
      .replace(/^\/?images?\//i, "")
      .trim();

    return `/Images/${fileName}`;
  };


  // =====================================================
  // ADD TO CART
  // =====================================================

  const handleAddToCart = async () => {

    try {

      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login");
        return;
      }

      await api.post("/cart/add", {
        productId: product.id,
        quantity: 1
      });

      alert("Product added to cart!");

      if (onCartUpdate) {
        onCartUpdate();
      }

    } catch (error) {

      console.error("Add to cart error:", error);

      alert(
        error.response?.data?.message ||
        "Unable to add product to cart."
      );
    }
  };


  // =====================================================
  // VIEW DETAILS
  // =====================================================

  const handleViewDetails = () => {
    navigate(`/products/${product.id}`);
  };


  // =====================================================
  // IMAGE ERROR
  // =====================================================

  const handleImageError = (event) => {

    console.error(
      "Image not found:",
      event.target.src
    );

    // Hide broken image
    event.target.style.display = "none";
  };


  // =====================================================
  // PAGE
  // =====================================================

  return (

    <Card
      className="h-100 shadow-sm"
      style={{
        borderRadius: "8px",
        overflow: "hidden"
      }}
    >

      {/* =================================================
          PRODUCT IMAGE
      ================================================= */}

      <div
        style={{
          width: "100%",
          height: "250px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#f8f9fa"
        }}
      >
<img
  src={
    product.imageUrl
      ? `http://localhost:8080${product.imageUrl}`
      : "/Images/hero.png"
  }
  alt={product.name}
  onError={(e) => {
    console.error("Image failed:", e.currentTarget.src);
    e.currentTarget.src = "/Images/hero.png";
  }}
  style={{
    width: "100%",
    height: "250px",
    objectFit: "contain"
  }}
/>
      </div>


      <Card.Body className="d-flex flex-column">

        {/* PRODUCT NAME */}

        <Card.Title>
          {product.name}
        </Card.Title>


        {/* DESCRIPTION */}

        <Card.Text>
          {product.description}
        </Card.Text>


        {/* CATEGORY */}

        <Card.Text>

          <strong>
            Category:
          </strong>{" "}

          {product.category?.name || "N/A"}

        </Card.Text>


        {/* PRICE */}

        <h4 className="text-primary">

          ₹
          {Number(product.price || 0).toLocaleString("en-IN")}

        </h4>


        {/* STOCK */}

        <Card.Text>

          <strong>
            Stock:
          </strong>{" "}

          {product.quantity}

        </Card.Text>


        {/* BUTTONS */}

        <div className="mt-auto">

          {/* VIEW DETAILS */}

          <Button
            variant="outline-primary"
            className="w-100 mb-2"
            onClick={handleViewDetails}
          >
            View Details
          </Button>


          {/* ADD TO CART */}

          <Button
            variant="primary"
            className="w-100"
            disabled={product.quantity <= 0}
            onClick={handleAddToCart}
          >

            {product.quantity <= 0
              ? "Out of Stock"
              : "Add to Cart"}

          </Button>

        </div>

      </Card.Body>

    </Card>

  );
};

export default ProductCard;