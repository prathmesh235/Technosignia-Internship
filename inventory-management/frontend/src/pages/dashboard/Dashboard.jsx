
import { useEffect, useState } from "react";

import {
    LayoutDashboard,
    Package,
    Tags,
    Truck,
    ArrowLeftRight,
    Bell,
    Search,
    UserCircle,
    Menu,
    TrendingUp,
    AlertTriangle,
    Boxes,
    IndianRupee,
    BarChart3,
} from "lucide-react";

import { NavLink } from "react-router-dom";
import api from "../../services/api";

const navigation = [
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "Products", path: "/products", icon: Package },
    { name: "Categories", path: "/categories", icon: Tags },
    { name: "Suppliers", path: "/suppliers", icon: Truck },
    { name: "Stock Management", path: "/stock", icon: ArrowLeftRight },
];

function Dashboard() {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const [dashboard, setDashboard] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchDashboard();
    }, []);

    const fetchDashboard = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("/dashboard");
            setDashboard(response.data);
        } catch (err) {
            console.error("Dashboard API Error:", err);

            setError(
                err.response?.data?.message ||
                "Unable to load dashboard data."
            );
        } finally {
            setLoading(false);
        }
    };

    const formatCurrency = (value) => {
        return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 2,
        }).format(value ?? 0);
    };

    const formatNumber = (value) => {
        return new Intl.NumberFormat("en-IN").format(value ?? 0);
    };

    const displayValue = (value) => {
        if (loading) return "...";
        return formatNumber(value);
    };

    // Statistics Cards
    const statistics = [
        {
            title: "Total Products",
            value: displayValue(dashboard?.totalProducts),
            description: "Products in inventory",
            icon: Package,
            color: "blue",
        },
        {
            title: "Total Categories",
            value: displayValue(dashboard?.totalCategories),
            description: "Product categories",
            icon: Boxes,
            color: "purple",
        },
        {
            title: "Total Suppliers",
            value: displayValue(dashboard?.totalSuppliers),
            description: "Registered suppliers",
            icon: Truck,
            color: "blue",
        },
        {
            title: "Low Stock Items",
            value: displayValue(dashboard?.lowStockProducts),
            description: "Items need restocking",
            icon: AlertTriangle,
            color: "orange",
        },
        {
            title: "Out of Stock",
            value: displayValue(dashboard?.outOfStockProducts),
            description: "Products unavailable",
            icon: Bell,
            color: "orange",
        },
        {
            title: "Inventory Value",
            value: loading
                ? "..."
                : formatCurrency(dashboard?.totalInventoryValue),
            description: "Current stock value",
            icon: IndianRupee,
            color: "green",
        },
    ];

    // Product Stock Status
    const healthyStockProducts = Math.max(
        0,
        (dashboard?.totalProducts ?? 0) -
        (dashboard?.lowStockProducts ?? 0) -
        (dashboard?.outOfStockProducts ?? 0)
    );

    // Stock Overview Chart Data
    const stockData = [
        {
            label: "Healthy Stock Products",
            value: healthyStockProducts,
            color: "blue",
        },
        {
            label: "Low Stock Products",
            value: Math.max(0, dashboard?.lowStockProducts ?? 0),
            color: "orange",
        },
        {
            label: "Out of Stock Products",
            value: Math.max(0, dashboard?.outOfStockProducts ?? 0),
            color: "red",
        },
    ];

    const maxStockValue = Math.max(
        ...stockData.map((item) => item.value),
        1
    );

    return (
        <div className="dashboard-container">

            {/* Sidebar */}
            <aside className="dashboard-sidebar">

                <div className="sidebar-brand">
                    <div className="brand-icon">
                        <Package size={25} />
                    </div>

                    <div>
                        <h2>StockFlow</h2>
                        <span>Inventory System</span>
                    </div>
                </div>

                <div className="sidebar-menu">
                    <p className="menu-label">MAIN MENU</p>

                    {navigation.map((item) => {
                        const Icon = item.icon;

                        return (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                className={({ isActive }) =>
                                    `sidebar-link ${isActive ? "active" : ""}`
                                }
                            >
                                <Icon size={19} />
                                <span>{item.name}</span>
                            </NavLink>
                        );
                    })}
                </div>

                <div className="sidebar-footer">
                    <p>Inventory Management</p>
                    <span>Version 1.0.0</span>
                </div>

            </aside>

            {/* Main Content */}
            <main className="dashboard-main">

                {/* Topbar */}
                <header className="dashboard-topbar">

                    <div className="topbar-left">
                        <button className="icon-button mobile-menu">
                            <Menu size={21} />
                        </button>

                        <div>
                            <h1>Dashboard</h1>
                            <p>
                                Welcome back! Here's your inventory overview.
                            </p>
                        </div>
                    </div>

                    <div className="topbar-right">

                        <button className="icon-button">
                            <Search size={20} />
                        </button>

                        <button className="icon-button notification-button">
                            <Bell size={20} />
                            <span></span>
                        </button>

                        <div className="user-profile">
                            <UserCircle size={34} />

                            <div>
                                <strong>{user.name || "User"}</strong>
                                <span>{user.role || "USER"}</span>
                            </div>
                        </div>

                    </div>

                </header>

                {/* Dashboard Content */}
                <section className="dashboard-content">

                    <div className="section-heading">
                        <div>
                            <h2>Overview</h2>
                            <p>Monitor your inventory performance.</p>
                        </div>

                        <span className="dashboard-date">
                            Inventory Dashboard
                        </span>
                    </div>

                    {/* API Error */}
                    {error && (
                        <div className="auth-error">
                            {error}
                        </div>
                    )}

                    {/* Statistics Cards */}
                    <div className="stats-grid">

                        {statistics.map((stat) => {
                            const Icon = stat.icon;

                            return (
                                <div className="stat-card" key={stat.title}>

                                    <div className="stat-card-top">
                                        <span>{stat.title}</span>

                                        <div className={`stat-icon ${stat.color}`}>
                                            <Icon size={22} />
                                        </div>
                                    </div>

                                    <h3>{stat.value}</h3>
                                    <p>{stat.description}</p>

                                </div>
                            );
                        })}

                    </div>

                    {/* Stock Overview Chart */}
                    <div className="dashboard-panel stock-overview-panel">

                        <div className="panel-heading">
                            <div>
                                <h3>Stock Overview</h3>
                                <p>Current product stock status</p>
                            </div>

                            <BarChart3 size={21} />
                        </div>

                        {loading ? (
                            <div className="empty-state">
                                <p>Loading stock overview...</p>
                            </div>
                        ) : (
                            <div className="stock-chart">

                                {stockData.map((item) => (
                                    <div
                                        className="stock-chart-row"
                                        key={item.label}
                                    >

                                        <div className="stock-chart-info">
                                            <span>{item.label}</span>
                                            <strong>
                                                {formatNumber(item.value)}
                                            </strong>
                                        </div>

                                        <div className="stock-chart-track">
                                            <div
                                                className={`stock-chart-bar ${item.color}`}
                                                style={{
                                                    width: `${(item.value / maxStockValue) * 100}%`,
                                                }}
                                            />
                                        </div>

                                    </div>
                                ))}

                            </div>
                        )}

                    </div>

                    {/* Dashboard Panels */}
                    <div className="dashboard-panels">

                        {/* Inventory Summary */}
                        <div className="dashboard-panel">

                            <div className="panel-heading">
                                <div>
                                    <h3>Inventory Summary</h3>
                                    <p>Quick inventory insights</p>
                                </div>

                                <TrendingUp size={21} />
                            </div>

                            <div className="empty-state">
                                <Boxes size={38} />

                                <h4>Inventory Overview</h4>

                                {loading ? (
                                    <p>Loading inventory data...</p>
                                ) : (
                                    <>
                                        <p>
                                            Total Stock Quantity:{" "}
                                            <strong>
                                                {formatNumber(
                                                    dashboard?.totalStockQuantity
                                                )}
                                            </strong>
                                        </p>

                                        <p>
                                            Total Suppliers:{" "}
                                            <strong>
                                                {formatNumber(
                                                    dashboard?.totalSuppliers
                                                )}
                                            </strong>
                                        </p>
                                    </>
                                )}
                            </div>

                        </div>

                        {/* Stock Alerts */}
                        <div className="dashboard-panel">

                            <div className="panel-heading">
                                <div>
                                    <h3>Stock Alerts</h3>
                                    <p>Products requiring attention</p>
                                </div>

                                <Bell size={21} />
                            </div>

                            <div className="empty-state">
                                <AlertTriangle size={38} />

                                <h4>Stock Status</h4>

                                {loading ? (
                                    <p>Loading stock alerts...</p>
                                ) : (
                                    <>
                                        <p>
                                            Low Stock Products:{" "}
                                            <strong>
                                                {formatNumber(
                                                    dashboard?.lowStockProducts
                                                )}
                                            </strong>
                                        </p>

                                        <p>
                                            Out of Stock Products:{" "}
                                            <strong>
                                                {formatNumber(
                                                    dashboard?.outOfStockProducts
                                                )}
                                            </strong>
                                        </p>
                                    </>
                                )}
                            </div>

                        </div>

                    </div>

                </section>

            </main>

        </div>
    );
}

export default Dashboard;
