import React, { useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import Card from "../../components/Card";
import Input from "../../components/Input";
import Select from "../../components/Select";
import TextArea from "../../components/TextArea";
import Button from "../../components/Button";
import AppConfig from "../../config/AppConfig";
import Cookie from "../../utils/cookie";

function EditCompany() {
    const location  = useLocation();
    const navigate  = useNavigate();
    const company   = location.state;

    const getToken = () => localStorage.getItem("token") || Cookie.get("token");

    const [form, setForm] = useState({
        name:           company?.name           || "",
        mobile:         company?.mobile         || "",
        bin:            company?.bin            || "",
        email:          company?.email          || "",
        website:        company?.website        || "",
        city:           company?.city           || "",
        area:           company?.area           || "",
        street_address: company?.street_address || "",
        post_code:      company?.post_code      || "",
        inactive:       company?.inactive ? "1" : "0",
        logo:           null,
    });

    const [preview, setPreview] = useState(
        company?.logo ? `${AppConfig.baseUrl}/img/companies/${company.logo}` : null
    );

    const [errors, setErrors]   = useState({});
    const [loading, setLoading] = useState(false);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setForm({ ...form, logo: file });
            setPreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrors({});
        setLoading(true);

        const formData = new FormData();
        Object.entries(form).forEach(([key, value]) => {
            if (value !== null) formData.append(key, value);
        });
        formData.append("_method", "PUT"); // Laravel PUT workaround for multipart

        try {
            const res = await fetch(`${AppConfig.apiUrl}/companies/${company.id}`, {
                method: "POST",
                headers: {
                    "Accept":        "application/json",
                    "Authorization": `Bearer ${getToken()}`
                },
                body: formData
            });

            const data = await res.json();

            if (res.ok) {
                alert("Company updated successfully!");
                navigate("/company/manage");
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

    if (!company) {
        return (
            <Card title="Edit Company">
                <p className="text-muted">No company data provided.</p>
                <NavLink className="btn btn-secondary" to="/company/manage">Back to List</NavLink>
            </Card>
        );
    }

    return (
        <>
            <div className="d-flex justify-content-between align-items-center mb-3">
                <NavLink className="btn btn-success" to="/company/manage">
                    <i className="fa fa-arrow-left"></i> Back to List
                </NavLink>
            </div>

            <Card title={`Edit Company: ${company.name}`}>
                <form onSubmit={handleSubmit}>
                    <div className="row">

                        {/* Left: Form Fields */}
                        <div className="col-md-8">
                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <Input
                                        label="Company Name"
                                        value={form.name}
                                        onChange={e => setForm({ ...form, name: e.target.value })}
                                        required
                                    />
                                    {errors.name && <div className="text-danger small mt-1">{errors.name[0]}</div>}
                                </div>
                                <div className="col-md-6 mb-3">
                                    <Input
                                        label="Mobile"
                                        value={form.mobile}
                                        onChange={e => setForm({ ...form, mobile: e.target.value })}
                                    />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <Input
                                        label="Email"
                                        type="email"
                                        value={form.email}
                                        onChange={e => setForm({ ...form, email: e.target.value })}
                                    />
                                    {errors.email && <div className="text-danger small mt-1">{errors.email[0]}</div>}
                                </div>
                                <div className="col-md-6 mb-3">
                                    <Input
                                        label="Website"
                                        value={form.website}
                                        onChange={e => setForm({ ...form, website: e.target.value })}
                                    />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <Input
                                        label="BIN"
                                        value={form.bin}
                                        onChange={e => setForm({ ...form, bin: e.target.value })}
                                    />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <Select
                                        label="Status"
                                        value={form.inactive}
                                        onChange={e => setForm({ ...form, inactive: e.target.value })}
                                    >
                                        <option value="0">Active</option>
                                        <option value="1">Inactive</option>
                                    </Select>
                                </div>
                                <div className="col-md-4 mb-3">
                                    <Input
                                        label="City"
                                        value={form.city}
                                        onChange={e => setForm({ ...form, city: e.target.value })}
                                    />
                                </div>
                                <div className="col-md-4 mb-3">
                                    <Input
                                        label="Area"
                                        value={form.area}
                                        onChange={e => setForm({ ...form, area: e.target.value })}
                                    />
                                </div>
                                <div className="col-md-4 mb-3">
                                    <Input
                                        label="Post Code"
                                        value={form.post_code}
                                        onChange={e => setForm({ ...form, post_code: e.target.value })}
                                    />
                                </div>
                                <div className="col-md-12 mb-3">
                                    <TextArea
                                        label="Street Address"
                                        rows="2"
                                        value={form.street_address}
                                        onChange={e => setForm({ ...form, street_address: e.target.value })}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Right: Logo Upload */}
                        <div className="col-md-4 text-center border-start">
                            <label className="form-label d-block">Company Logo</label>
                            <img
                                src={preview || "https://placehold.co/150x150?text=Logo"}
                                alt="Logo Preview"
                                className="img-thumbnail mb-2"
                                style={{ width: "150px", height: "150px", objectFit: "cover" }}
                                onError={e => e.target.src = "https://placehold.co/150x150?text=Logo"}
                            />
                            <Input type="file" accept="image/*" onChange={handleFileChange} />
                        </div>

                    </div>

                    <hr />

                    <div className="d-flex justify-content-end">
                        <Button
                            value={loading ? "Updating..." : "Update Company"}
                            type="submit"
                            className="btn-primary px-5"
                            disabled={loading}
                        />
                    </div>
                </form>
            </Card>
        </>
    );
}

export default EditCompany;
