import React, { useState } from 'react';
import { useLocation, useNavigate, NavLink } from 'react-router-dom';
import Card from "../../components/Card";
import Input from "../../components/Input";
import Button from "../../components/Button";
import AppConfig from "../../config/AppConfig";
import Cookie from "../../utils/cookie";

function EditUser() {
    const location = useLocation();
    const navigate = useNavigate();
    const userData = location.state;

    const [form, setForm] = useState({
        name: userData?.name || '',
        full_name: userData?.full_name || '',
        email: userData?.email || '',
        mobile: userData?.mobile || '',
        password: '',
        photo: null,
    });

    const [preview, setPreview] = useState(
        userData?.photo
            ? `${AppConfig.baseUrl}/img/users/${userData.photo}`
            : null
    );

    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);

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
        setErrors({});
        setLoading(true);

        const formData = new FormData();
        formData.append('name', form.name);
        formData.append('full_name', form.full_name);
        formData.append('email', form.email);
        formData.append('mobile', form.mobile);
        formData.append('_method', 'PUT'); // Laravel PUT workaround for multipart
        if (form.password) formData.append('password', form.password);
        if (form.photo) formData.append('photo', form.photo);

        try {
            const res = await fetch(`${AppConfig.apiUrl}/users/${userData.id}`, {
                method: 'POST',
                headers: {
                    "Accept": "application/json",
                    "Authorization": `Bearer ${getToken()}`
                },
                body: formData
            });

            const data = await res.json();

            if (res.ok) {
                alert("User updated successfully!");
                navigate('/user/manage');
            } else if (res.status === 422) {
                setErrors(data.errors || {});
            } else {
                alert(data.message || "Update failed.");
            }
        } catch (err) {
            console.error("Update error:", err);
        } finally {
            setLoading(false);
        }
    };

    const field = (key) => ({
        value: form[key],
        onChange: (e) => setForm({ ...form, [key]: e.target.value })
    });

    if (!userData) {
        return (
            <Card title="Edit User">
                <p className="text-muted">No user data provided.</p>
                <NavLink className="btn btn-secondary" to="/user/manage">Back to List</NavLink>
            </Card>
        );
    }

    return (
        <>
            <div className="d-flex justify-content-between align-items-center mb-3">
                <NavLink className="btn btn-success" to="/user/manage">
                    <i className="fa fa-arrow-left"></i> Back to List
                </NavLink>
            </div>

            <Card title={`Edit User: ${userData.name}`}>
                <form onSubmit={handleSubmit}>


                    <Input
                        label="Username"
                        {...field('name')}
                        required
                    />
                    {errors.name && <div className="text-danger small mt-1">{errors.name[0]}</div>}


                    <Input
                        label="Full Name"
                        {...field('full_name')}
                    />


                    <Input
                        label="Email Address"
                        type="email"
                        {...field('email')}
                        required
                    />
                    {errors.email && <div className="text-danger small mt-1">{errors.email[0]}</div>}


                    <Input
                        label="Mobile"
                        {...field('mobile')}
                    />


                    <Input
                        label="New Password"
                        type="password"
                        placeholder="Leave blank to keep current password"
                        {...field('password')}
                    />
                    {errors.password && <div className="text-danger small mt-1">{errors.password[0]}</div>}




                    <label className="form-label d-block">Profile Photo</label>
                    <img
                        src={preview || "https://placehold.co/150x150?text=No+Image"}
                        alt="Preview"
                        className="img-thumbnail rounded-circle mb-2"
                        style={{ width: '150px', height: '150px', objectFit: 'cover' }}
                        onError={(e) => e.target.src = "https://placehold.co/150x150?text=U"}
                    />
                    <Input type="file" onChange={handleFileChange} />



                    <hr />


                    <Button
                        value={loading ? "Updating..." : "Update User"}
                        type="submit"
                        className="btn-primary px-5"
                        disabled={loading}
                    />

                </form>
            </Card>
        </>
    );
}

export default EditUser;