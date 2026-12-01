import React, { useState } from "react";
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
import { Link, useNavigate } from "react-router-dom";

const Register = () => {

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);


  const handleRegister = async (e) => {

    e.preventDefault();

    setError("");
    setSuccess("");
    setLoading(true);

    try {

      const response = await axios.post(
        "http://localhost:8080/auth/register",
        {
          name: name,
          email: email.trim(),
          password: password
        },
        {
          headers: {
            "Content-Type": "application/json"
          }
        }
      );

      console.log("Register response:", response.data);

      setSuccess("Registration successful! You can now login.");

      setName("");
      setEmail("");
      setPassword("");

      setTimeout(() => {
        navigate("/login");
      }, 1500);

    } catch (error) {

      console.error("Register error:", error);

      if (error.response) {

        console.log("Status:", error.response.status);
        console.log("Response:", error.response.data);

        setError(
          error.response.data?.message ||
          "Registration failed"
        );

      } else if (error.request) {

        setError(
          "Unable to connect to the server. Make sure Spring Boot is running."
        );

      } else {

        setError(
          error.message || "Something went wrong"
        );
      }

    } finally {

      setLoading(false);

    }
  };


  return (

    <Container className="mt-5">

      <Row className="justify-content-center">

        <Col md={6} lg={5}>

          <Card className="shadow">

            <Card.Body className="p-4">

              <h2 className="text-center mb-4">
                ShopZone Registration
              </h2>


              {error && (
                <Alert variant="danger">
                  {error}
                </Alert>
              )}


              {success && (
                <Alert variant="success">
                  {success}
                </Alert>
              )}


              <Form onSubmit={handleRegister}>

                {/* NAME */}

                <Form.Group className="mb-3">

                  <Form.Label>
                    Name
                  </Form.Label>

                  <Form.Control
                    type="text"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) =>
                      setName(e.target.value)
                    }
                    required
                  />

                </Form.Group>


                {/* EMAIL */}

                <Form.Group className="mb-3">

                  <Form.Label>
                    Email
                  </Form.Label>

                  <Form.Control
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) =>
                      setEmail(e.target.value)
                    }
                    required
                  />

                </Form.Group>


                {/* PASSWORD */}

                <Form.Group className="mb-3">

                  <Form.Label>
                    Password
                  </Form.Label>

                  <Form.Control
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) =>
                      setPassword(e.target.value)
                    }
                    required
                  />

                </Form.Group>


                {/* REGISTER BUTTON */}

                <Button
                  type="submit"
                  variant="primary"
                  className="w-100"
                  disabled={loading}
                >

                  {loading ? (
                    <>
                      <Spinner
                        size="sm"
                        className="me-2"
                      />

                      Registering...
                    </>
                  ) : (
                    "Register"
                  )}

                </Button>

              </Form>


              <div className="text-center mt-3">

                Already have an account?{" "}

                <Link to="/login">
                  Login
                </Link>

              </div>

            </Card.Body>

          </Card>

        </Col>

      </Row>

    </Container>
  );
};

export default Register;