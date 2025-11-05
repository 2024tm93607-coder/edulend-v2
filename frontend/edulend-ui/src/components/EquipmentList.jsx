import React, { useEffect, useState, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getEquipments, deleteEquipment } from '../redux/actions/equipmentActions';
import { Link } from 'react-router-dom'; // <-- Make sure Link is imported
import '../styles/EquipmentList.css'; // Import component-specific styles

// Helper function to get status badge styles
const getStatusBadge = (availability) => {
  switch (availability) {
    case 'available':
      return 'badge-available';
    case 'in_use':
      return 'badge-in-use';
    case 'maintenance':
      return 'badge-maintenance';
    case 'unavailable':
      return 'badge-unavailable';
    case 'damaged':
      return 'badge-damaged';
    default:
      return 'bg-secondary';
  }
};

const EquipmentList = () => {
  const dispatch = useDispatch();
  const { items: allItems, loading, error } = useSelector((state) => state.equipment);
  const handleDelete = (id, name) => {
    // Add a confirmation dialog
    if (window.confirm(`Are you sure you want to delete "${name}"?`)) {
      dispatch(deleteEquipment(id));
    }
  };
  // State for filters
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  const [filterAvailability, setFilterAvailability] = useState('');

  // Fetch equipment when the component loads
  useEffect(() => {
    dispatch(getEquipments());
  }, [dispatch]);

  // Memoized filtering
  const filteredItems = useMemo(() => {
    return allItems.filter((item) => {
      const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = filterCategory === '' || item.category === filterCategory;
      const matchesAvailability = filterAvailability === '' || item.availability === filterAvailability;
      
      return matchesSearch && matchesCategory && matchesAvailability;
    });
  }, [allItems, searchTerm, filterCategory, filterAvailability]);

  // Get unique categories for the dropdown
  const categories = useMemo(() => {
    return [...new Set(allItems.map(item => item.category))];
  }, [allItems]);

  // Show a loading spinner
  if (loading && allItems.length === 0) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  // Show an error message
  if (error) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger" role="alert">
          Error fetching equipment: {error}
        </div>
      </div>
    );
  }

  // Show the equipment list
  return (
    <div className="container-fluid mt-4 mb-5"> {/* Use container-fluid for more space */}
      {/* Header Bar */}
      <div className="d-flex justify-content-between align-items-center mb-4 pb-2 border-bottom">
        <h1 className="h3">Equipment Dashboard</h1>
        {/*
          HERE IS THE BUTTON. It's a <Link> component that
          routes 'to' the /equipment/new page.
        */}
        <Link to="/equipment/new" className="btn btn-primary d-none d-md-flex">
          <i className="bi bi-plus-lg me-2"></i>
          Add New Equipment
        </Link>
      </div>

      {/* Filter and Search Bar */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <div className="row g-3">
            <div className="col-md-5">
              <label htmlFor="search" className="form-label">Search by Name</label>
              <input
                type="text"
                id="search"
                className="form-control"
                placeholder="Search for equipment..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="col-md-4">
              <label htmlFor="filterCategory" className="form-label">Category</label>
              <select
                id="filterCategory"
                className="form-select"
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
              >
                <option value="">All Categories</option>
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>
            <div className="col-md-3">
              <label htmlFor="filterAvailability" className="form-label">Availability</label>
              <select
                id="filterAvailability"
                className="form-select"
                value={filterAvailability}
                onChange={(e) => setFilterAvailability(e.target.value)}
              >
                <option value="">All Statuses</option>
                <option value="available">Available</option>
                <option value="in_use">In Use</option>
                <option value="maintenance">Maintenance</option>
                <option value="unavailable">Unavailable</option>
                <option value="damaged">Damaged</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Equipment Grid */}
      <div className="row g-4">
        {filteredItems.length === 0 && !loading && (
          <div className="col-12">
            <p className="text-muted text-center fs-5 mt-5">
              No equipment found matching your filters.
            </p>
          </div>
        )}

        {/* Map over 'filteredItems' instead of 'items' */}
        {filteredItems.map((item) => (
          <div className="col-lg-4 col-md-6 mb-3" key={item._id}>
            <div className="card equipment-card h-100 shadow-sm border-0">
              <div className="card-body d-flex flex-column">
                <h5 className="card-title fw-bold">{item.name}</h5>
                <p className="card-subtitle mb-2 text-muted">
                  <i className="bi bi-tag-fill me-2"></i>
                  {item.category}
                </p>
                <div className="mt-auto">
                  <p className="card-text mb-1">
                    <strong>Condition:</strong> {item.condition}
                  </p>
                  <p className="card-text mb-2">
                    <strong>Quantity:</strong> {item.quantity}
                  </p>
                  <div className="d-flex justify-content-between align-items-center">
                    <span
                      className={`badge rounded-pill ${getStatusBadge(
                        item.availability
                      )}`}
                    >
                      {item.availability.charAt(0).toUpperCase() +
                        item.availability.slice(1).replace('_', ' ')}
                    </span>
                    {/* Placeholder for future buttons */}
                    {/* Action Buttons */}
                    <div>
                      <Link 
                        to={`/equipment/edit/${item._id}`} 
                        className="btn btn-sm btn-outline-secondary me-1" 
                        title="Edit"
                      >
                        <i className="bi bi-pencil"></i>
                      </Link>
                      <button 
                    className="btn btn-sm btn-outline-danger" 
                    title="Delete"
                    onClick={() => handleDelete(item._id, item.name)}
                    disabled={loading} // Disable button while any loading is happening
                  >
                    <i className="bi bi-trash"></i>
                  </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EquipmentList;
