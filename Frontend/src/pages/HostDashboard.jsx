
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

function HostDashboard() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    location: "",
    price: "",
    category: "Apartment",
  });

  const fetchMyListings = async () => {
    try {
      setError("");
      const response = await API.get("/listings");

      const currentUser = JSON.parse(
        localStorage.getItem("user") || "{}"
      );

      const allListings = response.data.data || [];

      const myListings = allListings.filter((listing) => {
        const hostId =
          typeof listing.host === "object"
            ? listing.host?._id
            : listing.host;

        return hostId === currentUser.id ||
          hostId === currentUser._id;
      });

      setListings(myListings);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load your listings"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyListings();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      location: "",
      price: "",
      category: "Apartment",
    });

    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const payload = {
        ...formData,
        price: Number(formData.price),
      };

      if (editingId) {
        await API.put(`/listings/${editingId}`, payload);
      } else {
        await API.post("/listings", payload);
      }

      resetForm();
      await fetchMyListings();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to save listing"
      );
    }
  };

  const handleEdit = (listing) => {
    setEditingId(listing._id);

    setFormData({
      title: listing.title || "",
      description: listing.description || "",
      location: listing.location || "",
      price: listing.price || "",
      category: listing.category || "Apartment",
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this property?"
    );

    if (!confirmed) return;

    try {
      await API.delete(`/listings/${id}`);
      await fetchMyListings();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to delete listing"
      );
    }
  };

  return (
    <div className="host-dashboard">
      <div className="host-dashboard-header">
        <div>
          <span className="eyebrow">HOST CONTROL CENTER</span>
          <h1>Your properties</h1>
          <p>Manage your StayScape property listings.</p>
        </div>

        <Link to="/" className="dashboard-home-link">
          View website
        </Link>
      </div>

      <div className="host-stats">
        <div className="host-stat-card">
          <span>Total properties</span>
          <h2>{listings.length}</h2>
        </div>
      </div>

      <div className="host-dashboard-content">
        <section className="host-form-card">
          <h2>
            {editingId ? "Update property" : "Add a new property"}
          </h2>

          <p>
            Enter the details of the property you want to list.
          </p>

          <form onSubmit={handleSubmit}>
            <label>Property title</label>
            <input
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Luxury apartment"
              required
            />

            <label>Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe your property..."
              required
            />

            <label>Location</label>
            <input
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="Hyderabad"
              required
            />

            <label>Price per night (₹)</label>
            <input
              type="number"
              name="price"
              min="1"
              value={formData.price}
              onChange={handleChange}
              placeholder="3000"
              required
            />

            <label>Category</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
            >
              <option value="Apartment">Apartment</option>
              <option value="Villa">Villa</option>
              <option value="House">House</option>
              <option value="Beach House">Beach House</option>
              <option value="Cottage">Cottage</option>
            </select>

            {error && (
              <p className="form-error">{error}</p>
            )}

            <button type="submit" className="auth-submit">
              {editingId ? "Update property" : "Create listing"}
            </button>

            {editingId && (
              <button
                type="button"
                className="dashboard-cancel-btn"
                onClick={resetForm}
              >
                Cancel editing
              </button>
            )}
          </form>
        </section>

        <section className="host-listings-section">
          <h2>Your listings</h2>

          {loading ? (
            <p>Loading your properties...</p>
          ) : listings.length === 0 ? (
            <div className="empty-state">
              <h3>No properties yet</h3>
              <p>Create your first property using the form.</p>
            </div>
          ) : (
            <div className="host-listings-list">
              {listings.map((listing) => (
                <div className="host-listing-item" key={listing._id}>
                  <div>
                    <h3>{listing.title}</h3>
                    <p>{listing.location}</p>
                    <strong>₹{listing.price} / night</strong>
                  </div>

                  <div className="host-listing-actions">
                    <button
                      type="button"
                      onClick={() => handleEdit(listing)}
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(listing._id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default HostDashboard;
