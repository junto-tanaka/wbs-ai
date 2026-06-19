import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/Home";
import Generate from "../pages/Generate";
import Editor from "../pages/Editor";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/generate",
    element: <Generate />,
  },
  {
    path: "/editor",
    element: <Editor />,
  },
]);