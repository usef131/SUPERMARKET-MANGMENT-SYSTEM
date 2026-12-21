import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../Context/AuthContext.jsx";

// Shows the nested routes only to a logged-in user with the right role
export default function ProtectedRoute({ role }) {
  const { currentUser } = useAuth();

  if (currentUser?.role !== role) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}
