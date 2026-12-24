
import { useEffect, useState } from "react";
import {
    Plus,
    Search,
    Pencil,
    Trash2,
    X,
    Tags,
    RefreshCw,
} from "lucide-react";
import api from "../../services/api";
import "./Categories.css";

function Categories() {
    const [categories, setCategories] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [editingId, setEditingId] = useState(null);

    const [formData, setFormData] = useState({
        name: "",
        description: "",
    });

    const fetchCategories = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("/categories");
            setCategories(response.data);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to load categories."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    const openAddModal = () => {
        setEditingId(null);
        setFormData({ name: "", description: "" });
        setError("");
        setSuccess("");
        setShowModal(true);
    };

    const openEditModal = (category) => {
        setEditingId(category.id);
        setFormData({
            name: category.name || "",
            description: category.description || "",
        });
        setError("");
        setSuccess("");
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
        setEditingId(null);
        setFormData({ name: "", description: "" });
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
            setError("Category name is required.");
            return;
        }

        try {
            setSaving(true);
            setError("");

            const payload = {
                name: formData.name.trim(),
                description: formData.description.trim(),
            };

            if (editingId) {
                await api.put(`/categories/${editingId}`, payload);
                setSuccess("Category updated successfully!");
            } else {
                await api.post("/categories", payload);
                setSuccess("Category created successfully!");
            }

            closeModal();
            await fetchCategories();
            setSuccess(
                editingId
                    ? "Category updated successfully!"
                    : "Category created successfully!"
            );
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to save category."
            );
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (category) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${category.name}"?`
        );

        if (!confirmed) return;

        try {
            setError("");
            setSuccess("");

            await api.delete(`/categories/${category.id}`);

            setSuccess("Category deleted successfully!");
            await fetchCategories();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to delete category. It may be in use by products."
            );
        }
    };

    const filteredCategories = categories.filter((category) =>
        `${category.name} ${category.description || ""}`
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    return (
        <div className="categories-page">
            <div className="categories-header">
                <div>
                    <h1>Categories Management</h1>
                    <p>Manage and organize your product categories.</p>
                </div>

                <button className="category-add-btn" onClick={openAddModal}>
                    <Plus size={18} />
                    Add Category
                </button>
            </div>

            {success && (
                <div className="category-success">{success}</div>
            )}

            {error && (
                <div className="category-error">{error}</div>
            )}

            <div className="category-toolbar">
                <div className="category-search">
                    <Search size={18} />
                    <input
                        type="text"
                        placeholder="Search categories..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <button
                    className="category-refresh-btn"
                    onClick={fetchCategories}
                    disabled={loading}
                >
                    <RefreshCw size={16} />
                    Refresh
                </button>
            </div>

            <div className="category-summary">
                <div className="category-summary-icon">
                    <Tags size={23} />
                </div>
                <div>
                    <span>Total Categories</span>
                    <h2>{categories.length}</h2>
                </div>
            </div>

            <div className="category-table-card">
                <div className="category-table-heading">
                    <h2>All Categories</h2>
                    <span>{filteredCategories.length} records</span>
                </div>

                {loading ? (
                    <div className="category-empty">
                        Loading categories...
                    </div>
                ) : filteredCategories.length === 0 ? (
                    <div className="category-empty">
                        <Tags size={35} />
                        <h3>No categories found</h3>
                        <p>Add a category or change your search.</p>
                    </div>
                ) : (
                    <div className="category-table-wrapper">
                        <table className="category-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Category Name</th>
                                    <th>Description</th>
                                    <th>Created At</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredCategories.map((category) => (
                                    <tr key={category.id}>
                                        <td>#{category.id}</td>
                                        <td>
                                            <strong>{category.name}</strong>
                                        </td>
                                        <td>
                                            {category.description || "—"}
                                        </td>
                                        <td>
                                            {category.createdAt
                                                ? new Date(
                                                    category.createdAt
                                                ).toLocaleDateString()
                                                : "—"}
                                        </td>
                                        <td>
                                            <div className="category-actions">
                                                <button
                                                    className="category-edit-btn"
                                                    title="Edit"
                                                    onClick={() =>
                                                        openEditModal(category)
                                                    }
                                                >
                                                    <Pencil size={16} />
                                                </button>

                                                <button
                                                    className="category-delete-btn"
                                                    title="Delete"
                                                    onClick={() =>
                                                        handleDelete(category)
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
                <div className="category-modal-overlay">
                    <div className="category-modal">
                        <div className="category-modal-header">
                            <div>
                                <h2>
                                    {editingId
                                        ? "Edit Category"
                                        : "Add New Category"}
                                </h2>
                                <p>
                                    Enter the category information below.
                                </p>
                            </div>

                            <button onClick={closeModal}>
                                <X size={21} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit}>
                            <div className="category-form-group">
                                <label>Category Name *</label>
                                <input
                                    type="text"
                                    name="name"
                                    maxLength={100}
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Enter category name"
                                    required
                                />
                            </div>

                            <div className="category-form-group">
                                <label>Description</label>
                                <textarea
                                    name="description"
                                    maxLength={500}
                                    rows={4}
                                    value={formData.description}
                                    onChange={handleChange}
                                    placeholder="Enter category description"
                                />
                            </div>

                            {error && (
                                <div className="category-error">{error}</div>
                            )}

                            <div className="category-modal-actions">
                                <button
                                    type="button"
                                    className="category-cancel-btn"
                                    onClick={closeModal}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="category-save-btn"
                                    disabled={saving}
                                >
                                    {saving
                                        ? "Saving..."
                                        : editingId
                                            ? "Update Category"
                                            : "Create Category"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Categories;
