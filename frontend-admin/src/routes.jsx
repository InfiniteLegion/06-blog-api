import App from "./App.jsx";
import Profile from "./components/Profile/Profile.jsx";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute.jsx";
import Posts from "./components/Posts/Posts.jsx";
import SignIn from "./components/Auth/SignIn.jsx";
import { Navigate } from "react-router";
import Comments from "./components/Comments/Comments.jsx";
import Users from "./components/Users/Users.jsx";

const routes = [
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Navigate to="/profile" replace /> },
      { path: "/auth/sign-in", element: <SignIn /> },
      {
        element: <ProtectedRoute />,
        children: [
          { path: "/profile", element: <Profile /> },
          { path: "/posts", element: <Posts /> },
          { path: "/comments", element: <Comments /> },
          { path: "/users", element: <Users /> },
        ],
      },
    ],
  },
];

export default routes;
