import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-dark text-light mt-5">

      <Container className="py-5">

        <Row>

          {/* SHOPZONE */}
          <Col md={4} className="mb-4">

            <h4 className="fw-bold">
              ShopZone
            </h4>

            <p className="text-light">
              Your trusted online shopping destination.
              Find quality products at the best prices.
            </p>

          </Col>


          {/* QUICK LINKS */}
          <Col md={4} className="mb-4">

            <h5 className="mb-3">
              Quick Links
            </h5>

            <ul className="list-unstyled">

              <li className="mb-2">
                <Link
                  to="/"
                  className="text-light text-decoration-none"
                >
                  Home
                </Link>
              </li>

              <li className="mb-2">
                <Link
                  to="/products"
                  className="text-light text-decoration-none"
                >
                  Products
                </Link>
              </li>

              <li className="mb-2">
                <Link
                  to="/cart"
                  className="text-light text-decoration-none"
                >
                  Cart
                </Link>
              </li>

              <li className="mb-2">
                <Link
                  to="/orders"
                  className="text-light text-decoration-none"
                >
                  My Orders
                </Link>
              </li>

            </ul>

          </Col>


          {/* CONTACT */}
          <Col md={4} className="mb-4">

            <h5 className="mb-3">
              Contact Us
            </h5>

            <p className="mb-2">
              📧 support@shopzone.com
            </p>

            <p className="mb-2">
              📞 +91 98765 43210
            </p>

            <p>
              📍 India
            </p>

          </Col>

        </Row>

      </Container>


      {/* COPYRIGHT */}

      <div className="border-top border-secondary">

        <Container>

          <div className="text-center py-3">

            <small>
              © {new Date().getFullYear()} ShopZone.
              All Rights Reserved.
            </small>

          </div>

        </Container>

      </div>

    </footer>
  );
};

export default Footer;