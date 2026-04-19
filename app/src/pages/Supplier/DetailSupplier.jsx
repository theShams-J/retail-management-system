import React from 'react';
import { useLocation, useNavigate, NavLink } from 'react-router-dom';
import Card from "../../components/Card";
import AppConfig from "../../config/AppConfig";

function SupplierDetail() {
    const location = useLocation();
    const navigate = useNavigate();
    
    // Catch the supplier data passed via navigation state
    const supplier = location.state;

    // If page is refreshed and state is lost, redirect back to list
    if (!supplier) {
        return (
            <div className="text-center mt-5">
                <h4>No supplier data found.</h4>
                <NavLink to="/supplier/manage" className="btn btn-primary mt-3">Back to List</NavLink>
            </div>
        );
    }
    const handleDelete = async () => {
    // 1. Ask for confirmation
    if (window.confirm(`Are you sure you want to delete ${supplier.name}?`)) {
        try {
            const getToken = () => localStorage.getItem('token') || Cookie.get("token");

            // 2. Call the API
            const res = await fetch(`${AppConfig.apiUrl}/suppliers/${supplier.id}`, {
                method: "DELETE",
                headers: {
                    "Accept": "application/json",
                    "Authorization": `Bearer ${getToken()}`
                }
            });

            const data = await res.json();

            if (res.ok) {
                alert("Supplier deleted successfully!");
                navigate("/supplier/manage"); // Redirect to list after delete
            } else {
                alert(data.message || "Delete failed.");
            }
        } catch (error) {
            console.error("Delete error:", error);
            alert("An error occurred while deleting.");
        }
    }
};

    return (
        <>
            <div className="mb-3 d-flex justify-content-between">
                <NavLink className="btn btn-secondary" to="/supplier/manage">
                    <i className="fa fa-arrow-left"></i> Back to List
                </NavLink>
                <button 
                    className="btn btn-primary" 
                    onClick={() => navigate("/supplier/edit", { state: supplier })}
                >
                    <i className="fa fa-edit"></i> Edit This Supplier
                </button>
            </div>

            <Card title="Supplier Information">
                <div className="row">
                    {/* Left Side: Photo */}
                    <div className="col-md-4 text-center mb-4">
                        <div className="p-3 border rounded bg-light">
                            <img 
                                src={`${AppConfig.baseUrl}/img/suppliers/${supplier.photo}`} 
                                alt={supplier.name}
                                className="img-fluid rounded shadow-sm"
                                style={{ maxHeight: '300px', width: '100%', objectFit: 'cover' }}
                                onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.src = "https://placehold.co/400x400?text=No+Photo+Available";
                                }}
                            />
                        </div>
                    </div>

                    {/* Right Side: Data */}
                    <div className="col-md-8">
                        <table className="table table-bordered">
                            <tbody>
                                <tr>
                                    <th className="bg-light" style={{ width: '30%' }}>Supplier ID</th>
                                    <td>{supplier.id}</td>
                                </tr>
                                <tr>
                                    <th className="bg-light">Full Name</th>
                                    <td><span className="h5 text-primary">{supplier.name}</span></td>
                                </tr>
                                <tr>
                                    <th className="bg-light">Mobile Number</th>
                                    <td>{supplier.mobile}</td>
                                </tr>
                                <tr>
                                    <th className="bg-light">Email Address</th>
                                    <td>
                                        <a href={`mailto:${supplier.email}`}>{supplier.email}</a>
                                    </td>
                                </tr>
                                <tr>
                                    <th className="bg-light">Office Address</th>
                                    <td>{supplier.address || <span className="text-muted italic">Not Provided</span>}</td>
                                </tr>
                                <tr>
                                    <th className="bg-light">Member Since</th>
                                    <td>{new Date(supplier.created_at).toLocaleDateString() || 'N/A'}</td>
                                </tr>
                            </tbody>
                        </table>

                        <div className="mt-4 p-3 border-start border-4 border-info bg-light">
                            <h6>Quick Actions</h6>
                            <div className="btn-group mt-2">
                                <a href={`tel:${supplier.mobile}`} className="btn btn-outline-success">
                                    <i className="fa fa-phone"></i> Call
                                </a>
                                <button 
    className="btn btn-outline-danger" 
    onClick={handleDelete}
>
    <i className="fa fa-trash"></i> Delete
</button>
                            </div>
                        </div>
                    </div>
                </div>
            </Card>
        </>
    );
}

export default SupplierDetail;