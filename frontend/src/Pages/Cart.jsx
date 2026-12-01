import React, { useEffect, useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Alert,
  Spinner,
  Badge
} from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const Cart = () => {

  const navigate = useNavigate();

  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


  // =====================================================
  // IMAGE URL
  // =====================================================

  const getImageUrl = (imageUrl) => {

    if (!imageUrl) {
      return "/Images/hero.png";
    }

    // Full URL
    if (
      imageUrl.startsWith("http://") ||
      imageUrl.startsWith("https://")
    ) {
      return imageUrl;
    }

    // Spring Boot uploaded image
    if (imageUrl.startsWith("/uploads")) {
      return `http://localhost:8080${imageUrl}`;
    }

    // React public Images folder
    if (imageUrl.startsWith("/Images/")) {
      return imageUrl;
    }

    return `/Images/${imageUrl}`;
  };


  // =====================================================
  // LOAD CART
  // =====================================================

  useEffect(() => {

    const token =
      localStorage.getItem("token");

    if (!token) {

      navigate("/login");

      return;
    }

    fetchCart();

  }, [navigate]);


  // =====================================================
  // GET CART
  // =====================================================

  const fetchCart = async () => {

    try {

      setLoading(true);
      setError("");

      const response =
        await api.get("/cart");

      console.log(
        "Cart:",
        response.data
      );

      if (Array.isArray(response.data)) {

        setCartItems(response.data);

      } else if (
        Array.isArray(
          response.data?.cartItems
        )
      ) {

        setCartItems(
          response.data.cartItems
        );

      } else if (
        Array.isArray(
          response.data?.items
        )
      ) {

        setCartItems(
          response.data.items
        );

      } else {

        setCartItems([]);

      }

    } catch (error) {

      console.error(
        "Cart error:",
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
        "Unable to load cart."
      );

    } finally {

      setLoading(false);

    }
  };


  // =====================================================
  // UPDATE QUANTITY
  // =====================================================

  const updateQuantity = async (
    cartItemId,
    newQuantity
  ) => {

    if (newQuantity < 1) {
      return;
    }

    try {

      await api.put(
        `/cart/${cartItemId}`,
        null,
        {
          params: {
            quantity: newQuantity
          }
        }
      );

      await fetchCart();

    } catch (error) {

      console.error(
        "Update quantity error:",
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

      alert(
        error.response?.data?.message ||
        "Unable to update quantity."
      );

    }
  };


  // =====================================================
  // REMOVE CART ITEM
  // =====================================================

  const removeItem = async (
    cartItemId
  ) => {

    try {

      await api.delete(
        `/cart/${cartItemId}`
      );

      setCartItems(
        previousItems =>
          previousItems.filter(
            item =>
              item.id !== cartItemId
          )
      );

    } catch (error) {

      console.error(
        "Remove cart item error:",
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

      alert(
        error.response?.data?.message ||
        "Unable to remove product from cart."
      );

    }
  };


  // =====================================================
  // ITEM TOTAL
  // =====================================================

  const getItemTotal = (
    item
  ) => {

    const price =
      Number(
        item.product?.price || 0
      );

    const quantity =
      Number(
        item.quantity || 0
      );

    return price * quantity;
  };


  // =====================================================
  // CART TOTAL
  // =====================================================

  const getCartTotal = () => {

    return cartItems.reduce(
      (total, item) =>
        total + getItemTotal(item),
      0
    );
  };


  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {

    return (

      <Container
        className="mt-5 text-center"
      >

        <Spinner animation="border" />

        <p className="mt-3">
          Loading your cart...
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
          onClick={fetchCart}
        >
          Try Again
        </Button>

      </Container>

    );
  }


  // =====================================================
  // EMPTY CART
  // =====================================================

  if (cartItems.length === 0) {

    return (

      <Container className="mt-5 mb-5">

        <Card
          className="shadow-sm text-center"
        >

          <Card.Body className="py-5">

            <div
              style={{
                fontSize: "70px"
              }}
            >
              🛒
            </div>

            <h2 className="mt-3">
              Your Cart is Empty
            </h2>

            <p className="text-muted">
              You haven't added any
              products yet.
            </p>

            <Button
              variant="primary"
              onClick={() =>
                navigate("/products")
              }
            >
              Continue Shopping
            </Button>

          </Card.Body>

        </Card>

      </Container>

    );
  }


  // =====================================================
  // CART PAGE
  // =====================================================

  return (

    <Container
      className="mt-4 mb-5"
    >

      {/* =================================================
          HEADER
      ================================================= */}

      <div
        className="
          d-flex
          justify-content-between
          align-items-center
          mb-4
        "
      >

        <h2>
          🛒 My Cart
        </h2>

        <Badge
          bg="primary"
          className="fs-6"
        >
          {cartItems.length}{" "}

          {cartItems.length === 1
            ? "Item"
            : "Items"}

        </Badge>

      </div>


      <Row>

        {/* =================================================
            CART ITEMS
        ================================================= */}

        <Col lg={8}>

          {cartItems.map(
            (item) => {

              const product =
                item.product;

              // Prevent error if product is missing
              if (!product) {
                return null;
              }

              const price =
                Number(
                  product.price || 0
                );

              const quantity =
                Number(
                  item.quantity || 1
                );

              const stock =
                Number(
                  product.quantity || 0
                );

              const itemTotal =
                price * quantity;


              return (

                <Card
                  key={item.id}
                  className="shadow-sm mb-3"
                >

                  <Card.Body>

                    <Row
                      className="
                        align-items-center
                      "
                    >

                      {/* =================================================
                          PRODUCT IMAGE
                      ================================================= */}

                      <Col
                        md={3}
                        className="
                          text-center
                          mb-3
                          mb-md-0
                        "
                      >

                        <div
                          style={{
                            width: "100%",
                            height: "180px",
                            display: "flex",
                            justifyContent:
                              "center",
                            alignItems:
                              "center",
                            overflow:
                              "hidden",
                            backgroundColor:
                              "#f8f9fa",
                            borderRadius:
                              "8px"
                          }}
                        >

                          <img
                            src={getImageUrl(
                              product.imageUrl
                            )}
                            alt={
                              product.name
                            }
                            onError={(e) => {

                              console.error(
                                "Cart image failed:",
                                e.currentTarget.src
                              );

                              e.currentTarget.src =
                                "/Images/hero.png";

                            }}
                            style={{
                              width: "100%",
                              height: "100%",
                              objectFit:
                                "contain"
                            }}
                          />

                        </div>

                      </Col>


                      {/* =================================================
                          PRODUCT DETAILS
                      ================================================= */}

                      <Col md={5}>

                        <h5>
                          {product.name}
                        </h5>


                        <p
                          className="
                            text-muted
                            mb-2
                          "
                        >

                          {product.description ||
                            "No description available."}

                        </p>


                        <p className="mb-1">

                          <strong>
                            Price:
                          </strong>{" "}

                          ₹
                          {price.toLocaleString(
                            "en-IN"
                          )}

                        </p>


                        <p className="mb-3">

                          <strong>
                            Stock:
                          </strong>{" "}

                          {stock}

                        </p>


                        {/* =================================================
                            VIEW DETAILS
                        ================================================= */}

                        <Button
                          variant="
                            outline-primary
                          "
                          size="sm"
                          onClick={() =>
                            navigate(
                              `/products/${product.id}`
                            )
                          }
                        >
                          View Details
                        </Button>

                      </Col>


                      {/* =================================================
                          QUANTITY
                      ================================================= */}

                      <Col
                        md={2}
                        className="
                          text-center
                        "
                      >

                        <p className="mb-2">

                          <strong>
                            Quantity
                          </strong>

                        </p>


                        <div
                          className="
                            d-flex
                            justify-content-center
                            align-items-center
                            gap-2
                          "
                        >

                          <Button
                            variant="
                              outline-secondary
                            "
                            size="sm"
                            disabled={
                              quantity <= 1
                            }
                            onClick={() =>
                              updateQuantity(
                                item.id,
                                quantity - 1
                              )
                            }
                          >
                            −
                          </Button>


                          <span
                            style={{
                              minWidth: "30px",
                              textAlign:
                                "center",
                              fontWeight:
                                "bold"
                            }}
                          >
                            {quantity}
                          </span>


                          <Button
                            variant="
                              outline-secondary
                            "
                            size="sm"
                            disabled={
                              stock > 0 &&
                              quantity >= stock
                            }
                            onClick={() =>
                              updateQuantity(
                                item.id,
                                quantity + 1
                              )
                            }
                          >
                            +
                          </Button>

                        </div>

                      </Col>


                      {/* =================================================
                          TOTAL + REMOVE
                      ================================================= */}

                      <Col
                        md={2}
                        className="
                          text-center
                        "
                      >

                        <h5
                          className="
                            text-primary
                          "
                        >

                          ₹
                          {itemTotal.toLocaleString(
                            "en-IN"
                          )}

                        </h5>


                        <Button
                          variant="
                            outline-danger
                          "
                          size="sm"
                          className="mt-2"
                          onClick={() =>
                            removeItem(
                              item.id
                            )
                          }
                        >
                          🗑 Remove
                        </Button>

                      </Col>

                    </Row>

                  </Card.Body>

                </Card>

              );

            }
          )}

        </Col>


        {/* =================================================
            ORDER SUMMARY
        ================================================= */}

        <Col lg={4}>

          <Card
            className="shadow-sm"
            style={{
              position: "sticky",
              top: "20px"
            }}
          >

            <Card.Body>

              <h4 className="mb-4">
                Order Summary
              </h4>


              <div
                className="
                  d-flex
                  justify-content-between
                  mb-3
                "
              >

                <span>
                  Products
                </span>

                <span>
                  {cartItems.length}
                </span>

              </div>


              <div
                className="
                  d-flex
                  justify-content-between
                  mb-3
                "
              >

                <span>
                  Subtotal
                </span>

                <span>

                  ₹
                  {getCartTotal().toLocaleString(
                    "en-IN"
                  )}

                </span>

              </div>


              <div
                className="
                  d-flex
                  justify-content-between
                  mb-3
                "
              >

                <span>
                  Delivery
                </span>

                <span className="text-success">
                  FREE
                </span>

              </div>


              <hr />


              <div
                className="
                  d-flex
                  justify-content-between
                  mb-4
                "
              >

                <strong>
                  Total
                </strong>

                <strong
                  className="
                    text-primary
                    fs-5
                  "
                >

                  ₹
                  {getCartTotal().toLocaleString(
                    "en-IN"
                  )}

                </strong>

              </div>


              {/* =================================================
                  CHECKOUT
              ================================================= */}

              <Button
                variant="success"
                className="w-100 mb-2"
                size="lg"
                onClick={() =>
                  navigate("/checkout")
                }
              >
                Proceed to Checkout
              </Button>


              <Button
                variant="outline-primary"
                className="w-100"
                onClick={() =>
                  navigate("/products")
                }
              >
                Continue Shopping
              </Button>

            </Card.Body>

          </Card>

        </Col>

      </Row>

    </Container>

  );
};

export default Cart;