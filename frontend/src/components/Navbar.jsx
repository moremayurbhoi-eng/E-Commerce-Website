import React, { useState } from "react";

import {
  Navbar as BootstrapNavbar,
  Container,
  Nav,
  Form,
  Button
} from "react-bootstrap";

import {
  Link,
  useNavigate,
  useLocation
} from "react-router-dom";


const Navbar = () => {

  const navigate = useNavigate();

  // This makes Navbar re-render whenever the URL changes
  const location = useLocation();


  const [search, setSearch] = useState("");


  // ==========================================
  // GET LOGIN INFORMATION
  // ==========================================

  const token = localStorage.getItem("token");

  const role =
    localStorage.getItem("role")?.trim().toUpperCase();


  const isAdmin = role === "ADMIN";


  // ==========================================
  // SEARCH
  // ==========================================

  const handleSearch = (e) => {

    e.preventDefault();

    const value = search.trim();

    if (value) {

      navigate(
        `/products?search=${encodeURIComponent(value)}`
      );

    } else {

      navigate("/products");

    }

  };


  // ==========================================
  // LOGOUT
  // ==========================================

  const handleLogout = () => {

    localStorage.removeItem("token");

    localStorage.removeItem("user");

    localStorage.removeItem("role");


    alert("Logout successful!");


    navigate("/login");

  };


  return (

    <BootstrapNavbar
      bg="dark"
      variant="dark"
      expand="lg"
    >

      <Container>


        {/* ================================= */}
        {/* LOGO */}
        {/* ================================= */}

        <BootstrapNavbar.Brand
          as={Link}
          to="/"
        >
          ShopZone
        </BootstrapNavbar.Brand>


        {/* ================================= */}
        {/* MOBILE TOGGLE */}
        {/* ================================= */}

        <BootstrapNavbar.Toggle
          aria-controls="main-navbar"
        />


        <BootstrapNavbar.Collapse
          id="main-navbar"
        >


          {/* ================================= */}
          {/* SEARCH */}
          {/* ================================= */}

          <Form
            className="d-flex mx-auto"
            style={{
              width: "50%"
            }}
            onSubmit={handleSearch}
          >

            <Form.Control
              type="search"
              placeholder="Search products..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />

            <Button
              variant="primary"
              className="ms-2"
              type="submit"
            >
              Search
            </Button>

          </Form>


          {/* ================================= */}
          {/* NAVIGATION */}
          {/* ================================= */}

          <Nav>


            {/* HOME */}

            <Nav.Link
              as={Link}
              to="/"
            >
              Home
            </Nav.Link>


            {/* PRODUCTS */}

            <Nav.Link
              as={Link}
              to="/products"
            >
              Products
            </Nav.Link>


            {/* ================================= */}
            {/* LOGGED-IN USER */}
            {/* ================================= */}

            {token && (

              <>


                {/* CART */}

                <Nav.Link
                  as={Link}
                  to="/cart"
                >
                  Cart
                </Nav.Link>


                {/* MY ORDERS */}

                <Nav.Link
                  as={Link}
                  to="/orders"
                >
                  My Orders
                </Nav.Link>


                {/* ================================= */}
                {/* ADMIN DASHBOARD */}
                {/* ================================= */}

                {isAdmin && (

                  <Nav.Link
                    as={Link}
                    to="/admin"
                  >
                    Admin Dashboard
                  </Nav.Link>

                )}


                {/* ================================= */}
                {/* LOGOUT */}
                {/* ================================= */}

                <Button
                  variant="outline-light"
                  className="ms-2"
                  onClick={handleLogout}
                >
                  Logout
                </Button>

              </>

            )}


            {/* ================================= */}
            {/* NOT LOGGED IN */}
            {/* ================================= */}

            {!token && (

              <>


                {/* LOGIN */}

                <Nav.Link
                  as={Link}
                  to="/login"
                >
                  Login
                </Nav.Link>


                {/* REGISTER */}

                <Nav.Link
                  as={Link}
                  to="/register"
                >
                  Register
                </Nav.Link>

              </>

            )}

          </Nav>

        </BootstrapNavbar.Collapse>

      </Container>

    </BootstrapNavbar>

  );

};

export default Navbar;