import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import "./DashboardLayout.css";

function DashboardLayout() {
  const location = useLocation();
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/");
  };

  const isActive = (path) => {
    return location.pathname === path ? "active" : "";
  };

  return (
    <div className="dashboard-layout">

      {/* Sidebar */}
      <aside className="sidebar">

        {/* Logo */}
        <div className="sidebar-brand">
          <div className="sidebar-logo">📦</div>

          <div>
            <h2>Inventory</h2>
            <p>Admin Panel</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="sidebar-nav">

          <Link
            to="/admin/dashboard"
            className={`nav-item ${isActive("/admin/dashboard")}`}
          >
            <span>📊</span>
            <span>Dashboard</span>
          </Link>

          <Link
            to="/admin/products"
            className={`nav-item ${isActive("/admin/products")}`}
          >
            <span>📦</span>
            <span>Products</span>
          </Link>

          <Link
            to="/admin/suppliers"
            className={`nav-item ${isActive("/admin/suppliers")}`}
          >
            <span>🚚</span>
            <span>Suppliers</span>
          </Link>

          <Link
            to="/admin/stock"
            className={`nav-item ${isActive("/admin/stock")}`}
          >
            <span>📋</span>
            <span>Stock</span>
          </Link>

        </nav>

        {/* User section */}
        <div className="sidebar-bottom">

          <div className="sidebar-user">

            <div className="user-avatar">
              {user?.username?.charAt(0).toUpperCase() || "A"}
            </div>

            <div className="user-info">
              <strong>{user?.username || "Admin"}</strong>
              <span>Administrator</span>
            </div>

          </div>

          <button
            className="logout-button"
            onClick={handleLogout}
          >
            🚪 Logout
          </button>

        </div>

      </aside>

      {/* Main Content */}
      <main className="dashboard-main">

        {/* Top bar */}
        <header className="dashboard-header">

          <div>
            <h1>Admin Panel</h1>
            <p>
              Manage your inventory system
            </p>
          </div>

          <div className="header-user">
            <span>Welcome,</span>
            <strong>{user?.username || "Admin"}</strong>
          </div>

        </header>

        {/* Page content */}
        <section className="dashboard-content">
          <Outlet />
        </section>

      </main>

    </div>
  );
}

export default DashboardLayout;