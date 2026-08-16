import {
  Link,
  Outlet,
  useLocation,
  useNavigate,
} from "react-router-dom";

import "./ClientLayout.css";

function ClientLayout() {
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
    <div className="client-layout">

      {/* Sidebar */}
      <aside className="client-sidebar">

        <div className="client-brand">

          <div className="client-logo">
            📦
          </div>

          <div>
            <h2>Inventory</h2>
            <p>Client Portal</p>
          </div>

        </div>

        <nav className="client-nav">

          <Link
            to="/client/dashboard"
            className={`client-nav-item ${isActive(
              "/client/dashboard"
            )}`}
          >
            <span>🏠</span>
            Dashboard
          </Link>

          <Link
            to="/client/products"
            className={`client-nav-item ${isActive(
              "/client/products"
            )}`}
          >
            <span>📦</span>
            Products
          </Link>

          <Link
            to="/client/orders"
            className={`client-nav-item ${isActive(
              "/client/orders"
            )}`}
          >
            <span>🛒</span>
            My Orders
          </Link>

          <Link
            to="/client/profile"
            className={`client-nav-item ${isActive(
              "/client/profile"
            )}`}
          >
            <span>👤</span>
            Profile
          </Link>

        </nav>

        <div className="client-sidebar-bottom">

          <div className="client-user">

            <div className="client-avatar">
              {user?.username
                ?.charAt(0)
                .toUpperCase() || "C"}
            </div>

            <div>
              <strong>
                {user?.username || "Client"}
              </strong>

              <span>Client</span>
            </div>

          </div>

          <button
            className="client-logout"
            onClick={handleLogout}
          >
            🚪 Logout
          </button>

        </div>

      </aside>

      {/* Main content */}
      <main className="client-main">

        <header className="client-header">

          <div>
            <h1>Client Portal</h1>
            <p>
              Welcome back, {user?.username}
            </p>
          </div>

        </header>

        <section className="client-content">
          <Outlet />
        </section>

      </main>

    </div>
  );
}

export default ClientLayout;