import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function ProtectedRoute({ children, role }) {
  const { isAuth, role: userRole } = useContext(AuthContext);

  if (!isAuth) return <Navigate to="/" />;

  if (role && userRole !== role) return <Navigate to="/" />;

  return children;
}
