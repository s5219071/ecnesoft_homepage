import { createBrowserRouter } from "react-router";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Features from "./pages/Features";
import Pricing from "./pages/Pricing";
import Hardware from "./pages/Hardware";
import About from "./pages/About";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true,         Component: Home     },
      { path: "features",    Component: Features },
      { path: "pricing",     Component: Pricing  },
      { path: "hardware",    Component: Hardware },
      { path: "about",       Component: About    },
    ],
  },
]);
