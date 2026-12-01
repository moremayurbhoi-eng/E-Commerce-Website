import React, { useEffect, useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Spinner,
  Alert,
  Table
} from "react-bootstrap";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";

const ProductDetails = () => {

  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // =====================================================
  // LOAD PRODUCT
  // =====================================================

  useEffect(() => {

    loadProduct();

  }, [id]);


  const loadProduct = async () => {

    try {

      setLoading(true);
      setError("");

      const response =
        await api.get(`/products/${id}`);

      console.log(
        "Product Details:",
        response.data
      );

      console.log(
        "Specifications:",
        response.data.specifications
      );

      setProduct(response.data);

    } catch (error) {

      console.error(
        "Product details error:",
        error
      );

      setError(
        "Unable to load product details."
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
          Loading product...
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
          variant="secondary"
          onClick={() =>
            navigate("/products")
          }
        >
          Back to Products
        </Button>

      </Container>
    );
  }


  // =====================================================
  // PRODUCT NOT FOUND
  // =====================================================

  if (!product) {

    return (

      <Container className="mt-5">

        <Alert variant="warning">
          Product not found.
        </Alert>

      </Container>
    );
  }


  // =====================================================
  // IMAGE URL
  // =====================================================

  const imageUrl = product.imageUrl
    ? `http://localhost:8080${product.imageUrl}`
    : "https://via.placeholder.com/500";


  // =====================================================
  // SPECIFICATIONS
  // =====================================================

  const specifications =
    product.specifications || {};


  // =====================================================
  // UI
  // =====================================================

  return (

    <Container className="mt-4 mb-5">

      {/* =================================================
          PRODUCT INFORMATION
      ================================================= */}

      <Row>

        {/* IMAGE */}

        <Col
          md={6}
          className="mb-4"
        >

          <Card className="shadow-sm">

            <Card.Body className="text-center">

              <img
                src={imageUrl}
                alt={product.name}
                style={{
                  width: "100%",
                  maxHeight: "450px",
                  objectFit: "contain"
                }}
              />

            </Card.Body>

          </Card>

        </Col>


        {/* DETAILS */}

        <Col md={6}>

          <Card className="shadow-sm">

            <Card.Body>

              <h2 className="mb-3">
                {product.name}
              </h2>

              <p className="text-muted">
                {product.description}
              </p>

              <h3 className="text-success mb-3">
                ₹{product.price}
              </h3>

              <p>

                <strong>
                  Stock:
                </strong>{" "}

                {product.quantity}

              </p>

              {/* CATEGORY */}

              {product.category && (

                <p>

                  <strong>
                    Category:
                  </strong>{" "}

                  {product.category.name}

                </p>

              )}

              <Button
                variant="primary"
                onClick={() =>
                  navigate("/cart")
                }
              >
                Go to Cart
              </Button>

            </Card.Body>

          </Card>

        </Col>

      </Row>


      {/* =================================================
          SPECIFICATIONS
      ================================================= */}

      <Row className="mt-4">

        <Col>

          <Card className="shadow-sm">

            <Card.Body>

              <h3 className="mb-4">
                Product Specifications
              </h3>


              {Object.keys(
                specifications
              ).length === 0 ? (

                <Alert variant="info">

                  No specifications available
                  for this product.

                </Alert>

              ) : (

                <Table
                  bordered
                  hover
                  responsive
                >

                  <thead>

                    <tr>

                      <th>
                        Specification
                      </th>

                      <th>
                        Details
                      </th>

                    </tr>

                  </thead>


                  <tbody>

                    {Object.entries(
                      specifications
                    ).map(
                      ([key, value]) => (

                        <tr key={key}>

                          <td>
                            <strong>
                              {key}
                            </strong>
                          </td>

                          <td>
                            {value}
                          </td>

                        </tr>

                      )
                    )}

                  </tbody>

                </Table>

              )}

            </Card.Body>

          </Card>

        </Col>

      </Row>


      {/* =================================================
          BACK BUTTON
      ================================================= */}

      <div className="mt-4">

        <Button
          variant="secondary"
          onClick={() =>
            navigate("/products")
          }
        >
          ← Back to Products
        </Button>

      </div>

    </Container>
  );
};

export default ProductDetails;