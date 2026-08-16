import { BrowserRouter, Routes, Route } from "react-router-dom";

// Authentication
import Login from "./pages/Login";
import Register from "./pages/Register";

// Admin pages
import Dashboard from "./pages/admin/Dashboard";
import Products from "./pages/admin/Products";
import Stock from "./pages/admin/Stock";
import Suppliers from "./pages/admin/Suppliers";

// Client pages
import ClientDashboard from "./pages/client/Dashboard";
import ClientProducts from "./pages/client/Products";
import ClientOrders from "./pages/client/Orders";
import ClientProfile from "./pages/client/Profile";

// Layouts
import DashboardLayout from "./layouts/DashboardLayout";
import ClientLayout from "./layouts/ClientLayout";

// Protection
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ========================= */}
        {/* AUTHENTICATION */}
        {/* ========================= */}

        <Route path="/" element={<Login />} />

        <Route
          path="/register"
          element={<Register />}
        />


        {/* ========================= */}
        {/* ADMIN INTERFACE */}
        {/* ========================= */}

        <Route element={<ProtectedRoute allowedRole="admin" />}>

          <Route element={<DashboardLayout />}>

            <Route
              path="/admin/dashboard"
              element={<Dashboard />}
            />

            <Route
              path="/admin/products"
              element={<Products />}
            />

            <Route
              path="/admin/suppliers"
              element={<Suppliers />}
            />

            <Route
              path="/admin/stock"
              element={<Stock />}
            />

          </Route>

        </Route>


        {/* ========================= */}
        {/* CLIENT INTERFACE */}
        {/* ========================= */}

        <Route element={<ProtectedRoute allowedRole="client" />}>

          <Route element={<ClientLayout />}>

            <Route
              path="/client/dashboard"
              element={<ClientDashboard />}
            />

            <Route
              path="/client/products"
              element={<ClientProducts />}
            />

            <Route
              path="/client/orders"
              element={<ClientOrders />}
            />

            <Route
              path="/client/profile"
              element={<ClientProfile />}
            />

          </Route>

        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;