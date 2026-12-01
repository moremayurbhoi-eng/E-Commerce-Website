import React, { useEffect, useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Alert,
  Spinner
} from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const Products = () => {

  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


  // =====================================================
  // IMAGE URL
  // =====================================================

  const getImageUrl = (imageUrl) => {

    if (!imageUrl) {
      return "/Images/hero.png";
    }

    // Already complete URL
    if (
      imageUrl.startsWith("http://") ||
      imageUrl.startsWith("https://")
    ) {
      return imageUrl;
    }

    // Spring Boot uploaded image
    // Example:
    // /uploads/products/abc.webp
    if (imageUrl.startsWith("/uploads/")) {
      return `http://localhost:8080${imageUrl}`;
    }

    // If backend returns:
    // uploads/products/abc.webp
    if (imageUrl.startsWith("uploads/")) {
      return `http://localhost:8080/${imageUrl}`;
    }

    // React public/Images folder
    if (imageUrl.startsWith("/Images/")) {
      return imageUrl;
    }

    return `/Images/${imageUrl}`;
  };


  // =====================================================
  // LOAD PRODUCTS
  // =====================================================

  useEffect(() => {

    fetchProducts();

  }, []);


  // =====================================================
  // GET ALL PRODUCTS
  // =====================================================

  const fetchProducts = async () => {

    try {

      setLoading(true);
      setError("");

      const response =
        await api.get("/products");

      console.log(
        "Products from backend:",
        response.data
      );

      setProducts(
        Array.isArray(response.data)
          ? response.data
          : []
      );

    } catch (error) {

      console.error(
        "Products error:",
        error
      );

      if (
        error.response?.status === 401
      ) {

        localStorage.removeItem("token");
        localStorage.removeItem("user");
        localStorage.removeItem("role");

        navigate("/login");

        return;
      }

      setError(
        error.response?.data?.message ||
        "Unable to load products."
      );

    } finally {

      setLoading(false);

    }
  };


  // =====================================================
  // ADD TO CART
  // =====================================================

  const addToCart = async (product) => {

    try {

      const token =
        localStorage.getItem("token");

      // User not logged in
      if (!token) {

        navigate("/login");

        return;
      }


      console.log(
        "Adding product to cart:",
        product
      );


      // IMPORTANT:
      // Backend:
      //
      // @PostMapping("/add")
      // @RequestParam Long productId
      // @RequestParam Integer quantity
      //
      // Therefore we send params.

      const response = await api.post(
        "/cart/add",
        null,
        {
          params: {
            productId: product.id,
            quantity: 1
          }
        }
      );


      console.log(
        "Added to cart:",
        response.data
      );


      alert(
        `${product.name} added to cart successfully!`
      );

    } catch (error) {

      console.error(
        "Add to cart error:",
        error
      );


      // Unauthorized
      if (
        error.response?.status === 401
      ) {

        localStorage.removeItem("token");
        localStorage.removeItem("user");
        localStorage.removeItem("role");

        navigate("/login");

        return;
      }


      alert(
        error.response?.data?.message ||
        "Unable to add product to cart."
      );

    }
  };


  // =====================================================
  // VIEW PRODUCT DETAILS
  // =====================================================

  const viewDetails = (productId) => {

    navigate(
      `/products/${productId}`
    );

  };


  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {

    return (

      <Container
        className="
          mt-5
          text-center
        "
      >

        <Spinner
          animation="border"
        />

        <p className="mt-3">
          Loading products...
        </p>

      </Container>

    );
  }


  // =====================================================
  // ERROR
  // =====================================================

  if (error) {

    return (

      <Container className="mt-5">

        <Alert variant="danger">

          {error}

        </Alert>


        <Button
          variant="primary"
          onClick={fetchProducts}
        >
          Try Again
        </Button>

      </Container>

    );
  }


  // =====================================================
  // PAGE
  // =====================================================

  return (

    <Container
      className="
        py-4
        mb-5
      "
    >

      {/* =================================================
          PAGE TITLE
      ================================================= */}

      <h1
        className="
          text-center
          mb-4
        "
      >
        ShopZone Products
      </h1>


      {/* =================================================
          PRODUCTS
      ================================================= */}

      <Row>

        {products.length === 0 ? (

          <Col>

            <Alert variant="info">

              No products available.

            </Alert>

          </Col>

        ) : (

          products.map((product) => (

            <Col
              key={product.id}
              lg={3}
              md={4}
              sm={6}
              xs={12}
              className="mb-4"
            >

              <Card
                className="
                  h-100
                  shadow-sm
                "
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
                    overflow: "hidden",
                    backgroundColor: "#f8f9fa",
                    borderRadius: "5px 5px 0 0"
                  }}
                >

                  <img
                    src={getImageUrl(
                      product.imageUrl
                    )}
                    alt={
                      product.name ||
                      "Product"
                    }

                    onError={(e) => {

                      console.error(
                        "Image failed:",
                        e.currentTarget.src
                      );

                      // Prevent infinite
                      // onError loop

                      if (
                        e.currentTarget.src.indexOf(
                          "hero.png"
                        ) === -1
                      ) {

                        e.currentTarget.src =
                          "/Images/hero.png";

                      }

                    }}

                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "contain",
                      padding: "10px"
                    }}
                  />

                </div>


                {/* =================================================
                    PRODUCT BODY
                ================================================= */}

                <Card.Body
                  className="
                    d-flex
                    flex-column
                  "
                >

                  {/* PRODUCT NAME */}

                  <Card.Title>

                    {product.name}

                  </Card.Title>


                  {/* DESCRIPTION */}

                  <Card.Text
                    style={{
                      minHeight: "48px"
                    }}
                  >

                    {product.description ||
                      "No description available."}

                  </Card.Text>


                  {/* CATEGORY */}

                  <Card.Text>

                    <strong>
                      Category:
                    </strong>{" "}

                    {product.category?.name ||
                      "General"}

                  </Card.Text>


                  {/* PRICE */}

                  <h4
                    className="
                      text-primary
                      mb-2
                    "
                  >

                    ₹
                    {Number(
                      product.price || 0
                    ).toLocaleString("en-IN")}

                  </h4>


                  {/* STOCK */}

                  <Card.Text>

                    <strong>
                      Stock:
                    </strong>{" "}

                    {product.quantity ?? 0}

                  </Card.Text>


                  {/* =================================================
                      BUTTONS
                  ================================================= */}

                  <div
                    className="mt-auto"
                  >

                    {/* VIEW DETAILS */}

                    <Button
                      variant="outline-primary"
                      className="w-100 mb-2"
                      onClick={() =>
                        viewDetails(
                          product.id
                        )
                      }
                    >

                      View Details

                    </Button>


                    {/* ADD TO CART */}

                    {Number(
                      product.quantity || 0
                    ) > 0 ? (

                      <Button
                        variant="primary"
                        className="w-100"
                        onClick={() =>
                          addToCart(product)
                        }
                      >

                        🛒 Add to Cart

                      </Button>

                    ) : (

                      <Button
                        variant="secondary"
                        className="w-100"
                        disabled
                      >

                        Out of Stock

                      </Button>

                    )}

                  </div>

                </Card.Body>

              </Card>

            </Col>

          ))

        )}

      </Row>

    </Container>

  );

};

export default Products;