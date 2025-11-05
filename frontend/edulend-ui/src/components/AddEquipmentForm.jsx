import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { createEquipment } from '../redux/actions/equipmentActions';

const AddEquipmentForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.equipment);

  const [formData, setFormData] = useState({
    name: '',
    category: '',
    condition: 'new',
    quantity: 1,
    availability: 'available',
  });
  
  // This state tracks if we've *tried* to submit
  const [isSubmitted, setIsSubmitted] = useState(false);

  // This effect handles redirecting *after* the async action is done
  useEffect(() => {
    // If we have submitted AND we are not loading anymore...
    if (isSubmitted && !loading && !error) {
      // Navigate back to the main list
      navigate('/equipment');
    }
    // We only want this to run when loading or isSubmitted changes
  }, [isSubmitted, loading, error, navigate]);


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      // Ensure quantity is stored as a number
      [name]: name === 'quantity' ? parseInt(value) : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (loading) return; // Prevent double-clicks
    
    setIsSubmitted(true);
    dispatch(createEquipment(formData));
  };

  // Categories seen in your mock data
  const categories = ['Lab', 'Sports', 'Media', 'Music', 'Other'];
  const conditions = ['new', 'good', 'used', 'damaged'];
  const availabilities = ['available', 'maintenance', 'unavailable'];

  return (
    <div className="container mt-4 mb-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card shadow-sm border-0">
            <div className="card-body p-4 p-md-5">
              <h1 className="h3 mb-4 fw-bold">Add New Equipment</h1>
              
              <form onSubmit={handleSubmit}>
                {/* Error Display */}
                {error && isSubmitted && (
                  <div className="alert alert-danger" role="alert">
                    Failed to create equipment: {error}
                  </div>
                )}

                {/* Equipment Name */}
                <div className="mb-3">
                  <label htmlFor="name" className="form-label">Equipment Name</label>
                  <input
                    type="text"
                    className="form-control"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="row">
                  {/* Category */}
                  <div className="col-md-6 mb-3">
                    <label htmlFor="category" className="form-label">Category</label>
                    <select
                      className="form-select"
                      id="category"
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      required
                    >
                      <option value="" disabled>Select a category...</option>
                      {categories.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>

                  {/* Quantity */}
                  <div className="col-md-6 mb-3">
                    <label htmlFor="quantity" className="form-label">Quantity</label>
                    <input
                      type="number"
                      className="form-control"
                      id="quantity"
                      name="quantity"
                      value={formData.quantity}
                      onChange={handleChange}
                      min="1"
                      required
                    />
                  </div>
                </div>

                <div className="row">
                  {/* Condition */}
                  <div className="col-md-6 mb-3">
                    <label htmlFor="condition" className="form-label">Condition</label>
                    <select
                      className="form-select"
                      id="condition"
                      name="condition"
                      value={formData.condition}
                      onChange={handleChange}
                    >
                      {conditions.map(con => (
                        <option key={con} value={con}>{con.charAt(0).toUpperCase() + con.slice(1)}</option>
                      ))}
                    </select>
                  </div>

                  {/* Initial Availability */}
                  <div className="col-md-6 mb-3">
                    <label htmlFor="availability" className="form-label">Initial Status</label>
                    <select
                      className="form-select"
                      id="availability"
                      name="availability"
                      value={formData.availability}
                      onChange={handleChange}
                    >
                      {availabilities.map(avail => (
                        <option key={avail} value={avail}>{avail.charAt(0).toUpperCase() + avail.slice(1)}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="mt-4">
                  <button type="submit" className="btn btn-primary w-100" onClick={() => navigate('/equipments')} disabled={loading}>
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                        Saving...
                      </>
                    ) : 'Add Equipment'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddEquipmentForm;