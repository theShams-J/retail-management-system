import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import Card from "../../components/Card";
import Input from "../../components/Input";
import Button from "../../components/Button";
import TextArea from "../../components/TextArea";
import AppConfig from "../../config/AppConfig";
import Cookie from "../../utils/cookie";

function CreateCustomer() {
    const navigate = useNavigate();
    
    // State for form fields
    const [form, setForm] = useState({
        name: '',
        mobile: '',
        email: '',
        address: '',
        photo: null
    });

    // Local state for image preview
    const [preview, setPreview] = useState(null);

    const getToken = () => localStorage.getItem('token') || Cookie.get("token");

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setForm({ ...form, photo: file });
            setPreview(URL.createObjectURL(file)); // Create a temporary URL for preview
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Use FormData exactly like the Product Manage/Create logic
        let formData = new FormData();
        formData.append('name', form.name);
        formData.append('mobile', form.mobile);
        formData.append('email', form.email);
        formData.append('address', form.address);
        
        if (form.photo) {
            formData.append('photo', form.photo);
        }

        try {
            const response = await fetch(`${AppConfig.apiUrl}/customers`, {
                method: 'POST',
                headers: {
                    "Accept": "application/json",
                    "Authorization": `Bearer ${getToken()}`
                    // Reminder: Browser sets multipart/form-data automatically
                },
                body: formData
            });

            const data = await response.json();

            if (response.ok) {
                alert("Customer created successfully!");
                navigate('/customer/manage');
            } else {
                console.error("Errors:", data.errors);
                alert(data.message || "Check console for validation errors.");
            }
        } catch (error) {
            console.error("Submission error:", error);
        }
    };

    return (
        <>
            <div className="d-flex justify-content-between align-items-center mb-3">
                <NavLink className="btn btn-success" to="/customer/manage">Back to List</NavLink>
            </div>

            <Card title="Register New Customer">
                <form onSubmit={handleSubmit}>
                   
                                    <Input 
                                        label="Full Name" 
                                        placeholder="Enter customer name"
                                        value={form.name} 
                                        onChange={e => setForm({ ...form, name: e.target.value })} 
                                        required
                                    />
                               
                                
                                    <Input 
                                        label="Mobile Number" 
                                        placeholder="01XXXXXXXXX"
                                        value={form.mobile} 
                                        onChange={e => setForm({ ...form, mobile: e.target.value })} 
                                    />
                               
                                
                                    <Input 
                                        label="Email Address" 
                                        type="email"
                                        placeholder="customer@example.com"
                                        value={form.email} 
                                        onChange={e => setForm({ ...form, email: e.target.value })} 
                                    />
                             
                            
                        

                        {/* Photo Upload & Preview Section */}
                       
                            <label className="form-label d-block">Customer Photo</label>
                            {preview ? (
                                <img 
                                    src={preview} 
                                    alt="Preview" 
                                    className="img-thumbnail mb-2" 
                                    style={{ width: '150px', height: '150px', objectFit: 'cover' }} 
                                />
                            ) : (
                                <div 
                                    className="bg-light d-flex align-items-center justify-content-center mx-auto mb-2 border" 
                                    style={{ width: '150px', height: '150px', borderRadius: '4px' }}
                                >
                                    <span className="text-muted">No Image</span>
                                </div>
                            )}
                            <Input 
                                type="file" 
                                onChange={handleFileChange} 
                            />
                       
                    
                            <TextArea 
                                label="Full Address" 
                                rows="3"
                                placeholder="Enter residential address..."
                                value={form.address} 
                                onChange={e => setForm({ ...form, address: e.target.value })} 
                            />
                      

                    <hr />
                    
                    <div className="d-flex justify-content-end">
                        <Button value="Save Customer Profile" type="submit" className="btn-primary px-5" />
                    </div>
                </form>
            </Card>
        </>
    );
}

export default CreateCustomer;