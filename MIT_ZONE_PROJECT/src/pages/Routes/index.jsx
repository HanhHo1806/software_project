import WebTemplate from "../WebTemplate";
import AdminTemplate from "../AdminTemplate";
import Home from "../WebTemplate/Home";
import Iphone from "../WebTemplate/Iphone";
import Ipad from "../WebTemplate/Ipad";
import Mac from "../WebTemplate/Mac";
import Dashboard from "../AdminTemplate/Dashboard";
import Category from "../AdminTemplate/Category";
import NotFound from "../PageNotFound";
import { Route } from "react-router-dom";
import Watch from "../WebTemplate/Watch/index.jsx";
import Headphone from "../WebTemplate/Headphone/index.jsx";
import Accessories from "../WebTemplate/Accessories/index.jsx";
import News from "../WebTemplate/News/index.jsx";
import NewsArticleDetail from "../WebTemplate/News/NewsArticleDetail/index.jsx";
import Cart from "../WebTemplate/Carts/index.jsx";
import ProductDetail from "../WebTemplate/ProductDetail/index.jsx";
import LoginPage from "../WebTemplate/Auth/LoginPage.jsx";

const routes = [
    {
        path: "",
        element: WebTemplate,
        nested: [
            {
                path: "",
                element: Home,
            },
            {
                path: "product/:productId",
                element: ProductDetail,
            },
            {
                path: "iphone",
                element: Iphone,
            },
            {
                path: "ipad",
                element: Ipad,
            },
            {
                path: "mac",
                element: Mac,
            },
            {
                path: "watch",
                element: Watch,
            },
            {
                path: "headphones",
                element: Headphone,
            },
            {
                path: "accessories",
                element: Accessories,
            },
            {
                path: "news/:newsId",
                element: NewsArticleDetail,
            },
            {
                path: "news",
                element: News,
            },
            {
                path: "cart",
                element: Cart,
            },
            {
                path: "login",
                element: LoginPage,
            },
        ],
    },
    {
        path: "admin",
        element: AdminTemplate,
        nested: [
            {
                path: "dashboard",
                element: Dashboard,
            },
            {
                path: "category",
                element: Category,
            },
        ],
    },
    {
        path: "*",
        element: NotFound,
    },
];

const renderRoutes = () => {
    return routes.map((route) => {
        const Layout = route.element;

        if (route.nested) {
            return (
                <Route key={route.path} path={route.path} element={<Layout />}>
                    {route.nested.map((nestedRoute) => {
                        const Page = nestedRoute.element;

                        return (
                            <Route
                                key={nestedRoute.path}
                                path={nestedRoute.path}
                                element={<Page />}
                            />
                        );
                    })}
                </Route>
            );
        } else {
            return (
                <Route key={route.path} path={route.path} element={<Layout />} />
            );
        }
    });
};

export default renderRoutes;