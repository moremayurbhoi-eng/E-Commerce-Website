import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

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

import axios from "axios";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);


  // =====================================================
  // LOGIN
  // =====================================================

  const handleLogin = async (e) => {

    e.preventDefault();

    setError("");
    setLoading(true);

    try {

      console.log("LOGIN.JSX RUNNING");

      const response = await axios.post(
        "http://localhost:8080/auth/login",
        {
          email: email.trim(),
          password: password
        },
        {
          headers: {
            "Content-Type": "application/json"
          }
        }
      );


      console.log("Login Response:", response.data);


      // =================================================
      // GET TOKEN
      // =================================================

      const token = response.data.token;


      if (!token) {

        setError(
          "Token not received from server"
        );

        return;
      }


      // =================================================
      // GET ROLE
      // =================================================

      const role = response.data.role;


      if (!role) {

        setError(
          "User role not received from server"
        );

        return;
      }


      console.log("Logged-in role:", role);


      // =================================================
      // SAVE TOKEN
      // =================================================

      localStorage.setItem(
        "token",
        token
      );


      // =================================================
      // SAVE ROLE
      // =================================================

      localStorage.setItem(
        "role",
        role.toUpperCase()
      );


      // =================================================
      // SAVE USER INFORMATION
      // =================================================

      if (response.data.user) {

        localStorage.setItem(
          "user",
          JSON.stringify(response.data.user)
        );

      } else {

        // Save basic user information
        localStorage.setItem(
          "user",
          JSON.stringify({
            email: email.trim(),
            role: role.toUpperCase()
          })
        );

      }


      console.log(
        "Token saved:",
        localStorage.getItem("token")
      );

      console.log(
        "Role saved:",
        localStorage.getItem("role")
      );


      alert("Login successful!");


      // =================================================
      // REDIRECT BASED ON ROLE
      // =================================================

      if (role.toUpperCase() === "ADMIN") {

        console.log(
          "ADMIN LOGIN → ADMIN DASHBOARD"
        );

        navigate("/admin");

      } else {

        console.log(
          "USER LOGIN → PRODUCTS"
        );

        navigate("/products");

      }


    } catch (error) {

      console.error(
        "Login Error:",
        error
      );


      if (error.response) {

        console.log(
          "Status:",
          error.response.status
        );

        console.log(
          "Response:",
          error.response.data
        );


        if (
          error.response.status === 400 ||
          error.response.status === 401
        ) {

          setError(
            error.response.data?.message ||
            "Invalid email or password"
          );

        } else if (
          error.response.status === 404
        ) {

          setError(
            "Login API not found. Check Spring Boot URL."
          );

        } else if (
          error.response.status === 500
        ) {

          setError(
            "Server error. Check Spring Boot console."
          );

        } else {

          setError(
            error.response.data?.message ||
            "Login failed"
          );

        }

      } else if (error.request) {

        setError(
          "Unable to connect to Spring Boot server."
        );

      } else {

        setError(
          error.message ||
          "Something went wrong"
        );

      }

    } finally {

      setLoading(false);

    }

  };


  // =====================================================
  // UI
  // =====================================================

  return (

    <Container className="mt-5">

      <Row className="justify-content-center">

        <Col md={6} lg={5}>

          <Card className="shadow">

            <Card.Body className="p-4">

              <h2 className="text-center mb-4">
                ShopZone Login
              </h2>


              {error && (

                <Alert variant="danger">
                  {error}
                </Alert>

              )}


              <Form onSubmit={handleLogin}>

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


                {/* LOGIN BUTTON */}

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

                      Logging in...
                    </>

                  ) : (

                    "Login"

                  )}

                </Button>

              </Form>


              {/* REGISTER */}

              <div className="text-center mt-3">

                <span>
                  Don't have an account?{" "}
                </span>

                <Link to="/register">
                  Register
                </Link>

              </div>

            </Card.Body>

          </Card>

        </Col>

      </Row>

    </Container>

  );

}

export default Login;