import React, { useEffect, useState } from "react";

import {
  Container,
  Card,
  Row,
  Col,
  Table,
  Badge,
  Button,
  Alert,
  Spinner
} from "react-bootstrap";

import { useNavigate, useParams } from "react-router-dom";

import api from "../services/api";


const OrderDetails = () => {

  const { orderId } = useParams();

  const navigate = useNavigate();

  const [order, setOrder] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");


  // =====================================================
  // LOAD ORDER
  // =====================================================

  useEffect(() => {

    const token = localStorage.getItem("token");

    if (!token) {

      navigate("/login");

      return;
    }

    fetchOrder();

  }, [orderId, navigate]);


  // =====================================================
  // GET ORDER BY ID
  // =====================================================

  const fetchOrder = async () => {

    try {

      setLoading(true);

      setError("");


      const response = await api.get(
        `/orders/${orderId}`
      );


      console.log(
        "Order Details:",
        response.data
      );


      setOrder(response.data);

    }

    catch (error) {

      console.error(
        "Order details error:",
        error
      );


      // =================================================
      // 401 - UNAUTHORIZED
      // =================================================

      if (
        error.response?.status === 401
      ) {

        localStorage.removeItem("token");

        localStorage.removeItem("user");

        localStorage.removeItem("role");

        navigate("/login");

        return;
      }


      // =================================================
      // 403 - FORBIDDEN
      // =================================================

      if (
        error.response?.status === 403
      ) {

        setError(
          "You don't have permission to view this order."
        );

        return;
      }


      // =================================================
      // 404 - NOT FOUND
      // =================================================

      if (
        error.response?.status === 404
      ) {

        setError(
          "Order not found."
        );

        return;
      }


      // =================================================
      // OTHER ERROR
      // =================================================

      setError(
        error.response?.data?.message ||
        "Unable to load order details."
      );

    }

    finally {

      setLoading(false);

    }

  };


  // =====================================================
  // STATUS COLOR
  // =====================================================

  const getStatusColor = (status) => {

    switch (status) {

      case "DELIVERED":
        return "success";

      case "CANCELLED":
        return "danger";

      case "SHIPPED":
        return "primary";

      case "CONFIRMED":
        return "info";

      case "PLACED":
        return "warning";

      default:
        return "secondary";
    }

  };


  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {

    return (

      <Container className="mt-5 text-center">

        <Spinner animation="border" />

        <p className="mt-3">
          Loading order details...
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
          onClick={() =>
            navigate("/orders")
          }
        >
          ← Back to My Orders
        </Button>

      </Container>

    );

  }


  // =====================================================
  // ORDER NOT FOUND
  // =====================================================

  if (!order) {

    return (

      <Container className="mt-5">

        <Alert variant="warning">
          Order not found.
        </Alert>


        <Button
          variant="primary"
          onClick={() =>
            navigate("/orders")
          }
        >
          ← Back to My Orders
        </Button>

      </Container>

    );

  }


  // =====================================================
  // PAGE
  // =====================================================

  return (

    <Container className="mt-4 mb-5">


      {/* =================================================
          HEADER
      ================================================= */}

      <div className="d-flex justify-content-between align-items-center mb-4">

        <h2>
          Order #{order.id}
        </h2>


        <Badge
          bg={getStatusColor(order.status)}
          className="fs-6"
        >

          {order.status || "PLACED"}

        </Badge>

      </div>


      {/* =================================================
          ORDER INFORMATION
      ================================================= */}

      <Card className="shadow-sm mb-4">

        <Card.Body>

          <Row>

            {/* ORDER INFORMATION */}

            <Col md={6}>

              <h5 className="mb-3">
                Order Information
              </h5>


              <p>

                <strong>
                  Order ID:
                </strong>{" "}

                #{order.id}

              </p>


              <p>

                <strong>
                  Status:
                </strong>{" "}

                {order.status || "PLACED"}

              </p>


              <p>

                <strong>
                  Order Date:
                </strong>{" "}

                {order.orderDate
                  ? new Date(
                      order.orderDate
                    ).toLocaleString()
                  : "-"
                }

              </p>

            </Col>


            {/* TOTAL */}

            <Col md={6}>

              <h5 className="mb-3">
                Order Total
              </h5>


              <h3 className="text-primary">

                ₹
                {Number(
                  order.totalAmount || 0
                ).toFixed(2)}

              </h3>

            </Col>

          </Row>

        </Card.Body>

      </Card>


      {/* =================================================
          ORDER ITEMS
      ================================================= */}

      <Card className="shadow-sm mb-4">

        <Card.Body>

          <h5>
            Order Items
          </h5>


          {order.orderItems &&
          order.orderItems.length > 0 ? (

            <Table
              responsive
              bordered
              striped
              hover
              className="mt-3"
            >

              <thead>

                <tr>

                  <th>
                    Product
                  </th>

                  <th>
                    Quantity
                  </th>

                  <th>
                    Price
                  </th>

                  <th>
                    Total
                  </th>

                </tr>

              </thead>


              <tbody>

                {order.orderItems.map(
                  (item) => {

                    const price =
                      Number(
                        item.price || 0
                      );

                    const quantity =
                      Number(
                        item.quantity || 0
                      );

                    const itemTotal =
                      price * quantity;


                    return (

                      <tr
                        key={item.id}
                      >

                        <td>

                          {item.product?.name ||
                            "Product"}

                        </td>


                        <td>

                          {quantity}

                        </td>


                        <td>

                          ₹
                          {price.toFixed(2)}

                        </td>


                        <td>

                          ₹
                          {itemTotal.toFixed(2)}

                        </td>

                      </tr>

                    );

                  }
                )}

              </tbody>

            </Table>

          ) : (

            <Alert
              variant="info"
              className="mt-3"
            >
              No items found in this order.
            </Alert>

          )}


          {/* TOTAL */}

          <div className="text-end">

            <h4 className="text-primary">

              Total: ₹
              {Number(
                order.totalAmount || 0
              ).toFixed(2)}

            </h4>

          </div>

        </Card.Body>

      </Card>


      {/* =================================================
          SHIPPING ADDRESS
      ================================================= */}

      {order.shippingAddress && (

        <Card className="shadow-sm mb-4">

          <Card.Body>

            <h5 className="mb-3">
              Shipping Address
            </h5>


            {order.shippingAddress.fullName && (

              <p>

                <strong>
                  {order.shippingAddress.fullName}
                </strong>

              </p>

            )}


            {order.shippingAddress.phone && (

              <p>

                📞{" "}
                {order.shippingAddress.phone}

              </p>

            )}


            {order.shippingAddress.address && (

              <p>
                {order.shippingAddress.address}
              </p>

            )}


            {(order.shippingAddress.city ||
              order.shippingAddress.state) && (

              <p>

                {order.shippingAddress.city},{" "}

                {order.shippingAddress.state}

              </p>

            )}


            {(order.shippingAddress.country ||
              order.shippingAddress.pincode) && (

              <p>

                {order.shippingAddress.country}

                {" - "}

                {order.shippingAddress.pincode}

              </p>

            )}

          </Card.Body>

        </Card>

      )}


      {/* =================================================
          BUTTONS
      ================================================= */}

      <div className="d-flex gap-2">

        <Button
          variant="secondary"
          onClick={() =>
            navigate("/orders")
          }
        >

          ← Back to My Orders

        </Button>


        <Button
          variant="primary"
          onClick={() =>
            navigate("/products")
          }
        >

          Continue Shopping

        </Button>

      </div>

    </Container>

  );

};


export default OrderDetails;