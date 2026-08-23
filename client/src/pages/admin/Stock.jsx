import { useEffect, useState } from "react";
import api from "../../services/api";
import "../Stock.css";

function Stock() {
  const [products, setProducts] = useState([]);
  const [transactions, setTransactions] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [showModal, setShowModal] = useState(false);

  const [formData, setFormData] = useState({
    productId: "",
    type: "IN",
    quantity: "",
    note: "",
  });

  // =========================================
  // FETCH PRODUCTS
  // =========================================

  const fetchProducts = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await api.get("/products", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setProducts(response.data.products || []);
    } catch (error) {
      console.error("Fetch products error:", error);

      setError(
        error.response?.data?.message ||
          "Failed to load products."
      );
    }
  };

  // =========================================
  // FETCH TRANSACTIONS
  // =========================================

  const fetchTransactions = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await api.get("/stock", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      console.log(
        "STOCK API RESPONSE:",
        response.data
      );

      setTransactions(
        response.data.transactions || []
      );
    } catch (error) {
      console.error(
        "Fetch transactions error:",
        error
      );

      setError(
        error.response?.data?.message ||
          "Failed to load stock transactions."
      );
    }
  };

  // =========================================
  // LOAD DATA
  // =========================================

  const fetchData = async () => {
    setLoading(true);

    await Promise.all([
      fetchProducts(),
      fetchTransactions(),
    ]);

    setLoading(false);
  };

  useEffect(() => {
    async function load() {
      await fetchData();
    }
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // =========================================
  // FORM INPUT
  // =========================================

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setError("");
    setSuccess("");
  };

  // =========================================
  // OPEN MODAL
  // =========================================

  const openModal = () => {
    setFormData({
      productId:
        products.length > 0
          ? products[0].id
          : "",
      type: "IN",
      quantity: "",
      note: "",
    });

    setError("");
    setSuccess("");

    setShowModal(true);
  };

  // =========================================
  // CLOSE MODAL
  // =========================================

  const closeModal = () => {
    if (saving) {
      return;
    }

    setShowModal(false);

    setFormData({
      productId: "",
      type: "IN",
      quantity: "",
      note: "",
    });
  };

  // =========================================
  // SUBMIT STOCK TRANSACTION
  // =========================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!formData.productId) {
      setError("Please select a product.");
      return;
    }

    if (!formData.quantity) {
      setError("Please enter a quantity.");
      return;
    }

    if (Number(formData.quantity) <= 0) {
      setError(
        "Quantity must be greater than 0."
      );
      return;
    }

    // Check stock before OUT
    if (formData.type === "OUT") {
      const selectedProduct =
        products.find(
          (product) =>
            product.id ===
            Number(formData.productId)
        );

      if (
        selectedProduct &&
        Number(formData.quantity) >
          Number(selectedProduct.quantity)
      ) {
        setError(
          `Insufficient stock. Available stock: ${selectedProduct.quantity}`
        );

        return;
      }
    }

    try {
      setSaving(true);

      const token =
        localStorage.getItem("token");

      await api.post(
        "/stock",
        {
          productId: Number(
            formData.productId
          ),
          type: formData.type,
          quantity: Number(
            formData.quantity
          ),
          note: formData.note,
        },
        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }
      );

      setSuccess(
        `Stock ${
          formData.type === "IN"
            ? "added"
            : "removed"
        } successfully.`
      );

      await fetchData();

      setTimeout(() => {
        setShowModal(false);

        setFormData({
          productId: "",
          type: "IN",
          quantity: "",
          note: "",
        });

        setSuccess("");
      }, 700);

    } catch (error) {
      console.error(
        "Stock transaction error:",
        error
      );

      setError(
        error.response?.data?.message ||
          "Failed to process stock transaction."
      );
    } finally {
      setSaving(false);
    }
  };

  // =========================================
  // CALCULATIONS
  // =========================================

  const totalProducts =
    products.length;

  const totalStock =
    products.reduce(
      (total, product) =>
        total +
        Number(product.quantity || 0),
      0
    );

  const lowStock =
    products.filter(
      (product) =>
        Number(product.quantity || 0) <= 5
    ).length;

  const totalStockIn =
    transactions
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

  const totalStockOut =
    transactions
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
  // FORMAT DATE
  // =========================================

  const formatDate = (date) => {
    if (!date) {
      return "-";
    }

    return new Date(date).toLocaleString();
  };

  // =========================================
  // LOADING
  // =========================================

  if (loading) {
    return (
      <div className="stock-page">
        <div className="stock-loading">
          Loading stock data...
        </div>
      </div>
    );
  }

  // =========================================
  // PAGE
  // =========================================

  return (
    <div className="stock-page">

      {/* HEADER */}

      <div className="stock-header">

        <div>
          <h1>Stock Management</h1>

          <p>
            Manage stock movements and
            inventory quantities.
          </p>
        </div>

        <button
          className="stock-add-button"
          onClick={openModal}
          disabled={products.length === 0}
        >
          <span>+</span>
          Stock Movement
        </button>

      </div>


      {/* ERROR */}

      {error && !showModal && (
        <div className="stock-error">
          {error}
        </div>
      )}


      {/* STATS */}

      <div className="stock-stats">

        <div className="stock-stat-card">

          <div className="stock-stat-icon">
            📦
          </div>

          <div>
            <span>Total Products</span>

            <strong>
              {totalProducts}
            </strong>
          </div>

        </div>


        <div className="stock-stat-card">

          <div className="stock-stat-icon">
            📊
          </div>

          <div>
            <span>Total Stock</span>

            <strong>
              {totalStock}
            </strong>
          </div>

        </div>


        <div className="stock-stat-card">

          <div className="stock-stat-icon">
            ⚠️
          </div>

          <div>
            <span>Low Stock</span>

            <strong>
              {lowStock}
            </strong>
          </div>

        </div>


        <div className="stock-stat-card">

          <div className="stock-stat-icon">
            🔄
          </div>

          <div>
            <span>Transactions</span>

            <strong>
              {transactions.length}
            </strong>
          </div>

        </div>

      </div>


      {/* IN / OUT SUMMARY */}

      <div className="stock-summary">

        <div className="stock-summary-card stock-in-summary">

          <div>
            <span>Stock In</span>

            <strong>
              +{totalStockIn}
            </strong>
          </div>

          <span className="summary-label">
            Units added
          </span>

        </div>


        <div className="stock-summary-card stock-out-summary">

          <div>
            <span>Stock Out</span>

            <strong>
              -{totalStockOut}
            </strong>
          </div>

          <span className="summary-label">
            Units removed
          </span>

        </div>

      </div>


      {/* TRANSACTIONS */}

      <div className="stock-card">

        <div className="stock-card-header">

          <div>
            <h2>
              Stock Transactions
            </h2>

            <p>
              Recent inventory movements.
            </p>
          </div>

        </div>


        <div className="stock-table-wrapper">

          <table className="stock-table">

            <thead>

              <tr>
                <th>PRODUCT</th>
                <th>TYPE</th>
                <th>QUANTITY</th>
                <th>NOTE</th>
                <th>CURRENT STOCK</th>
                <th>DATE</th>
              </tr>

            </thead>


            <tbody>

              {transactions.length === 0 ? (

                <tr>

                  <td
                    colSpan="6"
                    className="empty-stock"
                  >

                    <div>

                      <div className="empty-stock-icon">
                        📦
                      </div>

                      <h3>
                        No stock transactions
                      </h3>

                      <p>
                        Add your first stock
                        movement to get started.
                      </p>

                    </div>

                  </td>

                </tr>

              ) : (

                transactions.map(
                  (transaction) => (

                    <tr
                      key={
                        transaction.id
                      }
                    >

                      {/* PRODUCT */}

                      <td>

                        <div className="stock-product">

                          <div className="stock-product-icon">
                            📦
                          </div>

                          <div>

                            <strong>
                              {
                                transaction
                                  .Product
                                  ?.name ||
                                "Unknown Product"
                              }
                            </strong>

                            <small>
                              Product #
                              {
                                transaction.productId
                              }
                            </small>

                          </div>

                        </div>

                      </td>


                      {/* TYPE */}

                      <td>

                        {transaction.type ===
                        "IN" ? (

                          <span className="stock-type in">
                            ↑ Stock In
                          </span>

                        ) : (

                          <span className="stock-type out">
                            ↓ Stock Out
                          </span>

                        )}

                      </td>


                      {/* QUANTITY */}

                      <td>

                        <strong
                          className={
                            transaction.type ===
                            "IN"
                              ? "quantity-in"
                              : "quantity-out"
                          }
                        >
                          {transaction.type ===
                          "IN"
                            ? "+"
                            : "-"}
                          {
                            transaction.quantity
                          }
                        </strong>

                      </td>


                      {/* NOTE */}

                      <td>

                        <span className="stock-note">

                          {transaction.note ||
                            "—"}

                        </span>

                      </td>


                      {/* CURRENT STOCK */}

                      <td>

                        <span className="current-stock">

                          {
                            transaction
                              .Product
                              ?.quantity ??
                            "-"
                          }

                        </span>

                      </td>


                      {/* DATE */}

                      <td>

                        <span className="stock-date">

                          {formatDate(
                            transaction.createdAt
                          )}

                        </span>

                      </td>

                    </tr>

                  )
                )

              )}

            </tbody>

          </table>

        </div>

      </div>


      {/* STOCK MODAL */}

      {showModal && (

        <div
          className="stock-modal-overlay"
          onMouseDown={(e) => {

            if (
              e.target ===
                e.currentTarget &&
              !saving
            ) {
              closeModal();
            }

          }}
        >

          <div className="stock-modal">

            {/* MODAL HEADER */}

            <div className="stock-modal-header">

              <div>

                <h2>
                  Stock Movement
                </h2>

                <p>
                  Add or remove inventory stock.
                </p>

              </div>


              <button
                className="stock-modal-close"
                onClick={closeModal}
                disabled={saving}
              >
                ×
              </button>

            </div>


            {/* FORM */}

            <form
              className="stock-form"
              onSubmit={handleSubmit}
            >

              {/* PRODUCT */}

              <div className="stock-field">

                <label>
                  Product
                  <span>*</span>
                </label>

                <select
                  name="productId"
                  value={
                    formData.productId
                  }
                  onChange={
                    handleChange
                  }
                  required
                >

                  <option value="">
                    Select a product
                  </option>

                  {products.map(
                    (product) => (

                      <option
                        key={product.id}
                        value={product.id}
                      >
                        {product.name}
                        {" "}
                        — Current stock:
                        {" "}
                        {product.quantity}
                      </option>

                    )
                  )}

                </select>

              </div>


              {/* TYPE */}

              <div className="stock-field">

                <label>
                  Transaction Type
                  <span>*</span>
                </label>

                <div className="stock-type-selector">

                  <button
                    type="button"
                    className={
                      formData.type ===
                      "IN"
                        ? "type-option active-in"
                        : "type-option"
                    }
                    onClick={() =>
                      setFormData({
                        ...formData,
                        type: "IN",
                      })
                    }
                  >
                    <span>↑</span>

                    <div>
                      <strong>
                        Stock In
                      </strong>

                      <small>
                        Add inventory
                      </small>
                    </div>

                  </button>


                  <button
                    type="button"
                    className={
                      formData.type ===
                      "OUT"
                        ? "type-option active-out"
                        : "type-option"
                    }
                    onClick={() =>
                      setFormData({
                        ...formData,
                        type: "OUT",
                      })
                    }
                  >
                    <span>↓</span>

                    <div>
                      <strong>
                        Stock Out
                      </strong>

                      <small>
                        Remove inventory
                      </small>
                    </div>

                  </button>

                </div>

              </div>


              {/* QUANTITY */}

              <div className="stock-field">

                <label>
                  Quantity
                  <span>*</span>
                </label>

                <input
                  type="number"
                  name="quantity"
                  value={
                    formData.quantity
                  }
                  onChange={
                    handleChange
                  }
                  min="1"
                  placeholder="Enter quantity"
                  required
                />

              </div>


              {/* NOTE */}

              <div className="stock-field">

                <label>
                  Note
                </label>

                <textarea
                  name="note"
                  value={
                    formData.note
                  }
                  onChange={
                    handleChange
                  }
                  rows="3"
                  placeholder="e.g. New shipment, customer order..."
                />

              </div>


              {/* FORM ERROR */}

              {error && (
                <div className="stock-modal-error">
                  {error}
                </div>
              )}


              {/* SUCCESS */}

              {success && (
                <div className="stock-modal-success">
                  {success}
                </div>
              )}


              {/* ACTIONS */}

              <div className="stock-modal-actions">

                <button
                  type="button"
                  className="stock-cancel-button"
                  onClick={closeModal}
                  disabled={saving}
                >
                  Cancel
                </button>


                <button
                  type="submit"
                  className={
                    formData.type ===
                    "IN"
                      ? "stock-submit-in"
                      : "stock-submit-out"
                  }
                  disabled={saving}
                >

                  {saving
                    ? "Processing..."
                    : formData.type ===
                      "IN"
                    ? "Add Stock"
                    : "Remove Stock"}

                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}

export default Stock;