import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AppConfig from "../../config/AppConfig";

function CreateCategory() {
  const [name, setName] = useState("");
  const [sectionId, setSectionId] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
  e.preventDefault();

  // 1. Get the token from local storage
  const token = localStorage.getItem("token");

  const response = await fetch(`${AppConfig.apiUrl}/categories`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json",
      // 2. Add the Authorization header
      "Authorization": `Bearer ${token}`, 
    },
    body: JSON.stringify({
      name: name,
      section_id: sectionId,
    }),
  });

  if (response.ok) {
    navigate("/category/manage");
  } else {
    // 3. Better error logging
    const errorData = await response.json();
    console.error("Server Response:", errorData);
    
    if (response.status === 401) {
      alert("Session expired. Please login again.");
    } else {
      alert(errorData.message || "Error creating category.");
    }
  }
};

  return (
    <div className="card p-4 shadow-sm border-0">
      <h4 className="mb-4">Create New Category</h4>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Category Name</label>
          <input 
            type="text" 
            className="form-control" 
            placeholder="Enter category name"
            onChange={(e) => setName(e.target.value)} 
            required 
          />
        </div>
        
        <div className="mb-3">
          <label className="form-label">Section ID</label>
          <input 
            type="number" 
            className="form-control" 
            placeholder="Enter Section ID (e.g. 1)"
            onChange={(e) => setSectionId(e.target.value)} 
            required 
          />
        </div>

        <button type="submit" className="btn btn-primary px-4">Save Category</button>
      </form>
    </div>
  );
}

export default CreateCategory;