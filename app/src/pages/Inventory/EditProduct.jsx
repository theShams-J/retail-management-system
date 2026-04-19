import React, { useState, useEffect } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import Card from "../../components/Card";
import Input from "../../components/Input";
import Select from "../../components/Select";
import Button from "../../components/Button";
import TextArea from "../../components/TextArea";
import AppConfig from "../../config/AppConfig";

function EditProduct() {
    const location = useLocation();
    const navigate = useNavigate();
    const product = location.state;

    // Dropdown states
    const [types, setTypes] = useState([]);
    const [uoms, setUoms] = useState([]);
    const [categories, setCategories] = useState([]);
    const [manufacturers, setManufacturer] = useState([]);

    // The state now includes ALL fields handled by your PHP ProductApi update method
    const [form, setForm] = useState({
        id: product?.id || '',
        name: product?.name || '',
        product_category_id: product?.product_category_id || '',
        product_type_id: product?.product_type_id || '',
        manufacturer_id: product?.manufacturer_id || '',
        uom_id: product?.uom_id || '',
        barcode: product?.barcode || '',
        offer_price: product?.offer_price || '',
        regular_price: product?.regular_price || '',
        description: product?.description || '',
        offer_discount: product?.offer_discount || '0',
        product_section_id: product?.product_section_id || '1',
        product_unit_id: product?.product_unit_id || '1',
        is_featured: product?.is_featured || '0',
        star: product?.star || '1',
        is_brand: product?.is_brand || '0',
        weight: product?.weight || '0',
        created_at: product?.created_at || '',
        updated_at: new Date().toISOString().slice(0, 19).replace('T', ' '), // Sets current time
        photo: null
    });

    useEffect(() => {
        fetchAllDropdowns();
    }, []);

    const fetchJSON = url => fetch(url).then(res => res.json());

    const fetchAllDropdowns = async () => {
        try {
            const [t, u, c, m] = await Promise.all([
                fetchJSON(`${AppConfig.apiUrl}/producttype`),
                fetchJSON(`${AppConfig.apiUrl}/uom`),
                fetchJSON(`${AppConfig.apiUrl}/productcategory`),
                fetchJSON(`${AppConfig.apiUrl}/manufacturer`),
            ]);
            setTypes(t.types || []);
            setUoms(u.uoms || []);
            setCategories(c.categories || []);
            setManufacturer(m.manufacturers || []);
        } catch (err) {
            console.error("Error loading dropdowns", err);
        }
    };

    const handleFileChange = (e) => {
        setForm({ ...form, photo: e.target.files[0] });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        let formData = new FormData();
        Object.entries(form).forEach(([key, value]) => {
            if (value !== null) formData.append(key, value);
        });

        try {
            const response = await fetch(`${AppConfig.apiUrl}/product/update`, {
                method: 'POST', // POST is required for FormData/Files in PHP
                body: formData
            });
            const data = await response.json();

            if (data.success === "yes") {
                alert("Product updated successfully!");
                navigate('/product');
            }
        } catch (error) {
            console.error("Update failed", error);
        }
    };

    return (
        <>
            <NavLink className="btn btn-success mb-2" to="/product">Back</NavLink>

            <Card title="Edit Product">
                <form onSubmit={handleSubmit}>


                    <Input label="Product Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />

                    <Select value={form.product_category_id} label="Category" onChange={e => setForm({ ...form, product_category_id: e.target.value })}>
                        {categories.map(cat => <option key={cat.id} value={cat.id}>{cat.name}</option>)}
                    </Select>

                    <Select value={form.product_type_id} label="Type" onChange={e => setForm({ ...form, product_type_id: e.target.value })}>
                        {types.map(type => <option key={type.id} value={type.id}>{type.name}</option>)}
                    </Select>

                    <Input label="Barcode" value={form.barcode} onChange={e => setForm({ ...form, barcode: e.target.value })} />



                    <Select value={form.manufacturer_id} label="Manufacturer" onChange={e => setForm({ ...form, manufacturer_id: e.target.value })}>
                        {manufacturers.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
                    </Select>

                    <Input label="Offer Price" value={form.offer_price} onChange={e => setForm({ ...form, offer_price: e.target.value })} />

                    <Select value={form.uom_id} label="UoM" onChange={e => setForm({ ...form, uom_id: e.target.value })}>
                        {uoms.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
                    </Select>

                    <Input type="file" label="Change Photo (Optional)" onChange={handleFileChange} />


                    <TextArea label="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />

                    <Button value="Update Product" type="submit" />
                </form>
            </Card>
        </>
    );
}

export default EditProduct;