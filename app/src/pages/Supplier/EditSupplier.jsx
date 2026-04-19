import React, { useState } from 'react';
import { useLocation, useNavigate, NavLink } from 'react-router-dom';
import Card from "../../components/Card";
import AppConfig from "../../config/AppConfig";
import Cookie from "../../utils/cookie";

function EditSupplier() {
    const location = useLocation();
    const navigate = useNavigate();
    
    // Retrieve the supplier object passed from the Manage page
    const supplierData = location.state;

    // Redirect if no data is found (prevents crash on refresh)
    if (!supplierData) {
        navigate('/supplier/manage');
    }

    const [form, setForm] = useState({
        name: supplierData?.name || '',
        mobile: supplierData?.mobile || '',
        email: supplierData?.email || '',
        address: supplierData?.address || '',
        photo: null
    });

    // Handle existing photo vs new preview
    const [preview, setPreview] = useState(
        supplierData?.photo ? `${AppConfig.baseUrl}/img/suppliers/${supplierData.photo}` : null
    );

    const [loading, setLoading] = useState(false);

    const getToken = () => localStorage.getItem('token') || Cookie.get("token");

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setForm({ ...form, photo: file });
            setPreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        const formData = new FormData();
        formData.append('name', form.name);
        formData.append('mobile', form.mobile);
        formData.append('email', form.email);
        formData.append('address', form.address);
        
        // CRITICAL: Laravel requires _method=PUT for multipart updates
        formData.append('_method', 'PUT'); 

        if (form.photo) {
            formData.append('photo', form.photo);
        }

        try {
            const response = await fetch(`${AppConfig.apiUrl}/suppliers/${supplierData.id}`, {
                method: 'POST', // Use POST because of FormData limitations with PUT
                headers: {
                    "Accept": "application/json",
                    "Authorization": `Bearer ${getToken()}`
                },
                body: formData
            });

            const data = await response.json();

            if (response.ok) {
                alert("Supplier updated successfully!");
                navigate('/supplier/manage');
            } else {
                alert(data.message || "Update failed.");
            }
        } catch (error) {
            console.error("Update error:", error);
            alert("An error occurred while updating.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <div className="mb-3">
                <NavLink className="btn btn-secondary" to="/supplier/manage">
                   <i className="fa fa-arrow-left"></i> Back to List
                </NavLink>
            </div>

            <Card title={`Edit Supplier: ${supplierData?.name}`}>
                <form onSubmit={handleSubmit}>
                    <div className="row">
                        <div className="col-md-8">
                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <label className="form-label fw-bold">Name</label>
                                    <input 
                                        type="text"
                                        name="name"
                                        className="form-control"
                                        value={form.name} 
                                        onChange={handleChange} 
                                        required
                                    />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label className="form-label fw-bold">Mobile</label>
                                    <input 
                                        type="text"
                                        name="mobile"
                                        className="form-control"
                                        value={form.mobile} 
                                        onChange={handleChange} 
                                    />
                                </div>
                                <div className="col-md-12 mb-3">
                                    <label className="form-label fw-bold">Email</label>
                                    <input 
                                        type="email"
                                        name="email"
                                        className="form-control"
                                        value={form.email} 
                                        onChange={handleChange} 
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="col-md-4 text-center border-start">
                            <label className="form-label fw-bold">Supplier Photo</label>
                            <div className="mb-2">
                                <img 
                                    src={preview || 'https://placehold.co/150x150?text=No+Image'} 
                                    className="img-thumbnail rounded" 
                                    style={{ width: '150px', height: '150px', objectFit: 'cover' }} 
                                    alt="Profile"
                                    onError={(e) => e.target.src = 'https://placehold.co/150x150?text=Error'}
                                />
                            </div>
                            <input 
                                type="file" 
                                className="form-control form-control-sm" 
                                onChange={handleFileChange} 
                                accept="image/*"
                            />
                            <small className="text-muted">Leave blank to keep existing photo</small>
                        </div>
                    </div>

                    <div className="mb-3">
                        <label className="form-label fw-bold">Address</label>
                        <textarea 
                            name="address"
                            className="form-control"
                            rows="3"
                            value={form.address} 
                            onChange={handleChange} 
                        />
                    </div>

                    <hr />

                    <div className="d-flex justify-content-end gap-2 mt-3">
                        <button 
                            type="button" 
                            className="btn btn-light" 
                            onClick={() => navigate('/supplier/manage')}
                        >
                            Cancel
                        </button>
                        <button 
                            type="submit" 
                            className="btn btn-primary px-5"
                            disabled={loading}
                        >
                            {loading ? "Updating..." : "Update Supplier"}
                        </button>
                    </div>
                </form>
            </Card>
        </>
    );
}

export default EditSupplier;