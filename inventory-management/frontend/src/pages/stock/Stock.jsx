import { useEffect, useState } from "react";
import {
    Package,
    ArrowDownToLine,
    ArrowUpFromLine,
    History,
    RefreshCw,
    Plus,
} from "lucide-react";

import api from "../../services/api";
import "./Stock.css";

function Stock() {
    const [activeTab, setActiveTab] = useState("STOCK_IN");
    const [products, setProducts] = useState([]);
    const [movements, setMovements] = useState([]);

    const [form, setForm] = useState({
        productId: "",
        quantity: "",
        remarks: "",
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            setLoading(true);
            setError("");

            const [productResponse, movementResponse] = await Promise.all([
                api.get("/products"),
                api.get("/stock-movements"),
            ]);

            setProducts(productResponse.data);
            setMovements(movementResponse.data);
        } catch (err) {
            console.error("Stock loading error:", err);
            setError(
                err.response?.data?.message ||
                "Unable to load stock information."
            );
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    const selectedProduct = products.find(
        (product) => String(product.id) === form.productId
    );

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        if (!form.productId || !form.quantity) {
            setError("Please select a product and enter quantity.");
            return;
        }

        const quantity = Number(form.quantity);

        if (!Number.isInteger(quantity) || quantity <= 0) {
            setError("Quantity must be a positive whole number.");
            return;
        }

        if (
            activeTab === "STOCK_OUT" &&
            selectedProduct &&
            quantity > selectedProduct.quantity
        ) {
            setError(
                `Insufficient stock. Available quantity: ${selectedProduct.quantity}`
            );
            return;
        }

        try {
            setSaving(true);

            await api.post("/stock-movements", {
                productId: Number(form.productId),
                quantity,
                movementType: activeTab,
                remarks: form.remarks.trim(),
            });

            setSuccess(
                activeTab === "STOCK_IN"
                    ? "Stock added successfully."
                    : "Stock removed successfully."
            );

            setForm({
                productId: "",
                quantity: "",
                remarks: "",
            });

            await loadData();
        } catch (err) {
            console.error("Stock movement error:", err);
            setError(
                err.response?.data?.message ||
                "Unable to process stock movement."
            );
        } finally {
            setSaving(false);
        }
    };

    const formatDate = (date) => {
        if (!date) return "-";

        return new Date(date).toLocaleString("en-IN");
    };

    return (
        <div className="stock-page">

            <div className="stock-header">
                <div>
                    <h1>Stock Management</h1>
                    <p>Manage stock in, stock out and inventory movements.</p>
                </div>

                <button
                    className="refresh-products-btn"
                    onClick={loadData}
                    disabled={loading}
                >
                    <RefreshCw size={17} />
                    Refresh
                </button>
            </div>

            {error && (
                <div className="products-message error-message">
                    {error}
                </div>
            )}

            {success && (
                <div className="products-message success-message">
                    {success}
                </div>
            )}

            <div className="stock-tabs">

                <button
                    className={activeTab === "STOCK_IN" ? "active" : ""}
                    onClick={() => {
                        setActiveTab("STOCK_IN");
                        setError("");
                        setSuccess("");
                    }}
                >
                    <ArrowDownToLine size={18} />
                    Stock In
                </button>

                <button
                    className={activeTab === "STOCK_OUT" ? "active" : ""}
                    onClick={() => {
                        setActiveTab("STOCK_OUT");
                        setError("");
                        setSuccess("");
                    }}
                >
                    <ArrowUpFromLine size={18} />
                    Stock Out
                </button>

                <button
                    className={activeTab === "HISTORY" ? "active" : ""}
                    onClick={() => {
                        setActiveTab("HISTORY");
                        setError("");
                        setSuccess("");
                    }}
                >
                    <History size={18} />
                    Movement History
                </button>

            </div>

            {activeTab !== "HISTORY" ? (

                <div className="stock-form-card">

                    <div className="stock-section-heading">
                        <div className="stock-heading-icon">
                            {activeTab === "STOCK_IN" ? (
                                <ArrowDownToLine size={22} />
                            ) : (
                                <ArrowUpFromLine size={22} />
                            )}
                        </div>

                        <div>
                            <h2>
                                {activeTab === "STOCK_IN"
                                    ? "Add Stock"
                                    : "Remove Stock"}
                            </h2>

                            <p>
                                {activeTab === "STOCK_IN"
                                    ? "Add new quantity to your inventory."
                                    : "Reduce quantity from your inventory."}
                            </p>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit}>

                        <div className="stock-form-grid">

                            <div className="stock-form-group">
                                <label>Select Product *</label>

                                <select
                                    name="productId"
                                    value={form.productId}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Choose Product</option>

                                    {products.map((product) => (
                                        <option
                                            key={product.id}
                                            value={product.id}
                                        >
                                            {product.name} ({product.sku})
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="stock-form-group">
                                <label>Quantity *</label>

                                <input
                                    type="number"
                                    name="quantity"
                                    min="1"
                                    step="1"
                                    value={form.quantity}
                                    onChange={handleChange}
                                    placeholder="Enter quantity"
                                    required
                                />
                            </div>

                            {selectedProduct && (
                                <div className="stock-current-quantity">
                                    <Package size={19} />

                                    <span>Current Available Stock</span>

                                    <strong>{selectedProduct.quantity}</strong>
                                </div>
                            )}

                            <div className="stock-form-group full-width">
                                <label>Remarks (Optional)</label>

                                <textarea
                                    name="remarks"
                                    value={form.remarks}
                                    onChange={handleChange}
                                    maxLength="500"
                                    rows="3"
                                    placeholder="Enter reason or additional information..."
                                />
                            </div>

                        </div>

                        <div className="stock-form-actions">
                            <button
                                type="submit"
                                className="add-product-btn"
                                disabled={saving || loading}
                            >
                                <Plus size={17} />

                                {saving
                                    ? "Processing..."
                                    : activeTab === "STOCK_IN"
                                        ? "Add Stock"
                                        : "Remove Stock"}
                            </button>
                        </div>

                    </form>

                </div>

            ) : (

                <div className="stock-history-card">

                    <div className="stock-history-heading">
                        <div>
                            <h2>Stock Movement History</h2>
                            <p>Track all stock transactions.</p>
                        </div>

                        <span>{movements.length} Records</span>
                    </div>

                    <div className="products-table-container">
                        <table className="products-table stock-history-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Product</th>
                                    <th>Movement Type</th>
                                    <th>Quantity</th>
                                    <th>Remarks</th>
                                    <th>Date & Time</th>
                                </tr>
                            </thead>

                            <tbody>
                                {loading ? (
                                    <tr>
                                        <td colSpan="6" className="table-message">
                                            Loading history...
                                        </td>
                                    </tr>
                                ) : movements.length === 0 ? (
                                    <tr>
                                        <td colSpan="6" className="table-message">
                                            No stock movements found.
                                        </td>
                                    </tr>
                                ) : (
                                    movements.map((movement) => (
                                        <tr key={movement.id}>
                                            <td>#{movement.id}</td>

                                            <td>
                                                <strong>{movement.productName}</strong>
                                            </td>

                                            <td>
                                                <span className={`stock-movement-badge ${
                                                    movement.movementType === "STOCK_IN"
                                                        ? "movement-in"
                                                        : "movement-out"
                                                }`}>
                                                    {movement.movementType === "STOCK_IN"
                                                        ? "Stock In"
                                                        : "Stock Out"}
                                                </span>
                                            </td>

                                            <td>{movement.quantity}</td>

                                            <td>{movement.remarks || "-"}</td>

                                            <td>{formatDate(movement.createdAt)}</td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>

                </div>

            )}

        </div>
    );
}

export default Stock;