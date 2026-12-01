import React, { useEffect, useState } from "react";
import { Container, Row, Col, Card, Alert, Spinner } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

const AdminDashboard = () => {

  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // =====================================================
  // LOAD DASHBOARD
  // =====================================================

  useEffect(() => {

    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    loadDashboard();

  }, [navigate]);


  // =====================================================
  // LOAD PRODUCTS + ORDERS
  // =====================================================

  const loadDashboard = async () => {

    try {

      setLoading(true);
      setError("");

      console.log("Loading admin dashboard...");

      const [productResponse, orderResponse] =
        await Promise.all([

          api.get("/products"),

          api.get("/orders")

        ]);


      console.log(
        "Products:",
        productResponse.data
      );

      console.log(
        "Orders:",
        orderResponse.data
      );


      setProducts(
        productResponse.data
      );

      setOrders(
        orderResponse.data
      );


    } catch (error) {

      console.error(
        "Admin dashboard error:",
        error
      );


      // =================================================
      // 401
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
      // 403
      // =================================================

      if (
        error.response?.status === 403
      ) {

        setError(
          "Access denied. Admin access required."
        );

        return;
      }


      // =================================================
      // OTHER ERROR
      // =================================================

      setError(
        "Unable to load admin dashboard."
      );

    } finally {

      setLoading(false);

    }
  };


  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {

    return (

      <Container className="text-center mt-5">

        <Spinner animation="border" />

        <p className="mt-3">
          Loading Admin Dashboard...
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


        <button
          className="btn btn-primary"
          onClick={() => navigate("/login")}
        >

          Back to Login

        </button>

      </Container>

    );

  }


  // =====================================================
  // DASHBOARD
  // =====================================================

  return (

    <Container className="mt-4 mb-5">

      {/* =================================================
          TITLE
      ================================================= */}

      <h2 className="text-center mb-4">

        Admin Dashboard

      </h2>


      {/* =================================================
          STATISTICS
      ================================================= */}

      <Row className="mb-4">

        {/* PRODUCTS */}

        <Col
          md={6}
          className="mb-3"
        >

          <Card className="shadow-sm text-center h-100">

            <Card.Body>

              <h3>

                {products.length}

              </h3>

              <p className="text-muted">

                Total Products

              </p>


              <Link
                to="/admin/products"
                className="btn btn-primary"
              >

                Manage Products

              </Link>

            </Card.Body>

          </Card>

        </Col>


        {/* ORDERS */}

        <Col
          md={6}
          className="mb-3"
        >

          <Card className="shadow-sm text-center h-100">

            <Card.Body>

              <h3>

                {orders.length}

              </h3>

              <p className="text-muted">

                Total Orders

              </p>


              <Link
                to="/admin/orders"
                className="btn btn-success"
              >

                Manage Orders

              </Link>

            </Card.Body>

          </Card>

        </Col>

      </Row>


      {/* =================================================
          ADMIN MENU
      ================================================= */}

      <Row>

        {/* PRODUCTS */}

        <Col
          md={4}
          className="mb-3"
        >

          <Card
            className="shadow-sm h-100"
          >

            <Card.Body>

              <Card.Title>

                📦 Products

              </Card.Title>


              <Card.Text>

                Add, update and delete products.

              </Card.Text>


              <Link
                to="/admin/products"
                className="btn btn-primary"
              >

                Manage Products

              </Link>

            </Card.Body>

          </Card>

        </Col>


        {/* ORDERS */}

        <Col
          md={4}
          className="mb-3"
        >

          <Card
            className="shadow-sm h-100"
          >

            <Card.Body>

              <Card.Title>

                🛒 Orders

              </Card.Title>


              <Card.Text>

                View customer orders and update
                order status.

              </Card.Text>


              <Link
                to="/admin/orders"
                className="btn btn-success"
              >

                Manage Orders

              </Link>

            </Card.Body>

          </Card>

        </Col>


        {/* USERS */}

        <Col
          md={4}
          className="mb-3"
        >

          <Card
            className="shadow-sm h-100"
          >

            <Card.Body>

              <Card.Title>

                👥 Users

              </Card.Title>


              <Card.Text>

                Manage registered users.

              </Card.Text>


              <Link
                to="/admin/users"
                className="btn btn-dark"
              >

                Manage Users

              </Link>

            </Card.Body>

          </Card>

        </Col>


        {/* CATEGORIES */}

        <Col
          md={4}
          className="mb-3"
        >

          <Card
            className="shadow-sm h-100"
          >

            <Card.Body>

              <Card.Title>

                🏷️ Categories

              </Card.Title>


              <Card.Text>

                Add, update and delete product
                categories.

              </Card.Text>


              <Link
                to="/admin/categories"
                className="btn btn-warning"
              >

                Manage Categories

              </Link>

            </Card.Body>

          </Card>

        </Col>

      </Row>

    </Container>

  );

};

export default AdminDashboard;