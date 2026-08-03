import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import AdminDashboard from "./AdminDashboard";
import CustomerDashboard from "./CustomerDashboard";

function ServicePage() {
  const { auth } = useAuth();

  if (!auth) {
    return <Navigate to="/login" replace />;
  }

  return auth.username === "admin" ? <AdminDashboard /> : <CustomerDashboard />;
}

export default ServicePage;
