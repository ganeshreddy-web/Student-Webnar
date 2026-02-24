import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { HomePage } from "./components/HomePage";
import { LoginPage } from "./components/LoginPage";
import { AdminDashboard } from "./components/admin/AdminDashboard";
import { UserDashboard } from "./components/user/UserDashboard";
import { WebinarDetails } from "./components/WebinarDetails";
import { LiveSession } from "./components/LiveSession";
import { NotFound } from "./components/NotFound";
import { ProtectedRoute } from "./components/ProtectedRoute";

export const router = createBrowserRouter([
  {
    path: "/login",
    Component: LoginPage,
  },
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: HomePage },
      { 
        path: "admin", 
        element: <ProtectedRoute requiredRole="admin"><AdminDashboard /></ProtectedRoute>
      },
      { 
        path: "dashboard", 
        element: <ProtectedRoute requiredRole="user"><UserDashboard /></ProtectedRoute>
      },
      { path: "webinar/:id", Component: WebinarDetails },
      { 
        path: "live/:id", 
        element: <ProtectedRoute><LiveSession /></ProtectedRoute>
      },
      { path: "*", Component: NotFound },
    ],
  },
]);
