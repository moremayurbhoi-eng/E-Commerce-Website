import React, { useEffect, useState } from "react";

import {
  Container,
  Card,
  Alert,
  Spinner,
  Table,
  Badge,
  Button
} from "react-bootstrap";

import { useNavigate } from "react-router-dom";

import api from "../services/api";


const MyOrders = () => {

  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");


  // =====================================================
  // LOAD ORDERS
  // =====================================================

  useEffect(() => {

    const token =
      localStorage.getItem("token");

    if (!token) {

      navigate("/login");

      return;
    }

    fetchOrders();

  }, [navigate]);


  // =====================================================
  // GET MY ORDERS
  // =====================================================

  const fetchOrders = async () => {

    try {

      setLoading(true);

      setError("");

      const response =
        await api.get("/orders/my");

      console.log(
        "My Orders:",
        response.data
      );

      setOrders(response.data);

    } catch (error) {

      console.error(
        "Order error:",
        error
      );


      // 401
      if (
        error.response?.status === 401
      ) {

        localStorage.removeItem("token");
        localStorage.removeItem("user");
        localStorage.removeItem("role");

        navigate("/login");

        return;
      }


      // 403
      if (
        error.response?.status === 403
      ) {

        setError(
          "You don't have permission to view your orders."
        );

        return;
      }


      setError(
        error.response?.data?.message ||
        "Unable to load your orders."
      );

    } finally {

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
          Loading your orders...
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

      </Container>

    );

  }


  // =====================================================
  // NO ORDERS
  // =====================================================

  if (orders.length === 0) {

    return (

      <Container className="mt-5">

        <Card className="shadow-sm">

          <Card.Body className="text-center p-5">

            <h3>
              My Orders
            </h3>

            <Alert
              variant="info"
              className="mt-3"
            >

              You have not placed any orders yet.

            </Alert>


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
  // PAGE
  // =====================================================

  return (

    <Container className="mt-4 mb-5">

      <h2 className="text-center mb-4">
        My Orders
      </h2>


      {orders.map((order) => (

        <Card
          key={order.id}
          className="mb-4 shadow-sm"
        >

          {/* =================================================
              HEADER
          ================================================= */}

          <Card.Header>

            <div className="d-flex justify-content-between align-items-center">

              <div>

                <strong>
                  Order #{order.id}
                </strong>

                <br />

                <small className="text-muted">

                  {order.orderDate
                    ? new Date(
                        order.orderDate
                      ).toLocaleString()
                    : "Date not available"}

                </small>

              </div>


              <Badge
                bg={getStatusColor(
                  order.status
                )}
              >

                {order.status}

              </Badge>

            </div>

          </Card.Header>


          {/* =================================================
              BODY
          ================================================= */}

          <Card.Body>

            <h5>
              Order Items
            </h5>


            <Table
              responsive
              bordered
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

                {order.orderItems?.map(
                  (item) => (

                  <tr key={item.id}>

                    <td>

                      {item.product?.name ||
                        "Product"}

                    </td>


                    <td>

                      {item.quantity}

                    </td>


                    <td>

                      ₹
                      {Number(
                        item.price || 0
                      ).toFixed(2)}

                    </td>


                    <td>

                      ₹
                      {(
                        Number(
                          item.price || 0
                        ) *
                        Number(
                          item.quantity || 0
                        )
                      ).toFixed(2)}

                    </td>

                  </tr>

                ))}

              </tbody>

            </Table>


            {/* TOTAL */}

            <div className="text-end">

              <h4 className="text-primary">

                Total: ₹
                {Number(
                  order.totalAmount || 0
                ).toFixed(2)}

              </h4>

            </div>


            {/* =================================================
                SHIPPING ADDRESS
            ================================================= */}

            {order.shippingAddress && (

              <div className="mt-3">

                <h5>
                  Shipping Address
                </h5>


                {order.shippingAddress.fullName && (

                  <p className="mb-1">

                    <strong>
                      {order.shippingAddress.fullName}
                    </strong>

                  </p>

                )}


                {order.shippingAddress.phone && (

                  <p className="mb-1">

                    📞{" "}
                    {order.shippingAddress.phone}

                  </p>

                )}


                <p className="mb-1">

                  {order.shippingAddress.address}

                </p>


                <p className="mb-1">

                  {order.shippingAddress.city},{" "}
                  {order.shippingAddress.state}

                </p>


                <p className="mb-1">

                  {order.shippingAddress.country} -{" "}
                  {order.shippingAddress.pincode}

                </p>

              </div>

            )}


            {/* =================================================
                VIEW DETAILS
            ================================================= */}

            <div className="mt-3">

              <Button
                variant="primary"
                onClick={() =>
                  navigate(
                    `/orders/${order.id}`
                  )
                }
              >

                View Details

              </Button>

            </div>

          </Card.Body>

        </Card>

      ))}

    </Container>

  );

};


export default MyOrders;