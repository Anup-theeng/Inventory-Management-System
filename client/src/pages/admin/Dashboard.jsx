import { useEffect, useState } from "react";
import api from "../../services/api";
import "../Dashboard.css";

function Dashboard() {
  const [products, setProducts] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [transactions, setTransactions] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // =========================================
  // FETCH DASHBOARD DATA
  // =========================================

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };

      const [productsResponse, suppliersResponse, stockResponse] =
        await Promise.all([
          api.get("/products", config),
          api.get("/suppliers", config),
          api.get("/stock", config),
        ]);

      setProducts(productsResponse.data.products || []);
      setSuppliers(suppliersResponse.data.suppliers || []);
      setTransactions(stockResponse.data.transactions || []);
    } catch (error) {
      console.error("Dashboard fetch error:", error);

      setError(
        error.response?.data?.message ||
          "Failed to load dashboard data."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    async function load() {
      await fetchDashboardData();
    }
    load();
  }, []);

  // =========================================
  // CALCULATIONS
  // =========================================

  const totalProducts = products.length;

  const totalStock = products.reduce(
    (total, product) =>
      total + Number(product.quantity || 0),
    0
  );

  const lowStock = products.filter(
    (product) =>
      Number(product.quantity || 0) <= 5
  ).length;

  const totalSuppliers = suppliers.length;

  // =========================================
  // RECENT PRODUCTS
  // =========================================

  const recentProducts = products.slice(0, 5);

  // =========================================
  // STOCK MOVEMENTS
  // =========================================

  const totalStockIn = transactions
    .filter(
      (transaction) =>
        transaction.type === "IN"
    )
    .reduce(
      (total, transaction) =>
        total +
        Number(transaction.quantity || 0),
      0
    );

  const totalStockOut = transactions
    .filter(
      (transaction) =>
        transaction.type === "OUT"
    )
    .reduce(
      (total, transaction) =>
        total +
        Number(transaction.quantity || 0),
      0
    );

  // =========================================
  // STATUS
  // =========================================

  const getStockStatus = (quantity) => {
    const stock = Number(quantity || 0);

    if (stock === 0) {
      return {
        text: "Out of Stock",
        className: "out",
      };
    }

    if (stock <= 5) {
      return {
        text: "Low Stock",
        className: "low",
      };
    }

    return {
      text: "In Stock",
      className: "good",
    };
  };

  // =========================================
  // LOADING
  // =========================================

  if (loading) {
    return (
      <div className="dashboard-page">
        <div className="dashboard-loading">
          Loading dashboard...
        </div>
      </div>
    );
  }

  // =========================================
  // PAGE
  // =========================================

  return (
    <div className="dashboard-page">

      {/* HEADER */}

      <div className="dashboard-header">

        <div>
          <h1>Dashboard</h1>

          <p>
            Overview of your inventory management system.
          </p>
        </div>

        <button
          className="refresh-button"
          onClick={fetchDashboardData}
        >
          ↻ Refresh
        </button>

      </div>


      {/* ERROR */}

      {error && (
        <div className="dashboard-error">
          {error}
        </div>
      )}


      {/* STAT CARDS */}

      <div className="dashboard-stats">

        {/* PRODUCTS */}

        <div className="dashboard-stat-card">

          <div className="dashboard-stat-icon products-icon">
            📦
          </div>

          <div className="dashboard-stat-content">

            <span>Total Products</span>

            <strong>
              {totalProducts}
            </strong>

            <small>
              Products in inventory
            </small>

          </div>

        </div>


        {/* STOCK */}

        <div className="dashboard-stat-card">

          <div className="dashboard-stat-icon stock-icon">
            📊
          </div>

          <div className="dashboard-stat-content">

            <span>Total Stock</span>

            <strong>
              {totalStock}
            </strong>

            <small>
              Units available
            </small>

          </div>

        </div>


        {/* LOW STOCK */}

        <div className="dashboard-stat-card">

          <div className="dashboard-stat-icon warning-icon">
            ⚠️
          </div>

          <div className="dashboard-stat-content">

            <span>Low Stock</span>

            <strong>
              {lowStock}
            </strong>

            <small>
              Products need attention
            </small>

          </div>

        </div>


        {/* SUPPLIERS */}

        <div className="dashboard-stat-card">

          <div className="dashboard-stat-icon supplier-icon">
            🚚
          </div>

          <div className="dashboard-stat-content">

            <span>Total Suppliers</span>

            <strong>
              {totalSuppliers}
            </strong>

            <small>
              Registered suppliers
            </small>

          </div>

        </div>

      </div>


      {/* STOCK SUMMARY */}

      <div className="dashboard-summary">

        <div className="summary-box stock-in-box">

          <div className="summary-box-icon">
            ↑
          </div>

          <div>
            <span>Stock In</span>

            <strong>
              +{totalStockIn}
            </strong>

            <small>
              Units added
            </small>
          </div>

        </div>


        <div className="summary-box stock-out-box">

          <div className="summary-box-icon">
            ↓
          </div>

          <div>
            <span>Stock Out</span>

            <strong>
              -{totalStockOut}
            </strong>

            <small>
              Units removed
            </small>
          </div>

        </div>


        <div className="summary-box transaction-box">

          <div className="summary-box-icon">
            🔄
          </div>

          <div>
            <span>Transactions</span>

            <strong>
              {transactions.length}
            </strong>

            <small>
              Stock movements
            </small>
          </div>

        </div>

      </div>


      {/* RECENT PRODUCTS */}

      <div className="dashboard-card">

        <div className="dashboard-card-header">

          <div>
            <h2>Recent Products</h2>

            <p>
              Recently added products in your inventory.
            </p>
          </div>

        </div>


        <div className="dashboard-table-wrapper">

          <table className="dashboard-table">

            <thead>

              <tr>
                <th>PRODUCT</th>
                <th>DESCRIPTION</th>
                <th>PRICE</th>
                <th>STOCK</th>
                <th>STATUS</th>
              </tr>

            </thead>


            <tbody>

              {recentProducts.length === 0 ? (

                <tr>

                  <td
                    colSpan="5"
                    className="dashboard-empty"
                  >

                    <div className="dashboard-empty-icon">
                      📦
                    </div>

                    <h3>
                      No products found
                    </h3>

                    <p>
                      Add a product to see it here.
                    </p>

                  </td>

                </tr>

              ) : (

                recentProducts.map((product) => {

                  const status =
                    getStockStatus(
                      product.quantity
                    );

                  return (
                    <tr key={product.id}>

                      {/* PRODUCT */}

                      <td>

                        <div className="dashboard-product">

                          <div className="dashboard-product-avatar">
                            {product.name
                              ?.charAt(0)
                              ?.toUpperCase()}
                          </div>

                          <div>

                            <strong>
                              {product.name}
                            </strong>

                            <small>
                              ID #{product.id}
                            </small>

                          </div>

                        </div>

                      </td>


                      {/* DESCRIPTION */}

                      <td>

                        <span className="dashboard-description">

                          {product.description ||
                            "No description"}

                        </span>

                      </td>


                      {/* PRICE */}

                      <td>

                        <strong>
                          Rs.{" "}
                          {Number(
                            product.price || 0
                          ).toLocaleString()}
                        </strong>

                      </td>


                      {/* STOCK */}

                      <td>

                        <span className="dashboard-quantity">
                          {product.quantity}
                        </span>

                      </td>


                      {/* STATUS */}

                      <td>

                        <span
                          className={`dashboard-status ${status.className}`}
                        >
                          <span></span>
                          {status.text}
                        </span>

                      </td>

                    </tr>
                  );
                })

              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;