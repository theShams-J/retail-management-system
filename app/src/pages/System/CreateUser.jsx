import React, { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import Card from "../../components/Card";
import Input from "../../components/Input";
import Select from "../../components/Select";
import Button from "../../components/Button";
import AppConfig from "../../config/AppConfig";
import Cookie from "../../utils/cookie";

function CreateUser() {
    const navigate = useNavigate();

    const getToken = () => localStorage.getItem("token") || Cookie.get("token");

    const [roles, setRoles] = useState([]);
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [preview, setPreview] = useState(null);
    const [form, setForm] = useState({
        name: "",
        full_name: "",
        email: "",
        password: "",
        mobile: "",
        role_id: "",
        photo: null,
    });

    useEffect(() => {
        fetch(`${AppConfig.apiUrl}/users/roles`, {
            headers: {
                "Accept": "application/json",
                "Authorization": `Bearer ${getToken()}`
            }
        })
            .then(res => res.json())
            .then(data => {
                const list = data.roles || [];
                setRoles(list);
                if (list.length > 0) {
                    setForm(prev => ({ ...prev, role_id: list[0].id }));
                }
            })
            .catch(err => console.error("Roles fetch error:", err));
    }, []);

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
        formData.append("name", form.name);
        formData.append("full_name", form.full_name);
        formData.append("email", form.email);
        formData.append("password", form.password);
        formData.append("mobile", form.mobile);
        formData.append("role_id", form.role_id);
        if (form.photo) formData.append("photo", form.photo);

        try {
            const res = await fetch(`${AppConfig.apiUrl}/users`, {
                method: "POST",
                headers: {
                    "Accept": "application/json",
                    "Authorization": `Bearer ${getToken()}`
                },
                body: formData
            });

            const data = await res.json();

            if (res.ok) {
                alert("User created successfully!");
                navigate("/user/manage");
            } else if (res.status === 422) {
                setErrors(data.errors || {});
            } else {
                alert(data.message || "Something went wrong.");
            }
        } catch (err) {
            console.error("Submit error:", err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <div className="d-flex justify-content-between align-items-center mb-3">
                <NavLink className="btn btn-success" to="/user/manage">
                    <i className="fa fa-arrow-left"></i> Back to List
                </NavLink>
            </div>

            <Card title="Create New User">
                <form onSubmit={handleSubmit}>
                    <div className="row">

                        {/* Left: Form Fields */}


                        <Input
                            label="Username"
                            placeholder="e.g. john_doe"
                            value={form.name}
                            onChange={e => setForm({ ...form, name: e.target.value })}
                            required
                        />
                        {errors.name && <div className="text-danger small mt-1">{errors.name[0]}</div>}


                        <Input
                            label="Full Name"
                            placeholder="e.g. John Doe"
                            value={form.full_name}
                            onChange={e => setForm({ ...form, full_name: e.target.value })}
                        />


                        <Input
                            label="Email Address"
                            type="email"
                            placeholder="user@example.com"
                            value={form.email}
                            onChange={e => setForm({ ...form, email: e.target.value })}
                            required
                        />
                        {errors.email && <div className="text-danger small mt-1">{errors.email[0]}</div>}


                        <Input
                            label="Mobile"
                            placeholder="01XXXXXXXXX"
                            value={form.mobile}
                            onChange={e => setForm({ ...form, mobile: e.target.value })}
                        />


                        <Input
                            label="Password"
                            type="password"
                            placeholder="Min. 6 characters"
                            value={form.password}
                            onChange={e => setForm({ ...form, password: e.target.value })}
                            required
                        />
                        {errors.password && <div className="text-danger small mt-1">{errors.password[0]}</div>}

                        <Select
                            label="Role"
                            value={form.role_id}
                            onChange={e => setForm({ ...form, role_id: e.target.value })}
                        >
                            {roles.map(role => (
                                <option key={role.id} value={role.id}>{role.name}</option>
                            ))}
                        </Select>



                        {/* Right: Photo Upload */}

                        <label className="form-label d-block">Profile Photo</label>
                        <img
                            src={preview || "https://placehold.co/150x150?text=No+Image"}
                            alt="Preview"
                            className="img-thumbnail rounded-circle mb-2"
                            style={{ width: "150px", height: "150px", objectFit: "cover" }}
                        />
                        <Input type="file" accept="image/*" onChange={handleFileChange} />


                    </div>

                    <hr />


                    <Button
                        value={loading ? "Saving..." : "Save User"}
                        type="submit"
                        className="btn-primary px-5"
                        disabled={loading}
                    />

                </form>
            </Card>
        </>
    );
}

export default CreateUser;