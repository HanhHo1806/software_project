import WebTemplate from "../WebTemplate";
import AdminTemplate from "../AdminTemplate";
import Home from "../WebTemplate/Home";
import Iphone from "../WebTemplate/Iphone";
import Ipad from "../WebTemplate/Ipad";
import Mac from "../WebTemplate/Mac";
import Dashboard from "../AdminTemplate/Dashboard";
import Category from "../AdminTemplate/Category";
import AdminOrders from "../AdminTemplate/Orders";
import AdminProducts from "../AdminTemplate/Products";
import AdminCustomers from "../AdminTemplate/Customers";
import AdminFlashSales from "../AdminTemplate/FlashSales";
import AdminNews from "../AdminTemplate/AdminNews";
import AdminStaff from "../AdminTemplate/Staff";
import AdminRoles from "../AdminTemplate/Roles";
import AdminSettings from "../AdminTemplate/Settings";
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
import StoresPage from "../WebTemplate/Stores/index.jsx";
import FooterInfoPage from "../WebTemplate/FooterInfo/index.jsx";
import SearchPage from "../WebTemplate/Search/index.jsx";
import OrdersPage from "../WebTemplate/Orders/index.jsx";
import ProtectedAdminRoute from "./ProtectedAdminRoute.jsx";

const routes = [
    {
        path: "",
        element: WebTemplate,
        nested: [
            { path: "", element: Home },
            { path: "product/:productId", element: ProductDetail },
            { path: "iphone", element: Iphone },
            { path: "ipad", element: Ipad },
            { path: "mac", element: Mac },
            { path: "watch", element: Watch },
            { path: "headphones", element: Headphone },
            { path: "accessories", element: Accessories },
            { path: "news/:newsId", element: NewsArticleDetail },
            { path: "news", element: News },
            { path: "cart", element: Cart },
            { path: "login", element: LoginPage },
            { path: "stores", element: StoresPage },
            { path: "info/:slug", element: FooterInfoPage },
            { path: "search", element: SearchPage },
            { path: "orders", element: OrdersPage },
        ],
    },
    {
        path: "admin",
        element: AdminTemplate,
        protected: true,
        nested: [
            { path: "dashboard", element: Dashboard },
            { path: "category", element: Category },
            { path: "orders", element: AdminOrders },
            { path: "products", element: AdminProducts },
            { path: "customers", element: AdminCustomers },
            { path: "flash-sales", element: AdminFlashSales },
            { path: "news", element: AdminNews },
            { path: "staff", element: AdminStaff },
            { path: "roles", element: AdminRoles },
            { path: "settings", element: AdminSettings },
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
            const outlet = (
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

            if (route.protected) {
                return (
                    <Route
                        key={route.path}
                        path={route.path}
                        element={
                            <ProtectedAdminRoute>
                                <Layout />
                            </ProtectedAdminRoute>
                        }
                    >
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
            }

            return outlet;
        }

        return <Route key={route.path} path={route.path} element={<Layout />} />;
    });
};

export default renderRoutes;
