import React, { useEffect, useState } from "react";
import axios from "axios";

import {
  Container,
  Row,
  Col,
  Card,
  Form,
  Button,
  Alert,
  Spinner
} from "react-bootstrap";

import { useNavigate } from "react-router-dom";

const Checkout = () => {

  const navigate = useNavigate();

  const [cartItems, setCartItems] = useState([]);

  const [loading, setLoading] = useState(true);
  const [placingOrder, setPlacingOrder] = useState(false);

  const [error, setError] = useState("");

  const [address, setAddress] = useState({
    fullName: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    country: "India"
  });


  // ==========================================
  // LOAD CART
  // ==========================================

  useEffect(() => {

    fetchCart();

  }, []);


  const fetchCart = async () => {

    try {

      const token = localStorage.getItem("token");

      if (!token) {

        navigate("/login");
        return;

      }

      const response = await axios.get(
        "http://localhost:8080/cart",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      console.log("Cart:", response.data);

      setCartItems(response.data);

    } catch (error) {

      console.error("Cart error:", error);

      setError(
        error.response?.data?.message ||
        "Unable to load cart."
      );

    } finally {

      setLoading(false);

    }
  };


  // ==========================================
  // INPUT CHANGE
  // ==========================================

  const handleChange = (e) => {

    const { name, value } = e.target;

    setAddress({
      ...address,
      [name]: value
    });
  };


  // ==========================================
  // TOTAL
  // ==========================================

  const totalAmount = cartItems.reduce(
    (total, item) => {

      const price =
        Number(item.product?.price || 0);

      const quantity =
        Number(item.quantity || 0);

      return total + price * quantity;

    },
    0
  );


  // ==========================================
  // PLACE ORDER
  // ==========================================

  const handlePlaceOrder = async (e) => {

    e.preventDefault();

    setError("");

    // Validate all fields

    if (
      !address.fullName.trim() ||
      !address.phone.trim() ||
      !address.address.trim() ||
      !address.city.trim() ||
      !address.state.trim() ||
      !address.pincode.trim() ||
      !address.country.trim()
    ) {

      setError(
        "Please fill all shipping address fields."
      );

      return;
    }


    try {

      setPlacingOrder(true);

      const token =
        localStorage.getItem("token");


      const requestData = {

        address: {

          fullName:
            address.fullName.trim(),

          phone:
            address.phone.trim(),

          address:
            address.address.trim(),

          city:
            address.city.trim(),

          state:
            address.state.trim(),

          pincode:
            address.pincode.trim(),

          country:
            address.country.trim()
        }
      };


      console.log(
        "Order request:",
        requestData
      );


      const response = await axios.post(

        "http://localhost:8080/orders/place",

        requestData,

        {
          headers: {

            Authorization:
              `Bearer ${token}`,

            "Content-Type":
              "application/json"
          }
        }

      );


      console.log(
        "Order placed:",
        response.data
      );


      alert(
        "Order placed successfully!"
      );


      // Go to orders

      navigate("/orders");


    } catch (error) {

      console.error(
        "Place order error:",
        error
      );


      console.log(
        "Backend response:",
        error.response?.data
      );


      setError(

        error.response?.data?.message ||

        error.response?.data ||

        "Unable to place order."

      );

    } finally {

      setPlacingOrder(false);

    }
  };


  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {

    return (

      <Container className="text-center mt-5">

        <Spinner
          animation="border"
          variant="primary"
        />

        <p className="mt-3">
          Loading checkout...
        </p>

      </Container>

    );
  }


  // ==========================================
  // EMPTY CART
  // ==========================================

  if (cartItems.length === 0) {

    return (

      <Container className="mt-5">

        <Alert variant="info">

          Your cart is empty.

        </Alert>

        <Button
          variant="primary"
          onClick={() =>
            navigate("/products")
          }
        >
          Continue Shopping
        </Button>

      </Container>

    );
  }


  // ==========================================
  // CHECKOUT
  // ==========================================

  return (

    <Container className="mt-4 mb-5">

      <h2 className="text-center mb-4">
        Checkout
      </h2>


      {error && (

        <Alert
          variant="danger"
          dismissible
          onClose={() => setError("")}
        >
          {error}
        </Alert>

      )}


      <Row>

        {/* ====================================
            SHIPPING ADDRESS
        ===================================== */}

        <Col md={7}>

          <Card className="shadow-sm">

            <Card.Body className="p-4">

              <h3 className="mb-4">
                Shipping Address
              </h3>


              <Form
                onSubmit={handlePlaceOrder}
              >

                {/* FULL NAME */}

                <Form.Group className="mb-3">

                  <Form.Label>
                    Full Name
                  </Form.Label>

                  <Form.Control
                    type="text"
                    name="fullName"
                    placeholder="Enter full name"
                    value={address.fullName}
                    onChange={handleChange}
                    required
                  />

                </Form.Group>


                {/* PHONE */}

                <Form.Group className="mb-3">

                  <Form.Label>
                    Phone Number
                  </Form.Label>

                  <Form.Control
                    type="tel"
                    name="phone"
                    placeholder="Enter phone number"
                    value={address.phone}
                    onChange={handleChange}
                    required
                  />

                </Form.Group>


                {/* ADDRESS */}

                <Form.Group className="mb-3">

                  <Form.Label>
                    Street / Address
                  </Form.Label>

                  <Form.Control
                    type="text"
                    name="address"
                    placeholder="Enter your address"
                    value={address.address}
                    onChange={handleChange}
                    required
                  />

                </Form.Group>


                {/* CITY */}

                <Form.Group className="mb-3">

                  <Form.Label>
                    City
                  </Form.Label>

                  <Form.Control
                    type="text"
                    name="city"
                    placeholder="Enter city"
                    value={address.city}
                    onChange={handleChange}
                    required
                  />

                </Form.Group>


                {/* STATE */}

                <Form.Group className="mb-3">

                  <Form.Label>
                    State
                  </Form.Label>

                  <Form.Control
                    type="text"
                    name="state"
                    placeholder="Enter state"
                    value={address.state}
                    onChange={handleChange}
                    required
                  />

                </Form.Group>


                {/* PINCODE */}

                <Form.Group className="mb-3">

                  <Form.Label>
                    Pincode
                  </Form.Label>

                  <Form.Control
                    type="text"
                    name="pincode"
                    placeholder="Enter pincode"
                    value={address.pincode}
                    onChange={handleChange}
                    required
                  />

                </Form.Group>


                {/* COUNTRY */}

                <Form.Group className="mb-4">

                  <Form.Label>
                    Country
                  </Form.Label>

                  <Form.Control
                    type="text"
                    name="country"
                    value={address.country}
                    onChange={handleChange}
                    required
                  />

                </Form.Group>


                {/* PLACE ORDER */}

                <Button
                  type="submit"
                  variant="success"
                  className="w-100"
                  size="lg"
                  disabled={placingOrder}
                >

                  {placingOrder ? (

                    <>
                      <Spinner
                        size="sm"
                        className="me-2"
                      />

                      Placing Order...

                    </>

                  ) : (

                    "Place Order"

                  )}

                </Button>

              </Form>

            </Card.Body>

          </Card>

        </Col>


        {/* ====================================
            ORDER SUMMARY
        ===================================== */}

        <Col md={5}>

          <Card className="shadow-sm">

            <Card.Body className="p-4">

              <h3 className="mb-4">
                Order Summary
              </h3>


              {cartItems.map((item) => (

                <div
                  key={item.id}
                  className="d-flex justify-content-between mb-3"
                >

                  <div>

                    <strong>
                      {item.product?.name}
                    </strong>

                    <div className="text-muted">
                      Qty: {item.quantity}
                    </div>

                  </div>


                  <div>

                    ₹
                    {(
                      Number(
                        item.product?.price || 0
                      ) *
                      Number(
                        item.quantity || 0
                      )
                    ).toFixed(2)}

                  </div>

                </div>

              ))}


              <hr />


              <div className="d-flex justify-content-between">

                <h4>
                  Total
                </h4>

                <h4 className="text-primary">

                  ₹{totalAmount.toFixed(2)}

                </h4>

              </div>

            </Card.Body>

          </Card>

        </Col>

      </Row>

    </Container>

  );
};

export default Checkout;