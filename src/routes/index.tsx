import { createBrowserRouter } from "react-router";
import VnExpress from "../pages/vnexpress/VnExpress";
import Home from "../pages/Home";
import Layout from "../layout/Layout";
import PostDetail from "../pages/vnexpress/PostDetail";

export const router = createBrowserRouter([
   
    {
        Component: Layout,
        children: [
            { index: true, Component: Home },
            { path: "vnexpress", Component: VnExpress },
            { path: "vnexpress/:id", Component: PostDetail },
        ],
    },

]);