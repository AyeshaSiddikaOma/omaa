import { createBrowserRouter } from "react-router";
import RootLayout from "../RootLayout/RootLayout";
import Home from "../pages/Home";
import Sign from "../pages/Sign";
import Shopping from "../pages/Shopping";

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "/sign",
        element: <Sign />,
      },
      {
        path: "/Shopping",
        element: <Shopping />,
      },
    ],
  },
]);

export default router;