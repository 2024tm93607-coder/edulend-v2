import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getEquipments } from '../redux/actions/equipmentActions';
import { Link } from 'react-router-dom'; // Import Link for navigation
import './EquipmentList.css'; // Import our new custom CSS

// Helper function to get status badge styles
const getAvailabilityBadge = (availability) => {
  switch (availability) {
    case 'available':
      return {
        className: 'badge-available',
        icon: 'bi-check-circle-fill',
        text: 'Available',
      };
    case 'maintenance':
      return {
        className: 'badge-maintenance',
        icon: 'bi-tools',
        text: 'Maintenance',
      };
    case 'unavailable':
      return {
        className: 'badge-unavailable',
        icon: 'bi-x-circle-fill',
        text: 'Unavailable',
      };
    default:
      return { className: 'bg-secondary', icon: 'bi-question-circle', text: 'Unknown' };
  }
};

// Helper function to get condition icon
const getConditionInfo = (condition) => {
  switch (condition) {
    case 'new':
      return { icon: 'bi-star-fill text-primary', text: 'New' };
    case 'good':
      return { icon: 'bi-hand-thumbs-up text-success', text: 'Good' };
    case 'used':
      return { icon: 'bi-arrow-down-up text-muted', text: 'Used' };
    case 'damaged':
      return { icon: 'bi-exclamation-triangle-fill text-danger', text: 'Damaged' };
    default:
      return { icon: 'bi-question-circle', text: condition };
  }
};

const EquipmentList = () => {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((state) => state.equipment);

  // Fetch equipment when the component loads
  useEffect(() => {
    dispatch(getEquipments());
  }, [dispatch]);

  // Show a loading spinner (centered)
  if (loading && items.length === 0) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-primary" style={{ width: '3rem', height: '3rem' }} role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  // Show a full-page error message
  if (error) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger" role="alert">
          <h4 className="alert-heading">Error Fetching Equipment</h4>
          <p>{error}</p>
          <hr />
          <p className="mb-0">Please try refreshing the page or contact support.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-4 mb-5">
      {/* Header Row */}
      <div className="d-flex justify-content-between align-items-center mb-4 pb-2 border-bottom">
        <h1 className="h2">Equipment Dashboard</h1>
        <Link to="/equipment/new" className="btn btn-primary d-flex align-items-center">
          <i className="bi bi-plus-lg me-2"></i>
          Add New Equipment
        </Link>
      </div>

      {/* Equipment Card Grid */}
      <div className="row g-4">
        {items.length === 0 && !loading && (
          <div className="col-12">
            <div className="alert alert-info" role="alert">
              No equipment found. <Link to="/equipment/new" className="alert-link">Try adding some!</Link>
            </div>
          </div>
        )}

        {items.map((item) => {
          const availability = getAvailabilityBadge(item.availability);
          const condition = getConditionInfo(item.condition);
          
          return (
            <div className="col-lg-4 col-md-6 mb-4" key={item._id}>
              <div className="card shadow-sm h-100 equipment-card">
                <div className="card-body pb-0">
                  <h5 className="card-title">{item.name}</h5>
                  <h6 className="card-subtitle mb-3 text-muted">
                    <i className="bi bi-tag-fill me-2"></i>{item.category}
                  </h6>
                  
                  <div className="d-flex justify-content-between text-muted mb-2">
                    <span>
                      <i title="Condition" className={`me-2 ${condition.icon}`}></i>
                      {condition.text}
                    </span>
                    <span>
                      <i title="Quantity" className="bi bi-box me-2"></i>
                      Quantity: <strong>{item.quantity}</strong>
                    </span>
                  </div>
                </div>
                
                <div className="card-footer bg-white border-0 pt-0 pb-3">
                  <div className={`badge-pill ${availability.className}`}>
                    <i className={`me-2 ${availability.icon}`}></i>
                    {availability.text}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default EquipmentList;
