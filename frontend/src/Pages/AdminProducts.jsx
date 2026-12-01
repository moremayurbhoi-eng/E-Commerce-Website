import React, { useEffect, useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Alert,
  Spinner,
  Modal,
  Form
} from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const AdminProducts = () => {

  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // EDIT MODAL
  const [showEdit, setShowEdit] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [image, setImage] = useState(null);

  const [saving, setSaving] = useState(false);


  // =====================================================
  // IMAGE URL
  // =====================================================

  const getImageUrl = (imageUrl) => {

    if (!imageUrl) {
      return "/Images/hero.png";
    }

    if (imageUrl.startsWith("http")) {
      return imageUrl;
    }

    if (imageUrl.startsWith("/uploads")) {
      return `http://localhost:8080${imageUrl}`;
    }

    return `/Images/${imageUrl}`;
  };


  // =====================================================
  // LOAD PRODUCTS
  // =====================================================

  useEffect(() => {
    loadProducts();
    loadCategories();
  }, []);


  const loadProducts = async () => {

    try {

      setLoading(true);
      setError("");

      const response = await api.get("/products");

      console.log("Admin Products:", response.data);

      setProducts(response.data);

    } catch (error) {

      console.error("Load products error:", error);

      if (error.response?.status === 401) {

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
  // LOAD CATEGORIES
  // =====================================================

  const loadCategories = async () => {

    try {

      const response = await api.get("/categories");

      setCategories(response.data);

    } catch (error) {

      console.error(
        "Category loading error:",
        error
      );

    }
  };


  // =====================================================
  // DELETE PRODUCT
  // =====================================================

  const deleteProduct = async (id) => {

    const confirmDelete =
      window.confirm(
        "Are you sure you want to delete this product?"
      );

    if (!confirmDelete) {
      return;
    }

    try {

      await api.delete(`/products/${id}`);

      alert("Product deleted successfully.");

      // Remove product from screen immediately
      setProducts((prevProducts) =>
        prevProducts.filter(
          (product) => product.id !== id
        )
      );

    } catch (error) {

      console.error(
        "Delete product error:",
        error
      );

      if (error.response?.status === 401) {

        localStorage.removeItem("token");
        localStorage.removeItem("user");
        localStorage.removeItem("role");

        navigate("/login");

        return;
      }

      if (error.response?.status === 409) {

        alert(
          "This product cannot be deleted because it is already used in an order."
        );

        return;
      }

      alert(
        error.response?.data?.message ||
        "Unable to delete product."
      );

    }
  };


  // =====================================================
  // OPEN EDIT MODAL
  // =====================================================

  const openEditModal = (product) => {

    setSelectedProduct(product);

    setName(product.name || "");

    setDescription(
      product.description || ""
    );

    setPrice(product.price || "");

    setQuantity(
      product.quantity || ""
    );

    setCategoryId(
      product.category?.id || ""
    );

    setImage(null);

    setShowEdit(true);
  };


  // =====================================================
  // CLOSE EDIT MODAL
  // =====================================================

  const closeEditModal = () => {

    setShowEdit(false);

    setSelectedProduct(null);

    setName("");
    setDescription("");
    setPrice("");
    setQuantity("");
    setCategoryId("");
    setImage(null);
  };


  // =====================================================
  // UPDATE PRODUCT
  // =====================================================

  const updateProduct = async (e) => {

    e.preventDefault();

    if (!selectedProduct) {
      return;
    }

    try {

      setSaving(true);

      const formData = new FormData();

      formData.append("name", name);
      formData.append(
        "description",
        description
      );
      formData.append("price", price);
      formData.append("quantity", quantity);

      if (categoryId) {
        formData.append(
          "categoryId",
          categoryId
        );
      }

      if (image) {
        formData.append(
          "image",
          image
        );
      }


      const response = await api.put(
        `/products/${selectedProduct.id}`,
        formData,
        {
          headers: {
            "Content-Type":
              "multipart/form-data"
          }
        }
      );


      // Update product in UI
      setProducts((prevProducts) =>
        prevProducts.map((product) =>
          product.id === selectedProduct.id
            ? response.data
            : product
        )
      );


      alert(
        "Product updated successfully."
      );

      closeEditModal();

    } catch (error) {

      console.error(
        "Update product error:",
        error
      );

      if (error.response?.status === 401) {

        localStorage.removeItem("token");
        localStorage.removeItem("user");
        localStorage.removeItem("role");

        navigate("/login");

        return;
      }

      alert(
        error.response?.data?.message ||
        "Unable to update product."
      );

    } finally {

      setSaving(false);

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
          onClick={loadProducts}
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

    <Container className="py-4">

      <div className="d-flex justify-content-between align-items-center mb-4">

        <h2>
          Manage Products
        </h2>

        <Button
          variant="success"
          onClick={() =>
            navigate("/admin/products/add")
          }
        >
          + Add Product
        </Button>

      </div>


      {/* =================================================
          NO PRODUCTS
      ================================================= */}

      {products.length === 0 ? (

        <Alert variant="info">
          No products available.
        </Alert>

      ) : (

        <Row>

          {products.map((product) => (

            <Col
              key={product.id}
              lg={4}
              md={6}
              sm={12}
              className="mb-4"
            >

              <Card
                className="h-100 shadow-sm"
              >

                {/* IMAGE */}

                <div
                  style={{
                    height: "250px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: "#f8f9fa",
                    overflow: "hidden"
                  }}
                >

                  <img
                    src={getImageUrl(
                      product.imageUrl
                    )}
                    alt={product.name}
                    onError={(e) => {

                      console.error(
                        "Image failed:",
                        e.currentTarget.src
                      );

                      e.currentTarget.src =
                        "/Images/hero.png";

                    }}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "contain"
                    }}
                  />

                </div>


                {/* BODY */}

                <Card.Body>

                  <Card.Title>
                    {product.name}
                  </Card.Title>

                  <Card.Text>

                    {product.description}

                  </Card.Text>


                  <p className="mb-1">

                    <strong>
                      Price:
                    </strong>{" "}

                    ₹
                    {Number(
                      product.price || 0
                    ).toLocaleString("en-IN")}

                  </p>


                  <p className="mb-1">

                    <strong>
                      Stock:
                    </strong>{" "}

                    {product.quantity ?? 0}

                  </p>


                  <p className="mb-3">

                    <strong>
                      Category:
                    </strong>{" "}

                    {product.category?.name ||
                      "General"}

                  </p>


                  {/* =================================================
                      EDIT + DELETE BUTTONS
                  ================================================= */}

                  <div className="d-flex gap-2">

                    <Button
                      variant="warning"
                      className="w-50"
                      onClick={() =>
                        openEditModal(product)
                      }
                    >
                      ✏️ Edit
                    </Button>


                    <Button
                      variant="danger"
                      className="w-50"
                      onClick={() =>
                        deleteProduct(product.id)
                      }
                    >
                      🗑️ Delete
                    </Button>

                  </div>

                </Card.Body>

              </Card>

            </Col>

          ))}

        </Row>

      )}


      {/* =====================================================
          EDIT PRODUCT MODAL
      ===================================================== */}

      <Modal
        show={showEdit}
        onHide={closeEditModal}
        size="lg"
        centered
      >

        <Modal.Header closeButton>

          <Modal.Title>
            Edit Product
          </Modal.Title>

        </Modal.Header>


        <Form onSubmit={updateProduct}>

          <Modal.Body>

            {/* NAME */}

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
                required
              />

            </Form.Group>


            {/* DESCRIPTION */}

            <Form.Group className="mb-3">

              <Form.Label>
                Description
              </Form.Label>

              <Form.Control
                as="textarea"
                rows={3}
                value={description}
                onChange={(e) =>
                  setDescription(
                    e.target.value
                  )
                }
                required
              />

            </Form.Group>


            <Row>

              {/* PRICE */}

              <Col md={6}>

                <Form.Group className="mb-3">

                  <Form.Label>
                    Price
                  </Form.Label>

                  <Form.Control
                    type="number"
                    value={price}
                    onChange={(e) =>
                      setPrice(
                        e.target.value
                      )
                    }
                    min="0"
                    step="0.01"
                    required
                  />

                </Form.Group>

              </Col>


              {/* QUANTITY */}

              <Col md={6}>

                <Form.Group className="mb-3">

                  <Form.Label>
                    Stock / Quantity
                  </Form.Label>

                  <Form.Control
                    type="number"
                    value={quantity}
                    onChange={(e) =>
                      setQuantity(
                        e.target.value
                      )
                    }
                    min="0"
                    required
                  />

                </Form.Group>

              </Col>

            </Row>


            {/* CATEGORY */}

            <Form.Group className="mb-3">

              <Form.Label>
                Category
              </Form.Label>

              <Form.Select
                value={categoryId}
                onChange={(e) =>
                  setCategoryId(
                    e.target.value
                  )
                }
              >

                <option value="">
                  Select Category
                </option>

                {categories.map(
                  (category) => (

                    <option
                      key={category.id}
                      value={category.id}
                    >
                      {category.name}
                    </option>

                  )
                )}

              </Form.Select>

            </Form.Group>


            {/* IMAGE */}

            <Form.Group className="mb-3">

              <Form.Label>
                Product Image
              </Form.Label>

              <Form.Control
                type="file"
                accept="image/*"
                onChange={(e) =>
                  setImage(
                    e.target.files[0]
                  )
                }
              />

              <Form.Text className="text-muted">

                Leave empty if you don't want
                to change the existing image.

              </Form.Text>

            </Form.Group>


            {/* CURRENT IMAGE */}

            {selectedProduct?.imageUrl && (

              <div className="text-center">

                <p>
                  Current Image
                </p>

                <img
                  src={getImageUrl(
                    selectedProduct.imageUrl
                  )}
                  alt="Current product"
                  style={{
                    width: "150px",
                    height: "150px",
                    objectFit: "contain"
                  }}
                />

              </div>

            )}

          </Modal.Body>


          <Modal.Footer>

            <Button
              variant="secondary"
              onClick={closeEditModal}
              disabled={saving}
            >
              Cancel
            </Button>


            <Button
              variant="primary"
              type="submit"
              disabled={saving}
            >

              {saving
                ? "Updating..."
                : "Update Product"}

            </Button>

          </Modal.Footer>

        </Form>

      </Modal>

    </Container>
  );
};

export default AdminProducts;