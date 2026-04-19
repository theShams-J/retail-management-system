import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, NavLink } from 'react-router-dom';
import Card from "../../components/Card";
import Input from "../../components/Input";
import Button from "../../components/Button";
import TextArea from "../../components/TextArea";
import AppConfig from "../../config/AppConfig";
import Cookie from "../../utils/cookie";

function EditCustomer() {
    const location = useLocation();
    const navigate = useNavigate();
    const customerData = location.state; // Get data passed from Manage page

    const [form, setForm] = useState({
        name: customerData?.name || '',
        mobile: customerData?.mobile || '',
        email: customerData?.email || '',
        address: customerData?.address || '',
        photo: null
    });

    const [preview, setPreview] = useState(
        customerData?.photo ? `${AppConfig.baseUrl}/img/customers/${customerData.photo}` : null
    );

    const getToken = () => localStorage.getItem('token') || Cookie.get("token");

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setForm({ ...form, photo: file });
            setPreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        let formData = new FormData();
        formData.append('name', form.name);
        formData.append('mobile', form.mobile);
        formData.append('email', form.email);
        formData.append('address', form.address);
        
        // IMPORTANT: Laravel workaround for PUT requests with files
        formData.append('_method', 'PUT'); 

        if (form.photo) {
            formData.append('photo', form.photo);
        }

        try {
            // We use POST here, but Laravel treats it as PUT because of _method
            const response = await fetch(`${AppConfig.apiUrl}/customers/${customerData.id}`, {
                method: 'POST', 
                headers: {
                    "Accept": "application/json",
                    "Authorization": `Bearer ${getToken()}`
                },
                body: formData
            });

            const data = await response.json();

            if (response.ok) {
                alert("Customer updated successfully!");
                navigate('/customer/manage');
            } else {
                alert(data.message || "Update failed.");
            }
        } catch (error) {
            console.error("Update error:", error);
        }
    };

    return (
        <>
            <div className="mb-3">
                <NavLink className="btn btn-success" to="/customer/manage">Back</NavLink>
            </div>

            <Card title={`Edit Customer: ${customerData?.name}`}>
                <form onSubmit={handleSubmit}>
                    <div className="row">
                        <div className="col-md-8">
                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <Input 
                                        label="Name" 
                                        value={form.name} 
                                        onChange={e => setForm({ ...form, name: e.target.value })} 
                                        required
                                    />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <Input 
                                        label="Mobile" 
                                        value={form.mobile} 
                                        onChange={e => setForm({ ...form, mobile: e.target.value })} 
                                    />
                                </div>
                                <div className="col-md-12 mb-3">
                                    <Input 
                                        label="Email" 
                                        type="email"
                                        value={form.email} 
                                        onChange={e => setForm({ ...form, email: e.target.value })} 
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="col-md-4 text-center border-start">
                            <label className="form-label">Current/New Photo</label>
                            <div className="mb-2">
                                <img 
                                    src={preview || 'https://placehold.co/150x150?text=No+Image'} 
                                    className="img-thumbnail" 
                                    style={{ width: '150px', height: '150px', objectFit: 'cover' }} 
                                    alt="Profile"
                                />
                            </div>
                            <Input type="file" onChange={handleFileChange} />
                        </div>
                    </div>

                    <div className="mb-3">
                        <TextArea 
                            label="Address" 
                            value={form.address} 
                            onChange={e => setForm({ ...form, address: e.target.value })} 
                        />
                    </div>

                    <div className="d-flex justify-content-end mt-3">
                        <Button value="Update Customer" type="submit" className="btn-primary px-5" />
                    </div>
                </form>
            </Card>
        </>
    );
}

export default EditCustomer;