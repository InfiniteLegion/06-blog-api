import App from "./App.jsx";
import Home from "./components/Home/Home.jsx";
import Posts from "./components/Posts/Posts.jsx";
import SignIn from "./components/Auth/SignIn.jsx";
import SignUp from "./components/Auth/SignUp.jsx";
import Post from "./components/Posts/Post/Post.jsx";
import PostsCreate from "./components/Posts/PostsCreate/PostsCreate.jsx";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute.jsx";

const routes = [
  {
    path: "/",
    element: <App />,
    // errorElement: <ErrorPage />,
    children: [
      { index: true, element: <Home /> },
      { path: "posts", element: <Posts /> },
      { path: "posts/:id", element: <Post /> },
      { path: "auth/sign-in", element: <SignIn /> },
      { path: "auth/sign-up", element: <SignUp /> },

      {
        element: <ProtectedRoute />,
        children: [{ path: "posts/create", element: <PostsCreate /> }],
      },
    ],
  },
];

export default routes;
