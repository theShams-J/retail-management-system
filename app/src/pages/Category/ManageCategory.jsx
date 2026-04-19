import { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import AppConfig from "../../config/AppConfig";
import Card from "../../components/Card";

function ManageCategory() {
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCategories();
  }, []);

  const getToken = () => localStorage.getItem('token');

  const fetchCategories = async () => {
    try {
      const res = await fetch(`${AppConfig.apiUrl}/categories`, {
        headers: {
          "Accept": "application/json",
          "Authorization": `Bearer ${getToken()}`
        },
      });
      const data = await res.json();
      setCategories(data.categories || []);
    } catch (err) {
      console.error("Error:", err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this category?")) return;

    try {
      const res = await fetch(`${AppConfig.apiUrl}/categories/${id}`, {
        method: "DELETE",
        headers: {
          "Accept": "application/json",
          "Authorization": `Bearer ${getToken()}`
        },
      });
      if (res.ok) {
        setCategories(categories.filter(cat => cat.id !== id));
      }
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <NavLink className="btn btn-primary" to="/category/create">New Category</NavLink>
      </div>

      <Card title="Manage Categories">
        <table className="table table-hover">
          <thead className="table-light">
            <tr>
              <th>ID</th>
              <th>Category Name</th>
              <th>Section ID</th>
              <th className="text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((cat) => (
              <tr key={cat.id} className="align-middle">
                <td>{cat.id}</td>
                <td><strong>{cat.name}</strong></td>
                <td>Section {cat.section_id}</td>
                <td className="text-center">
                  <div className="btn-group">
                    <button
                      onClick={() => navigate("/category/edit", { state: cat })}
                      className="btn btn-sm btn-outline-primary"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(cat.id)}
                      className="btn btn-sm btn-outline-danger"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {categories.length === 0 && (
          <div className="text-center p-5 text-muted">No categories available.</div>
        )}
      </Card>
    </>
  );
}

export default ManageCategory;