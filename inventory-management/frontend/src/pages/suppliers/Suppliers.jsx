
import { useEffect, useState } from "react";
import {
    Plus,
    Search,
    Pencil,
    Trash2,
    X,
    Truck,
    RefreshCw,
    Mail,
    Phone,
} from "lucide-react";
import api from "../../services/api";
import "./Suppliers.css";

function Suppliers() {
    const [suppliers, setSuppliers] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [editingId, setEditingId] = useState(null);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        address: "",
    });

    const fetchSuppliers = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("/suppliers");
            setSuppliers(response.data);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to load suppliers."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSuppliers();
    }, []);

    const openAddModal = () => {
        setEditingId(null);
        setFormData({
            name: "",
            email: "",
            phone: "",
            address: "",
        });
        setError("");
        setSuccess("");
        setShowModal(true);
    };

    const openEditModal = (supplier) => {
        setEditingId(supplier.id);
        setFormData({
            name: supplier.name || "",
            email: supplier.email || "",
            phone: supplier.phone || "",
            address: supplier.address || "",
        });
        setError("");
        setSuccess("");
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
        setEditingId(null);
        setFormData({
            name: "",
            email: "",
            phone: "",
            address: "",
        });
        setError("");
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.name.trim()) {
            setError("Supplier name is required.");
            return;
        }

        const normalizedPhone = formData.phone.trim();

        if (normalizedPhone && !/^\+?[0-9]{7,15}$/.test(normalizedPhone)) {
            setError("Phone must contain 7 to 15 digits with optional + prefix.");
            return;
        }

        try {
            setSaving(true);
            setError("");

            const payload = {
                name: formData.name.trim(),
                email: formData.email.trim(),
                phone: normalizedPhone,
                address: formData.address.trim(),
            };

            if (editingId) {
                await api.put(`/suppliers/${editingId}`, payload);
            } else {
                await api.post("/suppliers", payload);
            }

            closeModal();
            await fetchSuppliers();

            setSuccess(
                editingId
                    ? "Supplier updated successfully!"
                    : "Supplier created successfully!"
            );
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to save supplier. Please check the details."
            );
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (supplier) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${supplier.name}"?`
        );

        if (!confirmed) return;

        try {
            setError("");
            setSuccess("");

            await api.delete(`/suppliers/${supplier.id}`);

            setSuccess("Supplier deleted successfully!");
            await fetchSuppliers();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to delete supplier. Products may be associated with it."
            );
        }
    };

    const filteredSuppliers = suppliers.filter((supplier) =>
        `${supplier.name} ${supplier.email || ""} ${supplier.phone || ""} ${supplier.address || ""}`
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    return (
        <div className="suppliers-page">
            <div className="suppliers-header">
                <div>
                    <h1>Suppliers Management</h1>
                    <p>Manage your suppliers and their contact information.</p>
                </div>

                <button className="supplier-add-btn" onClick={openAddModal}>
                    <Plus size={18} />
                    Add Supplier
                </button>
            </div>

            {success && (
                <div className="supplier-success">{success}</div>
            )}

            {error && (
                <div className="supplier-error">{error}</div>
            )}

            <div className="supplier-toolbar">
                <div className="supplier-search">
                    <Search size={18} />
                    <input
                        type="text"
                        placeholder="Search suppliers..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <button
                    className="supplier-refresh-btn"
                    onClick={fetchSuppliers}
                    disabled={loading}
                >
                    <RefreshCw size={16} />
                    Refresh
                </button>
            </div>

            <div className="supplier-summary">
                <div className="supplier-summary-icon">
                    <Truck size={23} />
                </div>
                <div>
                    <span>Total Suppliers</span>
                    <h2>{suppliers.length}</h2>
                </div>
            </div>

            <div className="supplier-table-card">
                <div className="supplier-table-heading">
                    <h2>All Suppliers</h2>
                    <span>{filteredSuppliers.length} records</span>
                </div>

                {loading ? (
                    <div className="supplier-empty">
                        Loading suppliers...
                    </div>
                ) : filteredSuppliers.length === 0 ? (
                    <div className="supplier-empty">
                        <Truck size={35} />
                        <h3>No suppliers found</h3>
                        <p>Add a supplier or change your search.</p>
                    </div>
                ) : (
                    <div className="supplier-table-wrapper">
                        <table className="supplier-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Supplier Name</th>
                                    <th>Email</th>
                                    <th>Phone</th>
                                    <th>Address</th>
                                    <th>Created At</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredSuppliers.map((supplier) => (
                                    <tr key={supplier.id}>
                                        <td>#{supplier.id}</td>
                                        <td>
                                            <strong>{supplier.name}</strong>
                                        </td>
                                        <td>
                                            {supplier.email ? (
                                                <span className="supplier-contact">
                                                    <Mail size={14} />
                                                    {supplier.email}
                                                </span>
                                            ) : "—"}
                                        </td>
                                        <td>
                                            {supplier.phone ? (
                                                <span className="supplier-contact">
                                                    <Phone size={14} />
                                                    {supplier.phone}
                                                </span>
                                            ) : "—"}
                                        </td>
                                        <td>{supplier.address || "—"}</td>
                                        <td>
                                            {supplier.createdAt
                                                ? new Date(
                                                    supplier.createdAt
                                                ).toLocaleDateString()
                                                : "—"}
                                        </td>
                                        <td>
                                            <div className="supplier-actions">
                                                <button
                                                    className="supplier-edit-btn"
                                                    title="Edit"
                                                    onClick={() =>
                                                        openEditModal(supplier)
                                                    }
                                                >
                                                    <Pencil size={16} />
                                                </button>

                                                <button
                                                    className="supplier-delete-btn"
                                                    title="Delete"
                                                    onClick={() =>
                                                        handleDelete(supplier)
                                                    }
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {showModal && (
                <div className="supplier-modal-overlay">
                    <div className="supplier-modal">
                        <div className="supplier-modal-header">
                            <div>
                                <h2>
                                    {editingId
                                        ? "Edit Supplier"
                                        : "Add New Supplier"}
                                </h2>
                                <p>
                                    Enter the supplier information below.
                                </p>
                            </div>

                            <button type="button" onClick={closeModal}>
                                <X size={21} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit}>
                            <div className="supplier-form-group">
                                <label>Supplier Name *</label>
                                <input
                                    type="text"
                                    name="name"
                                    maxLength={100}
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Enter supplier name"
                                    required
                                />
                            </div>

                            <div className="supplier-form-group">
                                <label>Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    maxLength={150}
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Enter email address"
                                />
                            </div>

                            <div className="supplier-form-group">
                                <label>Phone</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    maxLength={16}
                                    value={formData.phone}
                                    onChange={handleChange}
                                    placeholder="e.g. +919876543210"
                                />
                            </div>

                            <div className="supplier-form-group">
                                <label>Address</label>
                                <textarea
                                    name="address"
                                    maxLength={300}
                                    rows={3}
                                    value={formData.address}
                                    onChange={handleChange}
                                    placeholder="Enter supplier address"
                                />
                            </div>

                            {error && (
                                <div className="supplier-error">{error}</div>
                            )}

                            <div className="supplier-modal-actions">
                                <button
                                    type="button"
                                    className="supplier-cancel-btn"
                                    onClick={closeModal}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="supplier-save-btn"
                                    disabled={saving}
                                >
                                    {saving
                                        ? "Saving..."
                                        : editingId
                                            ? "Update Supplier"
                                            : "Create Supplier"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Suppliers;
