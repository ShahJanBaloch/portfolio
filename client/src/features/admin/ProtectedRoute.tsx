import { Navigate, Outlet } from "react-router-dom";

const useAuth = () => {
  // In a real app, you'd have a proper auth check here
  const user = { loggedIn: false }; // Placeholder
  return user && user.loggedIn;
};

const ProtectedRoute = () => {
  const isAuth = useAuth();
  return isAuth ? <Outlet /> : <Navigate to="/admin/login" />;
};

export default ProtectedRoute;
