import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { updateEquipment } from '../redux/actions/equipmentActions';

const EditEquipmentForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  // 1. Get the 'id' from the URL (e.g., /equipment/edit/3)
  const { id } = useParams();

  // 2. Find the specific item in the Redux store
  // We use String() for a safe comparison, as URL params are always strings
  const itemToEdit = useSelector((state) =>
    state.equipment.items.find((item) => String(item._id) === id)
  );
  
  const { loading, error } = useSelector((state) => state.equipment);

  const [formData, setFormData] = useState({
    name: '',
    category: '',
    condition: 'new',
    quantity: 1,
    availability: 'available',
  });
  
  const [isSubmitted, setIsSubmitted] = useState(false);

  // 3. Populate the form when the component loads or itemToEdit is found
  useEffect(() => {
    if (itemToEdit) {
      setFormData({
        name: itemToEdit.name,
        category: itemToEdit.category,
        condition: itemToEdit.condition,
        quantity: itemToEdit.quantity,
        availability: itemToEdit.availability,
      });
    }
  }, [itemToEdit]); // This effect runs when itemToEdit changes

  // 4. Handle successful submission (redirect)
  useEffect(() => {
    if (isSubmitted && !loading && !error) {
      navigate('/equipment');
    }
  }, [isSubmitted, loading, error, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'quantity' ? parseInt(value) : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (loading) return;
    
    setIsSubmitted(true);
    // 5. Dispatch the 'updateEquipment' action with the ID and new data
    dispatch(updateEquipment(id, formData));
  };

  // If the item isn't found (e.g., bad URL or data not loaded)
  if (!itemToEdit && !loading) {
    return (
      <div className="container mt-4">
        <div className="alert alert-danger">Equipment item not found.</div>
      </div>
    );
  }

  // Show loading spinner while finding item
  if (loading && !isSubmitted) {
     return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  // ----- Form Categories (same as Add form) -----
  const categories = ['Lab', 'Sports', 'Media', 'Music', 'Other'];
  const conditions = ['new', 'good', 'used', 'damaged'];
  const availabilities = ['available', 'maintenance', 'unavailable', 'in_use', 'damaged'];

  return (
    <div className="container mt-4 mb-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card shadow-sm border-0">
            <div className="card-body p-4 p-md-5">
              <h1 className="h3 mb-4 fw-bold">Edit Equipment</h1>
              
              <form onSubmit={handleSubmit}>
                {error && isSubmitted && (
                  <div className="alert alert-danger" role="alert">
                    Failed to update equipment: {error}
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
                      min="0" // Can be 0 if 'unavailable'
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

                  {/* Availability */}
                  <div className="col-md-6 mb-3">
                    <label htmlFor="availability" className="form-label">Status</label>
                    <select
                      className="form-select"
                      id="availability"
                      name="availability"
                      value={formData.availability}
                      onChange={handleChange}
                    >
                      {availabilities.map(avail => (
                        <option key={avail} value={avail}>{avail.charAt(0).toUpperCase() + avail.slice(1).replace('_', ' ')}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="mt-4 d-flex justify-content-end">
                  <button 
                    type="button" 
                    className="btn btn-secondary me-2" 
                    onClick={() => navigate('/equipments')}
                    disabled={loading}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary" onClick={() => navigate('/equipments')} disabled={loading}>
                    {loading && isSubmitted ? (
                      <>
                        <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                        Saving...
                      </>
                    ) : 'Save Changes'}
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

export default EditEquipmentForm;