import React from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button
} from "react-bootstrap";

import { Link } from "react-router-dom";


const Home = () => {

  return (

    <Container className="mt-5">

      {/* =========================================
          HERO SECTION
      ========================================= */}

      <Row className="align-items-center mb-5">

        <Col md={6}>

          <h1 className="display-4 fw-bold">
            Welcome to ShopZone
          </h1>

          <p className="lead mt-3">
            Discover amazing products at great prices.
          </p>

          <p className="text-muted">
            Shop your favorite products, add them
            to your cart and place your orders easily.
          </p>

          <div className="mt-4">

            <Link
              to="/products"
              className="btn btn-primary me-2"
            >
              Shop Now
            </Link>

            <Link
              to="/register"
              className="btn btn-outline-primary"
            >
              Create Account
            </Link>

          </div>

        </Col>


        <Col md={6} className="text-center">

          <div
            style={{
              fontSize: "120px"
            }}
          >
            🛍️
          </div>

        </Col>

      </Row>


      {/* =========================================
          FEATURES
      ========================================= */}

      <h2 className="text-center mb-4">
        Why ShopZone?
      </h2>


      <Row>

        <Col md={4} className="mb-4">

          <Card className="h-100 shadow-sm">

            <Card.Body className="text-center">

              <div
                style={{
                  fontSize: "50px"
                }}
              >
                🛒
              </div>

              <Card.Title className="mt-3">
                Easy Shopping
              </Card.Title>

              <Card.Text>
                Browse products and add your
                favorite products to your cart.
              </Card.Text>

            </Card.Body>

          </Card>

        </Col>


        <Col md={4} className="mb-4">

          <Card className="h-100 shadow-sm">

            <Card.Body className="text-center">

              <div
                style={{
                  fontSize: "50px"
                }}
              >
                🚚
              </div>

              <Card.Title className="mt-3">
                Easy Orders
              </Card.Title>

              <Card.Text>
                Place orders quickly and track
                your orders from your account.
              </Card.Text>

            </Card.Body>

          </Card>

        </Col>


        <Col md={4} className="mb-4">

          <Card className="h-100 shadow-sm">

            <Card.Body className="text-center">

              <div
                style={{
                  fontSize: "50px"
                }}
              >
                🔐
              </div>

              <Card.Title className="mt-3">
                Secure
              </Card.Title>

              <Card.Text>
                Your account and orders are
                protected with secure authentication.
              </Card.Text>

            </Card.Body>

          </Card>

        </Col>

      </Row>


      {/* =========================================
          CALL TO ACTION
      ========================================= */}

      <Row className="mt-5 mb-5">

        <Col>

          <Card className="bg-dark text-white">

            <Card.Body className="text-center p-5">

              <h2>
                Start Shopping Today
              </h2>

              <p className="mt-3">
                Explore our products and find
                something you love.
              </p>

              <Link
                to="/products"
                className="btn btn-primary mt-2"
              >
                View Products
              </Link>

            </Card.Body>

          </Card>

        </Col>

      </Row>

    </Container>

  );
};


export default Home;