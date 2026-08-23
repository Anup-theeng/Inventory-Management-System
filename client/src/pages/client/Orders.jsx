import { useEffect, useState } from "react";
import api from "../../services/api";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/orders/my-orders");

      const data = response.data;

      if (Array.isArray(data)) {
        setOrders(data);
      } else if (Array.isArray(data?.orders)) {
        setOrders(data.orders);
      } else {
        setOrders([]);
      }
    } catch (err) {
      console.error("Fetch orders error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to load orders."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    async function load() {
      await fetchOrders();
    }
    load();
  }, []);

  const formatDate = (date) => {
    if (!date) return "-";
    return new Date(date).toLocaleDateString();
  };

  if (loading) {
    return (
      <div className="client-orders">
        <div className="client-page-header">
          <div>
            <h1>My Orders</h1>
            <p>Loading orders...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="client-orders">

      <div className="client-page-header">
        <div>
          <h1>My Orders</h1>
          <p>View and track your orders.</p>
        </div>
      </div>

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      {!error && orders.length === 0 && (
        <div className="empty-orders">

          <div className="empty-icon">
            🛒
          </div>

          <h2>No orders yet</h2>

          <p>
            Your orders will appear here after
            you purchase a product.
          </p>

        </div>
      )}

      {orders.length > 0 && (
        <div className="orders-table-wrapper">
          <table className="orders-table">
            <thead>
              <tr>
                <th>ORDER</th>
                <th>PRODUCT</th>
                <th>QUANTITY</th>
                <th>TOTAL</th>
                <th>STATUS</th>
                <th>DATE</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id}>
                  <td>
                    <strong>#{order.id}</strong>
                  </td>
                  <td>
                    {order.Product?.name || "Unknown"}
                  </td>
                  <td>{order.quantity}</td>
                  <td>
                    Rs.{" "}
                    {Number(
                      order.totalPrice || 0
                    ).toLocaleString()}
                  </td>
                  <td>
                    <span
                      className={`order-status ${
                        order.status || "pending"
                      }`}
                    >
                      {order.status || "Pending"}
                    </span>
                  </td>
                  <td>
                    {formatDate(order.createdAt)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

    </div>
  );
}

export default Orders;
