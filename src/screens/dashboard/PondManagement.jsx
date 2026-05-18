import React, { useState } from 'react';
import './PondManagement.css';
import { FaPlus, FaTrash, FaEdit, FaFish, FaWater, FaChartBar, FaSave, FaTimes } from 'react-icons/fa';

const PondManagement = () => {
  const [ponds, setPonds] = useState([
    {
      id: 1,
      name: "Main Pond",
      species: "Silver Fish",
      size: "500 sqm",
      capacity: "5000 fish",
      status: "active",
      waterQuality: "good",
      temperature: "27°C",
      ph: "7.2"
    },
    {
      id: 2,
      name: "Breeding Pond",
      species: "Rohu",
      size: "200 sqm",
      capacity: "2000 fish",
      status: "active",
      waterQuality: "warning",
      temperature: "26°C",
      ph: "7.4"
    },
    {
      id: 3,
      name: "Nursery Pond",
      species: "Mahseer",
      size: "100 sqm",
      capacity: "1000 fish",
      status: "inactive",
      waterQuality: "good",
      temperature: "28°C",
      ph: "7.1"
    },
    {
      id: 4,
      name: "Z Pond",
      species: "Sole",
      size: "100 sqm",
      capacity: "1000 fish",
      status: "inactive",
      waterQuality: "good",
      temperature: "28°C",
      ph: "7.1"
    }
  ]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [newPond, setNewPond] = useState({
    name: "",
    species: "Silver Fish",
    size: "",
    capacity: ""
  });

  // EDIT STATE
  const [editingPondId, setEditingPondId] = useState(null);
  const [editForm, setEditForm] = useState({
    name: "",
    species: "Silver Fish",
    size: "",
    capacity: ""
  });

  const handleAddPond = (e) => {
    e.preventDefault();
    const pondToAdd = {
      id: ponds.length + 1,
      name: newPond.name,
      species: newPond.species,
      size: `${newPond.size} sqm`,
      capacity: `${newPond.capacity} fish`,
      status: "active",
      waterQuality: "good",
      temperature: "27°C",
      ph: "7.2"
    };
    setPonds([...ponds, pondToAdd]);
    setNewPond({ name: "", species: "Silver Fish", size: "", capacity: "" });
    setShowAddForm(false);
  };

  const deletePond = (id) => {
    setPonds(ponds.filter(pond => pond.id !== id));
  };

  // EDIT FUNCTIONS
  const startEditing = (pond) => {
    setEditingPondId(pond.id);
    setEditForm({
      name: pond.name,
      species: pond.species,
      size: pond.size.replace(' sqm', ''),
      capacity: pond.capacity.replace(' fish', '')
    });
  };

  const saveEdit = (id) => {
    const updatedPonds = ponds.map(pond => {
      if (pond.id === id) {
        return {
          ...pond,
          name: editForm.name,
          species: editForm.species,
          size: `${editForm.size} sqm`,
          capacity: `${editForm.capacity} fish`
        };
      }
      return pond;
    });
    setPonds(updatedPonds);
    setEditingPondId(null);
    setEditForm({ name: "", species: "Silver Fish", size: "", capacity: "" });
  };

  const cancelEdit = () => {
    setEditingPondId(null);
    setEditForm({ name: "", species: "Silver Fish", size: "", capacity: "" });
  };

  return (
    <div className="pond-management">
      <div className="management-header dashboard-card">
        <h2><FaWater /> Pond Management</h2>
        <p>Manage all your aquaculture ponds</p>
        
        <button 
          className="dashboard-btn"
          onClick={() => setShowAddForm(!showAddForm)}
        >
          <FaPlus /> {showAddForm ? "Cancel" : "Add New Pond"}
        </button>
      </div>

      {/* Add Pond Form */}
      {showAddForm && (
        <div className="add-pond-form dashboard-card">
          <h3>Add New Pond</h3>
          <form onSubmit={handleAddPond}>
            <div className="form-grid">
              <div className="form-group">
                <label>Pond Name *</label>
                <input
                  type="text"
                  className="dashboard-input"
                  value={newPond.name}
                  onChange={(e) => setNewPond({...newPond, name: e.target.value})}
                  required
                  placeholder="e.g., Main Production Pond"
                />
              </div>
              
              <div className="form-group">
                <label>Fish Species *</label>
                <select 
                  className="dashboard-input"
                  value={newPond.species}
                  onChange={(e) => setNewPond({...newPond, species: e.target.value})}
                  required
                >
                  <option value="Silver Fish">Silver Fish</option>
                  <option value="Rohu">Rohu</option>
                  <option value="Mahseer">Mahseer</option>
                  <option value="Sole">Sole</option>
                  <option value="Mixed">Mixed</option>
                </select>
              </div>
              
              <div className="form-group">
                <label>Size (square meters) *</label>
                <input
                  type="number"
                  className="dashboard-input"
                  value={newPond.size}
                  onChange={(e) => setNewPond({...newPond, size: e.target.value})}
                  required
                  placeholder="e.g., 500"
                />
              </div>
              
              <div className="form-group">
                <label>Capacity (number of fish) *</label>
                <input
                  type="number"
                  className="dashboard-input"
                  value={newPond.capacity}
                  onChange={(e) => setNewPond({...newPond, capacity: e.target.value})}
                  required
                  placeholder="e.g., 5000"
                />
              </div>
            </div>
            
            <div className="form-actions">
              <button type="submit" className="dashboard-btn">
                Add Pond
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Ponds Grid */}
      <div className="ponds-grid">
        {ponds.map(pond => (
          <div key={pond.id} className="pond-card dashboard-card">
            <div className="pond-header">
              <div className="pond-info">
                {editingPondId === pond.id ? (
                  <input
                    type="text"
                    className="dashboard-input edit-input"
                    value={editForm.name}
                    onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                    placeholder="Pond Name"
                  />
                ) : (
                  <h3>{pond.name}</h3>
                )}
                <span className={`pond-status ${pond.status}`}>
                  {pond.status === "active" ? "🟢 Active" : "⚪ Inactive"}
                </span>
              </div>
              <div className="pond-actions">
                {editingPondId === pond.id ? (
                  <>
                    <button 
                      className="icon-btn save" 
                      title="Save"
                      onClick={() => saveEdit(pond.id)}
                    >
                      <FaSave />
                    </button>
                    <button 
                      className="icon-btn cancel" 
                      title="Cancel"
                      onClick={cancelEdit}
                    >
                      <FaTimes />
                    </button>
                  </>
                ) : (
                  <>
                    <button 
                      className="icon-btn" 
                      title="Edit"
                      onClick={() => startEditing(pond)}
                    >
                      <FaEdit />
                    </button>
                    <button 
                      className="icon-btn delete" 
                      title="Delete" 
                      onClick={() => deletePond(pond.id)}
                    >
                      <FaTrash />
                    </button>
                  </>
                )}
              </div>
            </div>
            
            {/* Edit Mode or View Mode */}
            {editingPondId === pond.id ? (
              <div className="edit-form-fields">
                <div className="form-group">
                  <label>Species</label>
                  <select 
                    className="dashboard-input"
                    value={editForm.species}
                    onChange={(e) => setEditForm({...editForm, species: e.target.value})}
                  >
                    <option value="Silver Fish">Silver Fish</option>
                    <option value="Rohu">Rohu</option>
                    <option value="Mahseer">Mahseer</option>
                    <option value="Sole">Sole</option>
                    <option value="Mixed">Mixed</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <label>Size (sqm)</label>
                  <input
                    type="number"
                    className="dashboard-input"
                    value={editForm.size}
                    onChange={(e) => setEditForm({...editForm, size: e.target.value})}
                    placeholder="Size in sqm"
                  />
                </div>
                
                <div className="form-group">
                  <label>Capacity</label>
                  <input
                    type="number"
                    className="dashboard-input"
                    value={editForm.capacity}
                    onChange={(e) => setEditForm({...editForm, capacity: e.target.value})}
                    placeholder="Number of fish"
                  />
                </div>
              </div>
            ) : (
              <>
                <div className="pond-details">
                  <div className="detail-item">
                    <FaFish className="detail-icon" />
                    <div>
                      <span className="detail-label">Species</span>
                      <span className="detail-value">{pond.species}</span>
                    </div>
                  </div>
                  
                  <div className="detail-item">
                    <div className="size-icon">📏</div>
                    <div>
                      <span className="detail-label">Size</span>
                      <span className="detail-value">{pond.size}</span>
                    </div>
                  </div>
                  
                  <div className="detail-item">
                    <FaWater className="detail-icon" />
                    <div>
                      <span className="detail-label">Water Quality</span>
                      <span className={`detail-value ${pond.waterQuality}`}>
                        {pond.waterQuality === "good" ? "✅ Good" : "⚠️ Warning"}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="pond-stats">
                  <div className="stat">
                    <span className="stat-label">Temperature</span>
                    <span className="stat-value">{pond.temperature}</span>
                  </div>
                  <div className="stat">
                    <span className="stat-label">pH Level</span>
                    <span className="stat-value">{pond.ph}</span>
                  </div>
                  <div className="stat">
                    <span className="stat-label">Capacity</span>
                    <span className="stat-value">{pond.capacity}</span>
                  </div>
                </div>
              </>
            )}
            
            <button className="dashboard-btn dashboard-btn-secondary">
              <FaChartBar /> View Analytics
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PondManagement;