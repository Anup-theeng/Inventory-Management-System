import { useEffect, useState } from "react";
import api from "../../services/api";
import "../Suppliers.css";

function Suppliers() {
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [editingSupplier, setEditingSupplier] = useState(null);
  const [savingSupplier, setSavingSupplier] = useState(false);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [supplierToDelete, setSupplierToDelete] = useState(null);
  const [deletingSupplier, setDeletingSupplier] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  // =========================
  // FETCH SUPPLIERS
  // =========================

  const fetchSuppliers = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await api.get("/suppliers", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      console.log("SUPPLIER API RESPONSE:", response.data);

      setSuppliers(response.data.suppliers || []);
    } catch (error) {
      console.error("Error fetching suppliers:", error);

      setError(
        error.response?.data?.message ||
          "Failed to load suppliers."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    async function load() {
      await fetchSuppliers();
    }
    load();
  }, []);

  // =========================
  // HANDLE INPUT
  // =========================

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // =========================
  // OPEN ADD FORM
  // =========================

  const openAddForm = () => {
    setEditingSupplier(null);

    setFormData({
      name: "",
      email: "",
      phone: "",
      address: "",
    });

    setError("");
    setShowForm(true);
  };

  // =========================
  // OPEN EDIT FORM
  // =========================

  const openEditForm = (supplier) => {
    setEditingSupplier(supplier);

    setFormData({
      name: supplier.name || "",
      email: supplier.email || "",
      phone: supplier.phone || "",
      address: supplier.address || "",
    });

    setError("");
    setShowForm(true);
  };

  // =========================
  // CLOSE FORM
  // =========================

  const closeForm = () => {
    if (savingSupplier) {
      return;
    }

    setShowForm(false);
    setEditingSupplier(null);

    setFormData({
      name: "",
      email: "",
      phone: "",
      address: "",
    });
  };

  // =========================
  // ADD / UPDATE SUPPLIER
  // =========================

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSavingSupplier(true);
      setError("");

      const token = localStorage.getItem("token");

      const supplierData = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        address: formData.address,
      };

      if (editingSupplier) {
        await api.put(
          `/suppliers/${editingSupplier.id}`,
          supplierData,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
      } else {
        await api.post(
          "/suppliers",
          supplierData,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
      }

      setShowForm(false);
      setEditingSupplier(null);

      setFormData({
        name: "",
        email: "",
        phone: "",
        address: "",
      });

      await fetchSuppliers();
    } catch (error) {
      console.error("Save supplier error:", error);

      setError(
        error.response?.data?.message ||
          "Failed to save supplier."
      );
    } finally {
      setSavingSupplier(false);
    }
  };

  // =========================
  // DELETE
  // =========================

  const openDeleteModal = (supplier) => {
    setSupplierToDelete(supplier);
    setShowDeleteModal(true);
    setError("");
  };

  const closeDeleteModal = () => {
    if (deletingSupplier) {
      return;
    }

    setShowDeleteModal(false);
    setSupplierToDelete(null);
  };

  const handleDeleteSupplier = async () => {
    if (!supplierToDelete) {
      return;
    }

    try {
      setDeletingSupplier(true);
      setError("");

      const token = localStorage.getItem("token");

      await api.delete(
        `/suppliers/${supplierToDelete.id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setSuppliers((currentSuppliers) =>
        currentSuppliers.filter(
          (supplier) =>
            supplier.id !== supplierToDelete.id
        )
      );

      setShowDeleteModal(false);
      setSupplierToDelete(null);
    } catch (error) {
      console.error(
        "Delete supplier error:",
        error
      );

      setError(
        error.response?.data?.message ||
          "Failed to delete supplier."
      );
    } finally {
      setDeletingSupplier(false);
    }
  };

  // =========================
  // LOADING
  // =========================

  if (loading) {
    return (
      <div className="suppliers-page">
        <div className="suppliers-loading">
          Loading suppliers...
        </div>
      </div>
    );
  }

  // =========================
  // PAGE
  // =========================

  return (
    <div className="suppliers-page">

      {/* HEADER */}

      <div className="suppliers-header">

        <div>
          <h1>Suppliers</h1>

          <p>
            Manage your inventory suppliers.
          </p>
        </div>

        <button
          className="add-supplier-button"
          onClick={openAddForm}
        >
          <span>+</span>
          Add Supplier
        </button>

      </div>


      {/* ERROR */}

      {error && (
        <div className="suppliers-error">
          {error}
        </div>
      )}


      {/* STATISTICS */}

      <div className="supplier-stats">

        <div className="supplier-stat-card">

          <div className="supplier-stat-icon">
            🏢
          </div>

          <div>
            <span>Total Suppliers</span>

            <strong>
              {suppliers.length}
            </strong>
          </div>

        </div>


        <div className="supplier-stat-card">

          <div className="supplier-stat-icon">
            📧
          </div>

          <div>
            <span>Email Contacts</span>

            <strong>
              {
                suppliers.filter(
                  (supplier) =>
                    supplier.email
                ).length
              }
            </strong>
          </div>

        </div>


        <div className="supplier-stat-card">

          <div className="supplier-stat-icon">
            📞
          </div>

          <div>
            <span>Phone Contacts</span>

            <strong>
              {
                suppliers.filter(
                  (supplier) =>
                    supplier.phone
                ).length
              }
            </strong>
          </div>

        </div>

      </div>


      {/* SUPPLIER TABLE */}

      <div className="suppliers-card">

        <div className="suppliers-card-header">

          <div>
            <h2>All Suppliers</h2>

            <p>
              View and manage your suppliers.
            </p>
          </div>

        </div>


        <div className="suppliers-table-wrapper">

          <table className="suppliers-table">

            <thead>

              <tr>
                <th>SUPPLIER</th>
                <th>EMAIL</th>
                <th>PHONE</th>
                <th>ADDRESS</th>
                <th>ACTIONS</th>
              </tr>

            </thead>


            <tbody>

              {suppliers.length === 0 ? (

                <tr>

                  <td
                    colSpan="5"
                    className="empty-suppliers"
                  >

                    <div>

                      <div className="empty-supplier-icon">
                        🏢
                      </div>

                      <h3>
                        No suppliers found
                      </h3>

                      <p>
                        Add your first supplier
                        to get started.
                      </p>

                    </div>

                  </td>

                </tr>

              ) : (

                suppliers.map((supplier) => (

                  <tr key={supplier.id}>

                    {/* SUPPLIER */}

                    <td>

                      <div className="supplier-name">

                        <div className="supplier-avatar">
                          {supplier.name
                            ?.charAt(0)
                            ?.toUpperCase()}
                        </div>

                        <div>

                          <strong>
                            {supplier.name}
                          </strong>

                          <small>
                            ID #{supplier.id}
                          </small>

                        </div>

                      </div>

                    </td>


                    {/* EMAIL */}

                    <td>

                      <span className="supplier-email">
                        {supplier.email}
                      </span>

                    </td>


                    {/* PHONE */}

                    <td>

                      <span className="supplier-phone">
                        {supplier.phone}
                      </span>

                    </td>


                    {/* ADDRESS */}

                    <td>

                      <span className="supplier-address">
                        {supplier.address}
                      </span>

                    </td>


                    {/* ACTIONS */}

                    <td>

                      <div className="supplier-action-buttons">

                        <button
                          className="supplier-edit-button"
                          onClick={() =>
                            openEditForm(
                              supplier
                            )
                          }
                        >
                          Edit
                        </button>


                        <button
                          className="supplier-delete-button"
                          onClick={() =>
                            openDeleteModal(
                              supplier
                            )
                          }
                        >
                          Delete
                        </button>

                      </div>

                    </td>

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </div>

      </div>


      {/* ADD / EDIT MODAL */}

      {showForm && (

        <div
          className="supplier-modal-overlay"

          onMouseDown={(e) => {

            if (
              e.target ===
                e.currentTarget &&
              !savingSupplier
            ) {
              closeForm();
            }

          }}
        >

          <div className="supplier-modal">

            <div className="supplier-modal-top">

              <div>

                <h2>
                  {editingSupplier
                    ? "Edit Supplier"
                    : "Add New Supplier"}
                </h2>

                <p>
                  {editingSupplier
                    ? "Update supplier information."
                    : "Add a new supplier to your system."}
                </p>

              </div>


              <button
                className="supplier-modal-close"
                onClick={closeForm}
                disabled={savingSupplier}
              >
                ×
              </button>

            </div>


            <form
              className="supplier-form"
              onSubmit={handleSubmit}
            >

              {/* NAME */}

              <div className="supplier-form-field">

                <label>
                  Supplier Name
                  <span>*</span>
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. ABC Suppliers"
                  required
                />

              </div>


              {/* EMAIL */}

              <div className="supplier-form-field">

                <label>
                  Email
                  <span>*</span>
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="supplier@example.com"
                  required
                />

              </div>


              {/* PHONE */}

              <div className="supplier-form-field">

                <label>
                  Phone
                  <span>*</span>
                </label>

                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="98XXXXXXXX"
                  required
                />

              </div>


              {/* ADDRESS */}

              <div className="supplier-form-field full">

                <label>
                  Address
                  <span>*</span>
                </label>

                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Enter supplier address..."
                  rows="4"
                  required
                />

              </div>


              {/* BUTTONS */}

              <div className="supplier-modal-actions">

                <button
                  type="button"
                  className="supplier-modal-cancel"
                  onClick={closeForm}
                  disabled={savingSupplier}
                >
                  Cancel
                </button>


                <button
                  type="submit"
                  className="supplier-modal-submit"
                  disabled={savingSupplier}
                >
                  {savingSupplier
                    ? "Saving..."
                    : editingSupplier
                    ? "Save Changes"
                    : "Add Supplier"}
                </button>

              </div>

            </form>

          </div>

        </div>

      )}


      {/* DELETE MODAL */}

      {showDeleteModal &&
        supplierToDelete && (

          <div
            className="supplier-modal-overlay"

            onMouseDown={(e) => {

              if (
                e.target ===
                e.currentTarget
              ) {
                closeDeleteModal();
              }

            }}
          >

            <div className="supplier-delete-modal">

              <div className="supplier-delete-icon">
                🗑️
              </div>


              <h2>
                Delete Supplier?
              </h2>


              <p>
                Are you sure you want to
                delete{" "}
                <strong>
                  {supplierToDelete.name}
                </strong>
                ?
              </p>


              <span className="supplier-delete-warning">
                This action cannot be undone.
              </span>


              <div className="supplier-delete-actions">

                <button
                  className="supplier-modal-cancel"
                  onClick={closeDeleteModal}
                  disabled={deletingSupplier}
                >
                  Cancel
                </button>


                <button
                  className="supplier-confirm-delete"
                  onClick={
                    handleDeleteSupplier
                  }
                  disabled={deletingSupplier}
                >
                  {deletingSupplier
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

export default Suppliers;