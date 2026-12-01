import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Container,
  Card,
  Table,
  Button,
  Alert,
  Spinner,
  Form
} from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const AdminOrders = () => {

  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const token = localStorage.getItem("token");

  const config = {
    headers: {
      Authorization: `Bearer ${token}`
    }
  };


  // ==========================================
  // GET ALL ORDERS
  // ==========================================

  useEffect(() => {

    if (!token) {
      navigate("/login");
      return;
    }

    fetchOrders();

  }, []);


  const fetchOrders = async () => {

    try {

      setLoading(true);
      setError("");

      const response = await axios.get(
        "http://localhost:8080/orders",
        config
      );

      console.log("Admin orders:", response.data);

      setOrders(response.data);

    } catch (error) {

      console.error("Orders error:", error);

      if (error.response?.status === 401) {

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/login");

      } else if (error.response?.status === 403) {

        setError(
          "Access denied. Admin access required."
        );

      } else {

        setError(
          "Unable to load orders."
        );
      }

    } finally {

      setLoading(false);

    }
  };


  // ==========================================
  // UPDATE STATUS
  // ==========================================

  const updateStatus = async (
    orderId,
    status
  ) => {

    try {

      setError("");
      setSuccess("");

      await axios.put(
        `http://localhost:8080/orders/${orderId}/status`,
        null,
        {
          params: {
            status: status
          },
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setSuccess(
        `Order #${orderId} status updated to ${status}.`
      );

      fetchOrders();

    } catch (error) {

      console.error(
        "Update status error:",
        error
      );

      setError(
        error.response?.data?.message ||
        "Unable to update order status."
      );
    }
  };


  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {

    return (
      <Container className="text-center mt-5">

        <Spinner animation="border" />

        <p className="mt-3">
          Loading orders...
        </p>

      </Container>
    );
  }


  return (

    <Container className="mt-4 mb-5">

      <h2 className="text-center mb-4">
        Admin - Manage Orders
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


      {orders.length === 0 ? (

        <Alert variant="info">
          No orders found.
        </Alert>

      ) : (

        <Card className="shadow-sm">

          <Card.Body>

            <Table
              responsive
              striped
              bordered
              hover
              className="align-middle"
            >

              <thead>

                <tr>

                  <th>Order ID</th>

                  <th>Customer</th>

                  <th>Order Date</th>

                  <th>Total</th>

                  <th>Status</th>

                  <th>Items</th>

                </tr>

              </thead>


              <tbody>

                {orders.map((order) => (

                  <tr key={order.id}>

                    <td>
                      #{order.id}
                    </td>


                    <td>

                      {order.user?.email ||
                        "Customer"}

                    </td>


                    <td>

                      {order.orderDate
                        ? new Date(
                            order.orderDate
                          ).toLocaleString()
                        : "-"}

                    </td>


                    <td>

                      ₹{order.totalAmount}

                    </td>


                    <td>

                      <Form.Select
                        value={
                          order.status || "PLACED"
                        }
                        onChange={(e) =>
                          updateStatus(
                            order.id,
                            e.target.value
                          )
                        }
                      >

                        <option value="PLACED">
                          PLACED
                        </option>

                        <option value="CONFIRMED">
                          CONFIRMED
                        </option>

                        <option value="SHIPPED">
                          SHIPPED
                        </option>

                        <option value="DELIVERED">
                          DELIVERED
                        </option>

                        <option value="CANCELLED">
                          CANCELLED
                        </option>

                      </Form.Select>

                    </td>


                    <td>

                      {order.orderItems?.length || 0}

                      {" "}items

                    </td>

                  </tr>

                ))}

              </tbody>

            </Table>

          </Card.Body>

        </Card>

      )}

    </Container>
  );
};

export default AdminOrders;