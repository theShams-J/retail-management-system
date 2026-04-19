import React, { useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import Card from "../../components/Card";
import Input from "../../components/Input";
import Button from "../../components/Button";
import AppConfig from "../../config/AppConfig";

function EditCategory() {
    const location = useLocation();
    const navigate = useNavigate();
    const category = location.state; // Passed from ManageCategory

    const [form, setForm] = useState({
        id: category?.id || '',
        name: category?.name || '',
        section_id: category?.section_id || '',
    });

    const getToken = () => localStorage.getItem('token');

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            // Using PUT for updates. Note: If your PHP backend 
            // requires POST for updates, change method to 'POST'
            const response = await fetch(`${AppConfig.apiUrl}/categories/${form.id}`, {
                method: 'PUT', 
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json",
                    "Authorization": `Bearer ${getToken()}`
                },
                body: JSON.stringify(form)
            });
            const data = await response.json();

            if (response.ok) {
                alert("Category updated successfully!");
                navigate('/category/manage');
            } else {
                alert(data.message || "Update failed");
            }
        } catch (error) {
            console.error("Update failed", error);
        }
    };

    return (
        <>
            <NavLink className="btn btn-success mb-2" to="/category/manage">Back</NavLink>

            <Card title="Edit Category">
                <form onSubmit={handleSubmit}>
                    <Input 
                        label="Category Name" 
                        value={form.name} 
                        onChange={e => setForm({ ...form, name: e.target.value })} 
                        required
                    />

                    <Input 
                        label="Section ID" 
                        type="number"
                        value={form.section_id} 
                        onChange={e => setForm({ ...form, section_id: e.target.value })} 
                        required
                    />

                    <div className="mt-3">
                        <Button value="Update Category" type="submit" />
                    </div>
                </form>
            </Card>
        </>
    );
}

export default EditCategory;