import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";
import "./Dashboard.css";

function ClientDashboard() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const user = JSON.parse(
    localStorage.getItem("user") || "null"
  );


  // ========================================
  // LOAD DASHBOARD
  // ========================================

  const loadDashboard = async () => {
    try {
      setLoading(true);
      setError("");

      // Products
      const productsResponse =
        await api.get("/products");

      const productData =
        productsResponse.data;

      if (Array.isArray(productData)) {
        setProducts(productData);
      } else if (
        Array.isArray(productData?.products)
      ) {
        setProducts(productData.products);
      } else {
        setProducts([]);
      }


      // Orders
      try {
        const ordersResponse =
          await api.get("/orders/my-orders");

        const orderData =
          ordersResponse.data;

        if (Array.isArray(orderData)) {
          setOrders(orderData);
        } else if (
          Array.isArray(orderData?.orders)
        ) {
          setOrders(orderData.orders);
        } else {
          setOrders([]);
        }

      } catch (orderError) {
        console.warn(
          "Orders could not be loaded:",
          orderError
        );

        setOrders([]);
      }

    } catch (error) {

      console.error(
        "Dashboard error:",
        error
      );

      setError(
        error.response?.data?.message ||
          "Unable to load dashboard."
      );

    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    async function load() {
      await loadDashboard();
    }
    load();
  }, []);


  // ========================================
  // LOADING
  // ========================================

  if (loading) {
    return (
      <div className="client-dashboard-page">
        <div className="client-loading">
          <div className="loading-spinner"></div>
          <p>Loading your dashboard...</p>
        </div>
      </div>
    );
  }


  // ========================================
  // ERROR
  // ========================================

  if (error) {
    return (
      <div className="client-dashboard-page">

        <div className="client-error">

          <div className="error-icon">
            ⚠️
          </div>

          <h2>
            Something went wrong
          </h2>

          <p>
            {error}
          </p>

          <button
            onClick={loadDashboard}
            className="retry-button"
          >
            Try Again
          </button>

        </div>

      </div>
    );
  }


  // ========================================
  // DATA
  // ========================================

  const availableProducts =
    products.filter(
      (product) =>
        Number(product.quantity) > 0
    ).length;


  const totalProducts =
    products.length;


  const totalOrders =
    orders.length;


  const recentProducts =
    products.slice(0, 4);


  const recentOrders =
    orders.slice(0, 5);


  // ========================================
  // PAGE
  // ========================================

  return (
    <div className="client-dashboard-page">


      {/* ================================= */}
      {/* WELCOME SECTION */}
      {/* ================================= */}

      <section className="client-welcome">

        <div className="welcome-content">

          <span className="welcome-label">
            CLIENT PORTAL
          </span>

          <h1>
            Welcome back,
            <span>
              {" "}
              {user?.username || "Client"}
            </span>
          </h1>

          <p>
            Browse our inventory, place orders,
            and keep track of your purchases.
          </p>

        </div>


        <div className="welcome-action">

          <Link
            to="/client/products"
            className="shop-button"
          >
            <span>🛍️</span>
            Browse Products
          </Link>

        </div>

      </section>


      {/* ================================= */}
      {/* STATISTICS */}
      {/* ================================= */}

      <section className="client-stats">


        {/* AVAILABLE */}

        <div className="client-stat-card">

          <div className="stat-card-icon products-icon">
            📦
          </div>

          <div className="stat-card-info">

            <span>
              Available Products
            </span>

            <strong>
              {availableProducts}
            </strong>

            <small>
              Currently in stock
            </small>

          </div>

        </div>


        {/* TOTAL PRODUCTS */}

        <div className="client-stat-card">

          <div className="stat-card-icon inventory-icon">
            🏷️
          </div>

          <div className="stat-card-info">

            <span>
              Total Products
            </span>

            <strong>
              {totalProducts}
            </strong>

            <small>
              Products in catalog
            </small>

          </div>

        </div>


        {/* ORDERS */}

        <div className="client-stat-card">

          <div className="stat-card-icon orders-icon">
            🛒
          </div>

          <div className="stat-card-info">

            <span>
              My Orders
            </span>

            <strong>
              {totalOrders}
            </strong>

            <small>
              Orders placed
            </small>

          </div>

        </div>

      </section>


      {/* ================================= */}
      {/* AVAILABLE PRODUCTS */}
      {/* ================================= */}

      <section className="client-section">


        <div className="section-heading">

          <div>

            <span className="section-label">
              SHOP
            </span>

            <h2>
              Available Products
            </h2>

            <p>
              Discover products currently
              available for purchase.
            </p>

          </div>


          <Link
            to="/client/products"
            className="view-all-link"
          >
            View all
            <span>→</span>
          </Link>

        </div>


        {recentProducts.length === 0 ? (

          <div className="client-empty">

            <div className="empty-icon">
              📦
            </div>

            <h3>
              No products available
            </h3>

            <p>
              There are currently no products
              available in the inventory.
            </p>

          </div>

        ) : (

          <div className="client-product-grid">

            {recentProducts.map(
              (product) => {

                const price =
                  Number(product.price) || 0;

                const stock =
                  Number(product.quantity) || 0;


                return (

                  <div
                    className="client-product-card"
                    key={product.id}
                  >


                    {/* IMAGE */}

                    <div className="client-product-image">

                      {product.image ? (

                        <img
                          src={product.image}
                          alt={product.name}
                        />

                      ) : (

                        <span>
                          📦
                        </span>

                      )}

                    </div>


                    {/* INFO */}

                    <div className="client-product-info">

                      <h3>
                        {product.name}
                      </h3>

                      <p>
                        {product.description ||
                          "Quality inventory product."}
                      </p>


                      <div className="product-card-bottom">

                        <div>

                          <span>
                            Price
                          </span>

                          <strong>
                            Rs.{" "}
                            {price.toLocaleString()}
                          </strong>

                        </div>


                        <span
                          className={
                            stock > 0
                              ? "stock-badge available"
                              : "stock-badge unavailable"
                          }
                        >
                          {stock > 0
                            ? `${stock} left`
                            : "Out of stock"}
                        </span>

                      </div>

                    </div>

                  </div>

                );

              }
            )}

          </div>

        )}

      </section>


      {/* ================================= */}
      {/* ORDERS */}
      {/* ================================= */}

      <section className="client-section">


        <div className="section-heading">

          <div>

            <span className="section-label">
              ORDERS
            </span>

            <h2>
              Recent Orders
            </h2>

            <p>
              Keep track of your latest orders.
            </p>

          </div>


          <Link
            to="/client/orders"
            className="view-all-link"
          >
            View all
            <span>→</span>
          </Link>

        </div>


        {recentOrders.length === 0 ? (

          <div className="client-empty order-empty">

            <div className="empty-icon">
              🛒
            </div>

            <h3>
              No orders yet
            </h3>

            <p>
              Your orders will appear here
              after you make a purchase.
            </p>

            <Link
              to="/client/products"
              className="empty-action"
            >
              Start Shopping
            </Link>

          </div>

        ) : (

          <div className="client-orders-list">

            {recentOrders.map(
              (order) => (

                <div
                  className="client-order-card"
                  key={order.id}
                >

                  <div className="order-icon">
                    🛍️
                  </div>


                  <div className="order-main">

                    <strong>
                      Order #{order.id}
                    </strong>

                    <span>
                      Quantity:{" "}
                      {order.quantity}
                    </span>

                  </div>


                  <div className="order-date">

                    {order.createdAt
                      ? new Date(
                          order.createdAt
                        ).toLocaleDateString()
                      : "Recently"}

                  </div>


                  <span
                    className={`order-status ${
                      order.status || "pending"
                    }`}
                  >
                    {order.status ||
                      "Pending"}
                  </span>

                </div>

              )
            )}

          </div>

        )}

      </section>

    </div>
  );
}

export default ClientDashboard;