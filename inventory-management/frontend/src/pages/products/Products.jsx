
import { useEffect, useState } from "react";
import {
    Plus,
    Search,
    Pencil,
    Trash2,
    Package,
    X,
    RefreshCw,
} from "lucide-react";

import api from "../../services/api";
import "./Products.css";

const initialForm = {
    name: "",
    sku: "",
    price: "",
    quantity: "",
    minimumStock: "",
    categoryId: "",
    supplierId: "",
};

function Products() {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [suppliers, setSuppliers] = useState([]);

    const [search, setSearch] = useState("");
    const [categoryFilter, setCategoryFilter] = useState("all");
    const [stockFilter, setStockFilter] = useState("all");
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(5);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [showModal, setShowModal] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const [form, setForm] = useState(initialForm);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        loadData();
    }, []);

    useEffect(() => {
        setCurrentPage(1);
    }, [search, categoryFilter, stockFilter, itemsPerPage]);

    const loadData = async () => {
        try {
            setLoading(true);
            setError("");

            const [productResponse, categoryResponse, supplierResponse] =
                await Promise.all([
                    api.get("/products"),
                    api.get("/categories"),
                    api.get("/suppliers"),
                ]);

            setProducts(productResponse.data);
            setCategories(categoryResponse.data);
            setSuppliers(supplierResponse.data);
        } catch (err) {
            console.error("Products loading error:", err);
            setError(
                err.response?.data?.message ||
                "Unable to load products. Please refresh."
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

    const openAddModal = () => {
        setEditingProduct(null);
        setForm(initialForm);
        setError("");
        setSuccess("");
        setShowModal(true);
    };

    const openEditModal = (product) => {
        setEditingProduct(product);

        setForm({
            name: product.name ?? "",
            sku: product.sku ?? "",
            price: product.price ?? "",
            quantity: product.quantity ?? "",
            minimumStock: product.minimumStock ?? "",
            categoryId: product.categoryId ?? "",
            supplierId: product.supplierId ?? "",
        });

        setError("");
        setSuccess("");
        setShowModal(true);
    };

    const closeModal = () => {
        if (saving) return;

        setShowModal(false);
        setEditingProduct(null);
        setForm(initialForm);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        if (
            !form.name.trim() ||
            !form.sku.trim() ||
            !form.categoryId ||
            form.price === "" ||
            form.quantity === "" ||
            form.minimumStock === ""
        ) {
            setError("Please fill all required fields.");
            return;
        }

        if (
            Number(form.price) <= 0 ||
            Number(form.quantity) < 0 ||
            Number(form.minimumStock) < 0
        ) {
            setError("Please enter valid price and stock values.");
            return;
        }

        const payload = {
            name: form.name.trim(),
            sku: form.sku.trim(),
            price: Number(form.price),
            quantity: editingProduct
                ? editingProduct.quantity
                : Number(form.quantity),
            minimumStock: Number(form.minimumStock),
            categoryId: Number(form.categoryId),
            supplierId: form.supplierId
                ? Number(form.supplierId)
                : null,
        };

        try {
            setSaving(true);

            if (editingProduct) {
                await api.put(
                    `/products/${editingProduct.id}`,
                    payload
                );
                setSuccess("Product updated successfully.");
            } else {
                await api.post("/products", payload);
                setSuccess("Product added successfully.");
            }

            setShowModal(false);
            setEditingProduct(null);
            setForm(initialForm);

            await loadData();
        } catch (err) {
            console.error("Product save error:", err);

            setError(
                err.response?.data?.message ||
                "Unable to save product. Please try again."
            );
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (product) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${product.name}"?`
        );

        if (!confirmed) return;

        try {
            setError("");
            setSuccess("");

            await api.delete(`/products/${product.id}`);

            setSuccess("Product deleted successfully.");
            await loadData();
        } catch (err) {
            console.error("Product delete error:", err);

            setError(
                err.response?.data?.message ||
                "Unable to delete product."
            );
        }
    };

    const getStockStatus = (product) => {
        if (product.quantity === 0) {
            return { label: "Out of Stock", className: "out-stock" };
        }

        if (product.quantity <= product.minimumStock) {
            return { label: "Low Stock", className: "low-stock" };
        }

        return { label: "In Stock", className: "in-stock" };
    };

    const filteredProducts = products.filter((product) => {
        const keyword = search.trim().toLowerCase();

        const matchesSearch =
            !keyword ||
            product.name?.toLowerCase().includes(keyword) ||
            product.sku?.toLowerCase().includes(keyword) ||
            product.categoryName?.toLowerCase().includes(keyword) ||
            product.supplierName?.toLowerCase().includes(keyword);

        const matchesCategory =
            categoryFilter === "all" ||
            String(product.categoryId) === categoryFilter;

        const matchesStock =
            stockFilter === "all" ||
            getStockStatus(product).className === stockFilter;

        return matchesSearch && matchesCategory && matchesStock;
    });

    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = Math.min(startIndex + itemsPerPage, filteredProducts.length);
    const paginatedProducts = filteredProducts.slice(startIndex, endIndex);
    useEffect(() => {
        if (totalPages > 0 && currentPage > totalPages) {
            setCurrentPage(totalPages);
        } else if (totalPages === 0 && currentPage !== 1) {
            setCurrentPage(1);
        }
    }, [totalPages, currentPage]);
    const formatPrice = (price) =>
        new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 2,
        }).format(price ?? 0);

    return (
        <div className="products-page">

            <div className="products-header">
                <div>
                    <h1>Products Management</h1>
                    <p>Manage and monitor your inventory products.</p>
                </div>

                <button
                    className="add-product-btn"
                    onClick={openAddModal}
                >
                    <Plus size={19} />
                    Add Product
                </button>
            </div>

            {error && !showModal && (
                <div className="products-message error-message">
                    {error}
                </div>
            )}

            {success && (
                <div className="products-message success-message">
                    {success}
                </div>
            )}

            <div className="products-toolbar">
                <div className="products-search">
                    <Search size={19} />
                    <input
                        type="text"
                        placeholder="Search by name, SKU, category..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <select

                    className="products-filter-select"

                    value={categoryFilter}

                    onChange={(e) => setCategoryFilter(e.target.value)}

                >

                    <option value="all">All Categories</option>

                    {categories.map((category) => (

                        <option key={category.id} value={String(category.id)}>

                            {category.name}

                        </option>

                    ))}

                </select>



                <select

                    className="products-filter-select"

                    value={stockFilter}

                    onChange={(e) => setStockFilter(e.target.value)}

                >

                    <option value="all">All Stock</option>

                    <option value="in-stock">In Stock</option>

                    <option value="low-stock">Low Stock</option>

                    <option value="out-stock">Out of Stock</option>

                </select>



                <button

                    className="refresh-products-btn"
                    onClick={loadData}
                    disabled={loading}
                >
                    <RefreshCw size={17} />
                    Refresh
                </button>
            </div>

            <div className="products-summary">
                <div>
                    <Package size={21} />
                    <span>Total Products</span>
                    <strong>{products.length}</strong>
                </div>
                <div>
                    <span>Showing Results</span>
                    <strong>{filteredProducts.length}</strong>
                </div>
            </div>

            <div className="products-table-container">
                <table className="products-table">
                    <thead>
                        <tr>
                            <th>Product</th>
                            <th>SKU</th>
                            <th>Category</th>
                            <th>Price</th>
                            <th>Quantity</th>
                            <th>Stock Status</th>
                            <th>Supplier</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan="8" className="table-message">
                                    Loading products...
                                </td>
                            </tr>
                        ) : filteredProducts.length === 0 ? (
                            <tr>
                                <td colSpan="8" className="table-message">
                                    No products found.
                                </td>
                            </tr>
                        ) : (
                            paginatedProducts.map((product) => {
                                const status = getStockStatus(product);

                                return (
                                    <tr key={product.id}>
                                        <td>
                                            <strong>{product.name}</strong>
                                        </td>

                                        <td>{product.sku}</td>

                                        <td>
                                            {product.categoryName || "-"}
                                        </td>

                                        <td>{formatPrice(product.price)}</td>

                                        <td>{product.quantity}</td>

                                        <td>
                                            <span className={`stock-badge ${status.className}`}>
                                                {status.label}
                                            </span>
                                        </td>

                                        <td>
                                            {product.supplierName || "-"}
                                        </td>

                                        <td>
                                            <div className="product-actions">
                                                <button
                                                    className="edit-product-btn"
                                                    title="Edit Product"
                                                    onClick={() => openEditModal(product)}
                                                >
                                                    <Pencil size={17} />
                                                </button>

                                                <button
                                                    className="delete-product-btn"
                                                    title="Delete Product"
                                                    onClick={() => handleDelete(product)}
                                                >
                                                    <Trash2 size={17} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })
                        )}
                    </tbody>
                </table>
            </div>

            {!loading && filteredProducts.length > 0 && (

                <div className="products-pagination">

                    <div className="pagination-info">

                        Showing {startIndex + 1}–{endIndex} of {filteredProducts.length} products

                    </div>


                    <div className="pagination-size">

                        <label htmlFor="itemsPerPage">Rows per page:</label>

                        <select

                            id="itemsPerPage"

                            value={itemsPerPage}

                            onChange={(e) => setItemsPerPage(Number(e.target.value))}

                        >

                            <option value={5}>5</option>

                            <option value={10}>10</option>

                            <option value={20}>20</option>

                        </select>

                    </div>


                    <div className="pagination-controls">

                        <button

                            type="button"

                            disabled={currentPage === 1}

                            onClick={() => setCurrentPage((page) => page - 1)}

                        >

                            Previous

                        </button>


                        <span>Page {currentPage} of {totalPages}</span>


                        <button

                            type="button"

                            disabled={currentPage >= totalPages}

                            onClick={() => setCurrentPage((page) => page + 1)}

                        >

                            Next

                        </button>

                    </div>

                </div>

            )}


            {/* Add / Edit Modal */}
            {showModal && (
                <div className="product-modal-overlay">
                    <div className="product-modal">

                        <div className="product-modal-header">
                            <div>
                                <h2>
                                    {editingProduct ? "Edit Product" : "Add New Product"}
                                </h2>
                                <p>Enter the product information below.</p>
                            </div>

                            <button
                                type="button"
                                className="modal-close-btn"
                                onClick={closeModal}
                            >
                                <X size={21} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit}>

                            {error && (
                                <div className="products-message error-message">
                                    {error}
                                </div>
                            )}

                            <div className="product-form-grid">

                                <div className="product-form-group">
                                    <label>Product Name *</label>
                                    <input
                                        name="name"
                                        value={form.name}
                                        onChange={handleChange}
                                        maxLength="150"
                                        required
                                    />
                                </div>

                                <div className="product-form-group">
                                    <label>SKU *</label>
                                    <input
                                        name="sku"
                                        value={form.sku}
                                        onChange={handleChange}
                                        maxLength="50"
                                        required
                                    />
                                </div>

                                <div className="product-form-group">
                                    <label>Price (â‚¹) *</label>
                                    <input
                                        type="number"
                                        name="price"
                                        min="0.01"
                                        step="0.01"
                                        value={form.price}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="product-form-group">
                                    <label>Quantity *</label>
                                    <input
                                        type="number"
                                        name="quantity"
                                        min="0"
                                        value={form.quantity}
                                        onChange={handleChange}
                                        disabled={Boolean(editingProduct)}
                                        required
                                    />
                                    {editingProduct && (
                                        <small>
                                            Use Stock Management to change quantity.
                                        </small>
                                    )}
                                </div>

                                <div className="product-form-group">
                                    <label>Minimum Stock *</label>
                                    <input
                                        type="number"
                                        name="minimumStock"
                                        min="0"
                                        value={form.minimumStock}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="product-form-group">
                                    <label>Category *</label>
                                    <select
                                        name="categoryId"
                                        value={form.categoryId}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">Select Category</option>
                                        {categories.map((category) => (
                                            <option
                                                key={category.id}
                                                value={category.id}
                                            >
                                                {category.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div className="product-form-group full-width">
                                    <label>Supplier (Optional)</label>
                                    <select
                                        name="supplierId"
                                        value={form.supplierId}
                                        onChange={handleChange}
                                    >
                                        <option value="">No Supplier</option>
                                        {suppliers.map((supplier) => (
                                            <option
                                                key={supplier.id}
                                                value={supplier.id}
                                            >
                                                {supplier.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                            </div>

                            <div className="product-modal-actions">
                                <button
                                    type="button"
                                    className="cancel-product-btn"
                                    onClick={closeModal}
                                    disabled={saving}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="add-product-btn"
                                    disabled={saving}
                                >
                                    {saving
                                        ? "Saving..."
                                        : editingProduct
                                            ? "Update Product"
                                            : "Save Product"}
                                </button>
                            </div>

                        </form>
                    </div>
                </div>
            )}

        </div>
    );
}

export default Products;
