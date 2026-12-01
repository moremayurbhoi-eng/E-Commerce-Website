import React, { useEffect, useState } from "react";
import {
  Container,
  Card,
  Form,
  Button,
  Table,
  Alert,
  Spinner
} from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const AdminCategories = () => {

  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);

  const [name, setName] = useState("");

  const [editingId, setEditingId] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [success, setSuccess] = useState("");


  // =====================================================
  // LOAD CATEGORIES
  // =====================================================

  useEffect(() => {

    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    fetchCategories();

  }, [navigate]);


  // =====================================================
  // GET ALL CATEGORIES
  // =====================================================

  const fetchCategories = async () => {

    try {

      setLoading(true);
      setError("");

      const response = await api.get("/categories");

      console.log(
        "Categories:",
        response.data
      );

      setCategories(response.data);

    } catch (error) {

      console.error(
        "Category error:",
        error
      );

      if (error.response?.status === 401) {

        localStorage.removeItem("token");
        localStorage.removeItem("user");
        localStorage.removeItem("role");

        navigate("/login");

        return;
      }

      if (error.response?.status === 403) {

        setError(
          "Access denied. Admin access required."
        );

        return;
      }

      setError(
        "Unable to load categories."
      );

    } finally {

      setLoading(false);

    }

  };


  // =====================================================
  // ADD / UPDATE CATEGORY
  // =====================================================

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      setError("");
      setSuccess("");


      // VALIDATION

      if (!name.trim()) {

        setError(
          "Please enter category name."
        );

        return;
      }


      // UPDATE

      if (editingId) {

        await api.put(
          `/categories/${editingId}`,
          {
            name: name.trim()
          }
        );

        setSuccess(
          "Category updated successfully."
        );

      }

      // ADD

      else {

        await api.post(
          "/categories",
          {
            name: name.trim()
          }
        );

        setSuccess(
          "Category added successfully."
        );

      }


      // RESET

      setName("");

      setEditingId(null);

      // REFRESH

      await fetchCategories();

    } catch (error) {

      console.error(
        "Save category error:",
        error
      );

      if (error.response?.status === 401) {

        localStorage.removeItem("token");
        localStorage.removeItem("user");
        localStorage.removeItem("role");

        navigate("/login");

        return;
      }

      if (error.response?.status === 403) {

        setError(
          "You are not authorized to manage categories."
        );

        return;
      }

      setError(
        error.response?.data?.message ||
        "Unable to save category."
      );

    }

  };


  // =====================================================
  // EDIT CATEGORY
  // =====================================================

  const handleEdit = (category) => {

    setEditingId(category.id);

    setName(category.name || "");

    setError("");
    setSuccess("");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  };


  // =====================================================
  // CANCEL EDIT
  // =====================================================

  const handleCancel = () => {

    setEditingId(null);

    setName("");

    setError("");
    setSuccess("");

  };


  // =====================================================
  // DELETE CATEGORY
  // =====================================================

  const handleDelete = async (id) => {

    const confirmDelete =
      window.confirm(
        "Are you sure you want to delete this category?"
      );

    if (!confirmDelete) {
      return;
    }


    try {

      setError("");
      setSuccess("");

      await api.delete(
        `/categories/${id}`
      );

      setSuccess(
        "Category deleted successfully."
      );

      await fetchCategories();

    } catch (error) {

      console.error(
        "Delete category error:",
        error
      );

      if (error.response?.status === 401) {

        localStorage.removeItem("token");
        localStorage.removeItem("user");
        localStorage.removeItem("role");

        navigate("/login");

        return;
      }

      if (error.response?.status === 403) {

        setError(
          "You are not authorized to delete categories."
        );

        return;
      }

      setError(
        error.response?.data?.message ||
        "Unable to delete category."
      );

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
          Loading categories...
        </p>

      </Container>

    );

  }


  // =====================================================
  // PAGE
  // =====================================================

  return (

    <Container className="mt-4 mb-5">

      <h2 className="text-center mb-4">

        Admin - Manage Categories

      </h2>


      {/* =================================================
          ERROR
      ================================================= */}

      {error && (

        <Alert
          variant="danger"
          dismissible
          onClose={() => setError("")}
        >

          {error}

        </Alert>

      )}


      {/* =================================================
          SUCCESS
      ================================================= */}

      {success && (

        <Alert
          variant="success"
          dismissible
          onClose={() => setSuccess("")}
        >

          {success}

        </Alert>

      )}


      {/* =================================================
          CATEGORY FORM
      ================================================= */}

      <Card className="shadow-sm mb-4">

        <Card.Body>

          <h4 className="mb-3">

            {editingId
              ? "Update Category"
              : "Add Category"}

          </h4>


          <Form onSubmit={handleSubmit}>

            <Form.Group className="mb-3">

              <Form.Label>
                Category Name
              </Form.Label>

              <Form.Control
                type="text"
                placeholder="Enter category name"
                value={name}
                onChange={(e) =>
                  setName(e.target.value)
                }
              />

            </Form.Group>


            <Button
              type="submit"
              variant={
                editingId
                  ? "warning"
                  : "primary"
              }
              className="me-2"
            >

              {editingId
                ? "Update Category"
                : "Add Category"}

            </Button>


            {editingId && (

              <Button
                type="button"
                variant="secondary"
                onClick={handleCancel}
              >

                Cancel

              </Button>

            )}

          </Form>

        </Card.Body>

      </Card>


      {/* =================================================
          CATEGORY LIST
      ================================================= */}

      <Card className="shadow-sm">

        <Card.Body>

          <h4 className="mb-3">
            All Categories
          </h4>


          {categories.length === 0 ? (

            <Alert variant="info">

              No categories found.

            </Alert>

          ) : (

            <Table
              responsive
              striped
              bordered
              hover
            >

              <thead>

                <tr>

                  <th>
                    ID
                  </th>

                  <th>
                    Category Name
                  </th>

                  <th>
                    Actions
                  </th>

                </tr>

              </thead>


              <tbody>

                {categories.map(
                  (category) => (

                    <tr
                      key={category.id}
                    >

                      <td>
                        #{category.id}
                      </td>

                      <td>
                        {category.name}
                      </td>

                      <td>

                        <Button
                          variant="warning"
                          size="sm"
                          className="me-2"
                          onClick={() =>
                            handleEdit(category)
                          }
                        >

                          Edit

                        </Button>


                        <Button
                          variant="danger"
                          size="sm"
                          onClick={() =>
                            handleDelete(
                              category.id
                            )
                          }
                        >

                          Delete

                        </Button>

                      </td>

                    </tr>

                  )
                )}

              </tbody>

            </Table>

          )}

        </Card.Body>

      </Card>

    </Container>

  );

};

export default AdminCategories;