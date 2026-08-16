import { useEffect, useState } from "react";
import api from "../../services/api";
import "../Products.css";

function Products() {
  const [products, setProducts] = useState([]);
  const [suppliers, setSuppliers] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Add / Edit modal
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [savingProduct, setSavingProduct] = useState(false);

  // Delete modal
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);
  const [deletingProduct, setDeletingProduct] = useState(false);

  // Form data
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    quantity: "",
    supplierId: "",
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

      console.log("PRODUCT API RESPONSE:", response.data);

      setProducts(response.data.products || []);
    } catch (error) {
      console.error("Error fetching products:", error);

      setError(
        error.response?.data?.message ||
          "Failed to load products."
      );
    }
  };

  // =========================================
  // FETCH SUPPLIERS
  // =========================================

  const fetchSuppliers = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await api.get("/suppliers", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      console.log(
        "SUPPLIER API RESPONSE:",
        response.data
      );

      setSuppliers(
        response.data.suppliers || []
      );
    } catch (error) {
      console.error(
        "Error fetching suppliers:",
        error
      );

      setError(
        error.response?.data?.message ||
          "Failed to load suppliers."
      );
    }
  };

  // =========================================
  // INITIAL LOAD
  // =========================================

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);

      await Promise.all([
        fetchProducts(),
        fetchSuppliers(),
      ]);

      setLoading(false);
    };

    loadData();
  }, []);

  // =========================================
  // HANDLE INPUT
  // =========================================

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setError("");
  };

  // =========================================
  // OPEN ADD FORM
  // =========================================

  const openAddForm = () => {
    setEditingProduct(null);

    setFormData({
      name: "",
      description: "",
      price: "",
      quantity: "",
      supplierId: "",
    });

    setError("");
    setShowForm(true);
  };

  // =========================================
  // OPEN EDIT FORM
  // =========================================

  const openEditForm = (product) => {
    setEditingProduct(product);

    setFormData({
      name: product.name || "",
      description: product.description || "",
      price: product.price ?? "",
      quantity: product.quantity ?? "",
      supplierId: product.supplierId ?? "",
    });

    setError("");
    setShowForm(true);
  };

  // =========================================
  // CLOSE FORM
  // =========================================

  const closeForm = () => {
    if (savingProduct) {
      return;
    }

    setShowForm(false);
    setEditingProduct(null);

    setFormData({
      name: "",
      description: "",
      price: "",
      quantity: "",
      supplierId: "",
    });
  };

  // =========================================
  // ADD / UPDATE PRODUCT
  // =========================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    // Validate name
    if (!formData.name.trim()) {
      setError("Product name is required.");
      return;
    }

    // Validate price
    if (
      formData.price === "" ||
      Number(formData.price) < 0
    ) {
      setError(
        "Please enter a valid product price."
      );
      return;
    }

    // Validate quantity
    if (
      formData.quantity === "" ||
      Number(formData.quantity) < 0
    ) {
      setError(
        "Please enter a valid quantity."
      );
      return;
    }

    // Supplier is REQUIRED by backend
    if (!formData.supplierId) {
      setError(
        "Please select a supplier."
      );
      return;
    }

    try {
      setSavingProduct(true);

      const token = localStorage.getItem("token");

      const productData = {
        name: formData.name.trim(),

        description:
          formData.description.trim(),

        price: Number(formData.price),

        quantity: Number(formData.quantity),

        supplierId: Number(
          formData.supplierId
        ),
      };

      console.log(
        "SENDING PRODUCT DATA:",
        productData
      );

      // UPDATE
      if (editingProduct) {
        await api.put(
          `/products/${editingProduct.id}`,
          productData,
          {
            headers: {
              Authorization:
                `Bearer ${token}`,
            },
          }
        );
      }

      // CREATE
      else {
        await api.post(
          "/products",
          productData,
          {
            headers: {
              Authorization:
                `Bearer ${token}`,
            },
          }
        );
      }

      // Close modal
      setShowForm(false);
      setEditingProduct(null);

      setFormData({
        name: "",
        description: "",
        price: "",
        quantity: "",
        supplierId: "",
      });

      // Refresh products
      await fetchProducts();

    } catch (error) {
      console.error(
        "Save product error:",
        error
      );

      console.error(
        "SERVER RESPONSE:",
        error.response?.data
      );

      setError(
        error.response?.data?.message ||
          "Failed to save product."
      );
    } finally {
      setSavingProduct(false);
    }
  };

  // =========================================
  // OPEN DELETE MODAL
  // =========================================

  const openDeleteModal = (product) => {
    setProductToDelete(product);
    setShowDeleteModal(true);
    setError("");
  };

  // =========================================
  // CLOSE DELETE MODAL
  // =========================================

  const closeDeleteModal = () => {
    if (deletingProduct) {
      return;
    }

    setShowDeleteModal(false);
    setProductToDelete(null);
  };

  // =========================================
  // DELETE PRODUCT
  // =========================================

  const handleDeleteProduct = async () => {
    if (!productToDelete) {
      return;
    }

    try {
      setDeletingProduct(true);
      setError("");

      const token = localStorage.getItem("token");

      await api.delete(
        `/products/${productToDelete.id}`,
        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }
      );

      setProducts((currentProducts) =>
        currentProducts.filter(
          (product) =>
            product.id !==
            productToDelete.id
        )
      );

      setShowDeleteModal(false);
      setProductToDelete(null);

      console.log(
        "Product deleted successfully."
      );

    } catch (error) {
      console.error(
        "Delete product error:",
        error
      );

      setError(
        error.response?.data?.message ||
          "Failed to delete product."
      );
    } finally {
      setDeletingProduct(false);
    }
  };

  // =========================================
  // LOADING
  // =========================================

  if (loading) {
    return (
      <div className="products-page">
        <div className="products-loading">
          Loading products...
        </div>
      </div>
    );
  }

  // =========================================
  // PAGE
  // =========================================

  return (
    <div className="products-page">

      {/* HEADER */}

      <div className="products-header">

        <div>
          <h1>Products</h1>

          <p>
            Manage your inventory products.
          </p>
        </div>

        <button
          className="add-product-button"
          onClick={openAddForm}
        >
          <span>+</span>
          Add Product
        </button>

      </div>


      {/* ERROR */}

      {error && (
        <div className="products-error">
          {error}
        </div>
      )}


      {/* STATISTICS */}

      <div className="product-stats">

        <div className="stat-card">

          <div className="stat-icon">
            📦
          </div>

          <div>
            <span>
              Total Products
            </span>

            <strong>
              {products.length}
            </strong>
          </div>

        </div>


        <div className="stat-card">

          <div className="stat-icon">
            📊
          </div>

          <div>
            <span>
              Total Stock
            </span>

            <strong>
              {products.reduce(
                (total, product) =>
                  total +
                  Number(
                    product.quantity || 0
                  ),
                0
              )}
            </strong>
          </div>

        </div>


        <div className="stat-card">

          <div className="stat-icon">
            ⚠️
          </div>

          <div>
            <span>
              Low Stock
            </span>

            <strong>
              {
                products.filter(
                  (product) =>
                    Number(
                      product.quantity
                    ) <= 5
                ).length
              }
            </strong>
          </div>

        </div>

      </div>


      {/* PRODUCTS TABLE */}

      <div className="products-card">

        <div className="products-card-header">

          <div>

            <h2>
              All Products
            </h2>

            <p>
              View and manage your inventory.
            </p>

          </div>

        </div>


        <div className="products-table-wrapper">

          <table className="products-table">

            <thead>

              <tr>

                <th>PRODUCT</th>
                <th>DESCRIPTION</th>
                <th>PRICE</th>
                <th>STOCK</th>
                <th>SUPPLIER</th>
                <th>STATUS</th>
                <th>ACTIONS</th>

              </tr>

            </thead>


            <tbody>

              {products.length === 0 ? (

                <tr>

                  <td
                    colSpan="7"
                    className="empty-products"
                  >

                    <div>

                      <div className="empty-icon">
                        📦
                      </div>

                      <h3>
                        No products found
                      </h3>

                      <p>
                        Add your first product
                        to get started.
                      </p>

                    </div>

                  </td>

                </tr>

              ) : (

                products.map((product) => {

                  const supplier =
                    suppliers.find(
                      (supplier) =>
                        supplier.id ===
                        product.supplierId
                    );

                  return (
                    <tr
                      key={product.id}
                    >

                      {/* PRODUCT */}

                      <td>

                        <div className="product-name">

                          <div className="product-avatar">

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

                        <span className="description-text">

                          {product.description ||
                            "No description"}

                        </span>

                      </td>


                      {/* PRICE */}

                      <td>

                        <strong className="price">

                          Rs.{" "}
                          {Number(
                            product.price
                          ).toLocaleString()}

                        </strong>

                      </td>


                      {/* STOCK */}

                      <td>

                        <span className="quantity">

                          {product.quantity}

                        </span>

                      </td>


                      {/* SUPPLIER */}

                      <td>

                        <span className="supplier-name">

                          {supplier
                            ? supplier.name
                            : "Unknown"}

                        </span>

                      </td>


                      {/* STATUS */}

                      <td>

                        {Number(
                          product.quantity
                        ) <= 5 ? (

                          <span className="status-badge low">

                            <span></span>
                            Low Stock

                          </span>

                        ) : (

                          <span className="status-badge good">

                            <span></span>
                            In Stock

                          </span>

                        )}

                      </td>


                      {/* ACTIONS */}

                      <td>

                        <div className="action-buttons">

                          <button
                            className="edit-button"
                            onClick={() =>
                              openEditForm(
                                product
                              )
                            }
                          >
                            Edit
                          </button>

                          <button
                            className="delete-button"
                            onClick={() =>
                              openDeleteModal(
                                product
                              )
                            }
                          >
                            Delete
                          </button>

                        </div>

                      </td>

                    </tr>
                  );
                })

              )}

            </tbody>

          </table>

        </div>

      </div>


      {/* ADD / EDIT MODAL */}

      {showForm && (

        <div
          className="product-modal-overlay"

          onMouseDown={(e) => {

            if (
              e.target ===
                e.currentTarget &&
              !savingProduct
            ) {
              closeForm();
            }

          }}
        >

          <div className="product-modal">

            <div className="modal-top">

              <div>

                <h2>

                  {editingProduct
                    ? "Edit Product"
                    : "Add New Product"}

                </h2>

                <p>

                  {editingProduct
                    ? "Update your product information."
                    : "Add a new item to your inventory."}

                </p>

              </div>


              <button
                className="modal-close"
                onClick={closeForm}
                disabled={savingProduct}
              >
                ×
              </button>

            </div>


            <form
              className="product-form"
              onSubmit={handleSubmit}
            >

              {/* PRODUCT NAME */}

              <div className="form-field full-width">

                <label>
                  Product Name
                  <span>*</span>
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Wireless Keyboard"
                  required
                />

              </div>


              {/* DESCRIPTION */}

              <div className="form-field full-width">

                <label>
                  Description
                </label>

                <textarea
                  name="description"
                  value={
                    formData.description
                  }
                  onChange={handleChange}
                  placeholder="Enter a short product description..."
                  rows="4"
                />

              </div>


              {/* PRICE */}

              <div className="form-field">

                <label>
                  Price
                  <span>*</span>
                </label>

                <div className="input-with-prefix">

                  <span>Rs.</span>

                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    placeholder="0"
                    min="0"
                    required
                  />

                </div>

              </div>


              {/* QUANTITY */}

              <div className="form-field">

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
                  onChange={handleChange}
                  placeholder="0"
                  min="0"
                  required
                />

              </div>


              {/* SUPPLIER */}

              <div className="form-field full-width">

                <label>
                  Supplier
                  <span>*</span>
                </label>

                {suppliers.length === 0 ? (

                  <div className="no-suppliers-message">

                    No suppliers available.
                    Please create a supplier
                    first.

                  </div>

                ) : (

                  <select
                    name="supplierId"
                    value={
                      formData.supplierId
                    }
                    onChange={handleChange}
                    required
                  >

                    <option value="">
                      Select a supplier
                    </option>

                    {suppliers.map(
                      (supplier) => (

                        <option
                          key={supplier.id}
                          value={supplier.id}
                        >
                          {supplier.name}
                        </option>

                      )
                    )}

                  </select>

                )}

              </div>


              {/* ACTIONS */}

              <div className="modal-actions">

                <button
                  type="button"
                  className="modal-cancel"
                  onClick={closeForm}
                  disabled={savingProduct}
                >
                  Cancel
                </button>


                <button
                  type="submit"
                  className="modal-submit"
                  disabled={
                    savingProduct ||
                    suppliers.length === 0
                  }
                >

                  {savingProduct
                    ? "Saving..."
                    : editingProduct
                    ? "Save Changes"
                    : "Add Product"}

                </button>

              </div>

            </form>

          </div>

        </div>

      )}


      {/* DELETE MODAL */}

      {showDeleteModal &&
        productToDelete && (

          <div
            className="product-modal-overlay"

            onMouseDown={(e) => {

              if (
                e.target ===
                e.currentTarget
              ) {
                closeDeleteModal();
              }

            }}
          >

            <div className="delete-modal">

              <div className="delete-modal-icon">
                🗑️
              </div>

              <h2>
                Delete Product?
              </h2>

              <p>

                Are you sure you want to
                delete{" "}

                <strong>
                  {productToDelete.name}
                </strong>
                ?

              </p>

              <span className="delete-warning">

                This action cannot be undone.

              </span>


              <div className="delete-modal-actions">

                <button
                  className="modal-cancel"
                  onClick={closeDeleteModal}
                  disabled={
                    deletingProduct
                  }
                >
                  Cancel
                </button>


                <button
                  className="confirm-delete-button"
                  onClick={
                    handleDeleteProduct
                  }
                  disabled={
                    deletingProduct
                  }
                >

                  {deletingProduct
                    ? "Deleting..."
                    : "Yes, Delete"}

                </button>

              </div>

            </div>

          </div>

        )}

    </div>
  );
}

export default Products;