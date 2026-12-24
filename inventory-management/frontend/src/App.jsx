import {
    BrowserRouter,
    Routes,
    Route,
    Navigate,
} from "react-router-dom";

import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import Dashboard from "./pages/dashboard/Dashboard";
import Products from "./pages/products/Products";
import Categories from "./pages/categories/Categories";
import Suppliers from "./pages/suppliers/Suppliers";
import Stock from "./pages/stock/Stock";

import "./App.css";

function PagePlaceholder({ title }) {
    return (
        <div style={{ padding: "30px" }}>
            <h1>{title}</h1>
            <p>This page is under development.</p>
        </div>
    );
}

function App() {
    return (
        <BrowserRouter>
            <Routes>

                {/* Default Route */}
                <Route
                    path="/"
                    element={<Navigate to="/login" replace />}
                />

                {/* Authentication */}
                <Route
                    path="/login"
                    element={<Login />}
                />

                <Route
                    path="/register"
                    element={<Register />}
                />

                {/* Dashboard */}
                <Route
                    path="/dashboard"
                    element={<Dashboard />}
                />

                {/* Inventory Modules */}
                <Route
                    path="/products"
                    element={<Products />}
                />

                <Route
                    path="/categories"
                    element={<Categories />}
                />

                <Route
                    path="/suppliers"
                    element={<Suppliers />}
                />

                <Route
                    path="/stock"
                    element={<Stock />}
                />

                {/* 404 Page */}
                <Route
                    path="*"
                    element={<PagePlaceholder title="404 - Page Not Found" />}
                />

            </Routes>
        </BrowserRouter>
    );
}

export default App;