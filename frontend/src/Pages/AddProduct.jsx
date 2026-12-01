import React, { useState } from "react";
import {
  Container,
  Form,
  Button,
  Alert,
  Card,
  Row,
  Col
} from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const AddProduct = () => {

  const navigate = useNavigate();

  // =====================================================
  // PRODUCT DETAILS
  // =====================================================

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [image, setImage] = useState(null);

  // =====================================================
  // DYNAMIC SPECIFICATIONS
  // =====================================================

  const [specifications, setSpecifications] = useState([
    {
      key: "",
      value: ""
    }
  ]);

  // =====================================================
  // STATUS
  // =====================================================

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // =====================================================
  // ADD SPECIFICATION
  // =====================================================

  const addSpecification = () => {

    setSpecifications([
      ...specifications,
      {
        key: "",
        value: ""
      }
    ]);
  };

  // =====================================================
  // REMOVE SPECIFICATION
  // =====================================================

  const removeSpecification = (index) => {

    const updatedSpecifications =
      specifications.filter((_, i) => i !== index);

    setSpecifications(updatedSpecifications);
  };

  // =====================================================
  // UPDATE SPECIFICATION
  // =====================================================

  const updateSpecification = (
    index,
    field,
    value
  ) => {

    const updatedSpecifications =
      [...specifications];

    updatedSpecifications[index][field] = value;

    setSpecifications(updatedSpecifications);
  };

  // =====================================================
  // SUBMIT
  // =====================================================

  const handleSubmit = async (e) => {

    e.preventDefault();

    setError("");
    setSuccess("");
    setLoading(true);

    try {

      const formData = new FormData();

      // =================================================
      // BASIC PRODUCT DATA
      // =================================================

      formData.append("name", name);

      formData.append(
        "description",
        description
      );

      formData.append(
        "price",
        price
      );

      formData.append(
        "quantity",
        quantity
      );

      // =================================================
      // CATEGORY
      // =================================================

      if (categoryId) {

        formData.append(
          "categoryId",
          categoryId
        );
      }

      // =================================================
      // IMAGE
      // =================================================

      if (image) {

        formData.append(
          "image",
          image
        );
      }

      // =================================================
      // SPECIFICATIONS
      // =================================================

      const specificationObject = {};

      specifications.forEach((spec) => {

        const key = spec.key.trim();
        const value = spec.value.trim();

        if (key !== "" && value !== "") {

          specificationObject[key] = value;
        }
      });

      formData.append(
        "specifications",
        JSON.stringify(specificationObject)
      );

      // =================================================
      // API REQUEST
      // =================================================

      await api.post(
        "/products",
        formData,
        {
          headers: {
            "Content-Type":
              "multipart/form-data"
          }
        }
      );

      // =================================================
      // SUCCESS
      // =================================================

      setSuccess(
        "Product added successfully!"
      );

      // Clear fields

      setName("");
      setDescription("");
      setPrice("");
      setQuantity("");
      setCategoryId("");
      setImage(null);

      setSpecifications([
        {
          key: "",
          value: ""
        }
      ]);

      const imageInput =
        document.getElementById(
          "productImage"
        );

      if (imageInput) {
        imageInput.value = "";
      }

    } catch (error) {

      console.error(
        "Add product error:",
        error
      );

      // =================================================
      // UNAUTHORIZED
      // =================================================

      if (
        error.response?.status === 401
      ) {

        localStorage.removeItem(
          "token"
        );

        localStorage.removeItem(
          "user"
        );

        localStorage.removeItem(
          "role"
        );

        navigate("/login");

        return;
      }

      // =================================================
      // ERROR MESSAGE
      // =================================================

      setError(
        error.response?.data?.message ||
        error.response?.data ||
        "Unable to add product."
      );

    } finally {

      setLoading(false);
    }
  };

  // =====================================================
  // UI
  // =====================================================

  return (

    <Container className="mt-4 mb-5">

      <Card className="shadow">

        <Card.Body>

          <h2 className="text-center mb-4">
            Add Product
          </h2>

          {/* =================================================
              ERROR
          ================================================= */}

          {error && (
            <Alert variant="danger">
              {error}
            </Alert>
          )}

          {/* =================================================
              SUCCESS
          ================================================= */}

          {success && (
            <Alert variant="success">
              {success}
            </Alert>
          )}

          <Form onSubmit={handleSubmit}>

            {/* =================================================
                PRODUCT NAME
            ================================================= */}

            <Form.Group className="mb-3">

              <Form.Label>
                Product Name
              </Form.Label>

              <Form.Control
                type="text"
                value={name}
                onChange={(e) =>
                  setName(e.target.value)
                }
                placeholder="Enter product name"
                required
              />

            </Form.Group>

            {/* =================================================
                DESCRIPTION
            ================================================= */}

            <Form.Group className="mb-3">

              <Form.Label>
                Description
              </Form.Label>

              <Form.Control
                as="textarea"
                rows={4}
                value={description}
                onChange={(e) =>
                  setDescription(
                    e.target.value
                  )
                }
                placeholder="Enter product description"
                required
              />

            </Form.Group>

            {/* =================================================
                PRICE
            ================================================= */}

            <Form.Group className="mb-3">

              <Form.Label>
                Price
              </Form.Label>

              <Form.Control
                type="number"
                step="0.01"
                min="0"
                value={price}
                onChange={(e) =>
                  setPrice(e.target.value)
                }
                placeholder="Enter price"
                required
              />

            </Form.Group>

            {/* =================================================
                QUANTITY
            ================================================= */}

            <Form.Group className="mb-3">

              <Form.Label>
                Stock Quantity
              </Form.Label>

              <Form.Control
                type="number"
                min="0"
                value={quantity}
                onChange={(e) =>
                  setQuantity(
                    e.target.value
                  )
                }
                placeholder="Enter stock quantity"
                required
              />

            </Form.Group>

            {/* =================================================
                CATEGORY
            ================================================= */}

            <Form.Group className="mb-3">

              <Form.Label>
                Category ID
              </Form.Label>

              <Form.Control
                type="number"
                min="1"
                value={categoryId}
                onChange={(e) =>
                  setCategoryId(
                    e.target.value
                  )
                }
                placeholder="Enter category ID"
              />

            </Form.Group>

            {/* =================================================
                IMAGE
            ================================================= */}

            <Form.Group className="mb-4">

              <Form.Label>
                Product Image
              </Form.Label>

              <Form.Control
                id="productImage"
                type="file"
                accept="image/*"
                onChange={(e) =>
                  setImage(
                    e.target.files[0]
                  )
                }
              />

            </Form.Group>

            {/* =================================================
                DYNAMIC SPECIFICATIONS
            ================================================= */}

            <Card className="mb-4">

              <Card.Body>

                <div className="d-flex justify-content-between align-items-center mb-3">

                  <h5 className="mb-0">
                    Product Specifications
                  </h5>

                  <Button
                    type="button"
                    variant="success"
                    size="sm"
                    onClick={
                      addSpecification
                    }
                  >
                    + Add Specification
                  </Button>

                </div>

                {specifications.map(
                  (spec, index) => (

                    <Row
                      key={index}
                      className="mb-2"
                    >

                      {/* SPECIFICATION NAME */}

                      <Col md={5}>

                        <Form.Control
                          type="text"
                          value={
                            spec.key
                          }
                          onChange={(e) =>
                            updateSpecification(
                              index,
                              "key",
                              e.target.value
                            )
                          }
                          placeholder="Specification name (e.g. Brand)"
                        />

                      </Col>

                      {/* SPECIFICATION VALUE */}

                      <Col md={5}>

                        <Form.Control
                          type="text"
                          value={
                            spec.value
                          }
                          onChange={(e) =>
                            updateSpecification(
                              index,
                              "value",
                              e.target.value
                            )
                          }
                          placeholder="Value (e.g. Nike)"
                        />

                      </Col>

                      {/* REMOVE */}

                      <Col md={2}>

                        <Button
                          type="button"
                          variant="danger"
                          onClick={() =>
                            removeSpecification(
                              index
                            )
                          }
                          disabled={
                            specifications.length ===
                            1
                          }
                        >
                          Remove
                        </Button>

                      </Col>

                    </Row>

                  )
                )}

                <small className="text-muted">

                  Add any number of specifications
                  such as Brand, Color, Size,
                  RAM, Storage, Material, Battery,
                  Weight, etc.

                </small>

              </Card.Body>

            </Card>

            {/* =================================================
                BUTTONS
            ================================================= */}

            <div className="d-flex gap-2">

              <Button
                type="submit"
                variant="primary"
                disabled={loading}
              >

                {loading
                  ? "Adding Product..."
                  : "Add Product"}

              </Button>

              <Button
                type="button"
                variant="secondary"
                onClick={() =>
                  navigate(
                    "/admin/products"
                  )
                }
              >
                Cancel
              </Button>

            </div>

          </Form>

        </Card.Body>

      </Card>

    </Container>
  );
};

export default AddProduct;