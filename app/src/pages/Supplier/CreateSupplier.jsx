import { useState } from "react";
import { NavLink, useNavigate } from 'react-router-dom';
import AppConfig from '../../config/AppConfig';
import Cookie from '../../utils/cookie';
import Card from "../../components/Card";

function CreateSupplier() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    // Initial form state
    const [supplier, setSupplier] = useState({
        name: "",
        mobile: "",
        email: "",
        address: "",
        photo: null
    });

    // For local image preview
    const [preview, setPreview] = useState(null);

    // Helper to get auth token
    const getToken = () => localStorage.getItem('token') || Cookie.get("token");

    const handleChange = (e) => {
        const { name, value } = e.target;
        setSupplier(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setSupplier(prev => ({ ...prev, photo: file }));
            setPreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        const formData = new FormData();
        formData.append("name", supplier.name);
        formData.append("mobile", supplier.mobile);
        formData.append("email", supplier.email);
        formData.append("address", supplier.address);

        if (supplier.photo) {
            formData.append("photo", supplier.photo);
        }

        try {
            const res = await fetch(`${AppConfig.apiUrl}/suppliers`, {
                method: "POST",
                headers: {
                    "Accept": "application/json",
                    "Authorization": `Bearer ${getToken()}`
                    // Note: Do NOT set Content-Type header when sending FormData
                },
                body: formData,
            });

            const result = await res.json();

            if (res.ok) {
                alert("Supplier created successfully!");
                navigate("/supplier/manage"); 
            } else {
                // Handle Laravel validation errors (e.g. email already exists)
                const errorMsg = result.errors ? Object.values(result.errors).flat().join(", ") : result.message;
                alert("Validation Error: " + errorMsg);
            }
        } catch (err) {
            console.error("Create Error:", err.message);
            alert("Connection Error: " + err.message);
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
            
            <Card title="Register New Supplier">
                <form onSubmit={handleSubmit}>
                    <div className="row">
                        <div className="col-md-6 mb-3">
                            <label className="form-label fw-bold">Supplier Name</label>
                            <input
                                type="text"
                                name="name"
                                className="form-control"
                                placeholder="Enter full name or company name"
                                value={supplier.name}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="col-md-6 mb-3">
                            <label className="form-label fw-bold">Mobile Number</label>
                            <input
                                type="text"
                                name="mobile"
                                className="form-control"
                                placeholder="e.g. 01700000000"
                                value={supplier.mobile}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div className="mb-3">
                        <label className="form-label fw-bold">Email Address</label>
                        <input
                            type="email"
                            name="email"
                            className="form-control"
                            placeholder="supplier@company.com"
                            value={supplier.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label fw-bold">Office Address</label>
                        <textarea
                            name="address"
                            className="form-control"
                            rows="2"
                            placeholder="Street, City, Country"
                            value={supplier.address}
                            onChange={handleChange}
                            required
                        ></textarea>
                    </div>

                    <div className="mb-4">
                        <label className="form-label fw-bold">Upload Photo</label>
                        <input
                            type="file"
                            className="form-control"
                            onChange={handleFileChange}
                            accept="image/*"
                            required
                        />

                        {preview && (
                            <div className="mt-3">
                                <p className="small text-muted mb-1">Image Preview:</p>
                                <img
                                    src={preview}
                                    alt="Preview"
                                    className="img-thumbnail rounded"
                                    style={{ width: '120px', height: '120px', objectFit: 'cover' }}
                                />
                            </div>
                        )}
                    </div>

                    <hr />

                    <div className="d-flex justify-content-end gap-2">
                        <button 
                            type="button" 
                            className="btn btn-light px-4" 
                            onClick={() => navigate("/supplier/manage")}
                        >
                            Cancel
                        </button>
                        <button 
                            type="submit" 
                            className="btn btn-success px-5" 
                            disabled={loading}
                        >
                            {loading ? (
                                <span><i className="fa fa-spinner fa-spin me-2"></i> Registering...</span>
                            ) : (
                                "Register Supplier"
                            )}
                        </button>
                    </div>
                </form>
            </Card>
        </>
    );
}

export default CreateSupplier;