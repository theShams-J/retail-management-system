import { NavLink, useNavigate } from "react-router-dom";
import Card from "../../components/Card";
import Input from "../../components/Input";
import Select from "../../components/Select";
import { useState, useEffect } from "react";
import AppConfig from "../../config/AppConfig";
import TextArea from "../../components/TextArea";
import Button from "../../components/Button";

function CreateProduct() {
  const navigate = useNavigate();
  const [types, setTypes] = useState([]);
  const [uoms, setUoms] = useState([]);
  const [categories, setCategories] = useState([]);
  const [manufacturers, setManufacturer] = useState([]);

  const initialFormState = {
    product_category_id: "",
    product_type_id: "",
    manufacturer_id: "",
    uom_id: "",
    barcode: "",
    name: "",
    offer_price: "",
    regular_price: "", // Added to match SQL
    weight: "",        // Added to match SQL
    description: "",
    photo: null,
    // Default hidden/extra values
    product_section_id: 1,
    product_unit_id: 1,
    is_featured: 0,
    is_brand: 0,
    offer_discount: 0,
    star: 5
  };

  const [form, setForm] = useState(initialFormState);

  const getToken = () => localStorage.getItem('token');

  useEffect(() => {
    fetchAllDropdowns();
  }, []);

  // Update default selections when data loads
  useEffect(() => {
    if (categories.length || types.length || uoms.length || manufacturers.length) {
      setForm(prev => ({
        ...prev,
        product_category_id: prev.product_category_id || categories[0]?.id || "",
        product_type_id: prev.product_type_id || types[0]?.id || "",
        uom_id: prev.uom_id || uoms[0]?.id || "",
        manufacturer_id: prev.manufacturer_id || manufacturers[0]?.id || "",
      }));
    }
  }, [categories, types, uoms, manufacturers]);

  const fetchJSON = (url) =>
    fetch(url, {
      headers: {
        "Accept": "application/json",
        "Authorization": `Bearer ${getToken()}`
      }
    }).then(res => {
      if (!res.ok) throw new Error(`Fetch failed for ${url}`);
      return res.json();
    });

  const fetchAllDropdowns = async () => {
    try {
      // Use individual awaits for a moment to pinpoint the exact 404
      const typeRes = await fetchJSON(`${AppConfig.apiUrl}/product-types`);
      setTypes(typeRes.types || []);

      const catRes = await fetchJSON(`${AppConfig.apiUrl}/categories`);
      setCategories(catRes.categories || []);

      const uomRes = await fetchJSON(`${AppConfig.apiUrl}/uoms`);
      setUoms(uomRes.uoms || []);

      const mfgRes = await fetchJSON(`${AppConfig.apiUrl}/manufacturers`);
      setManufacturer(mfgRes.manufacturers || []);

    } catch (err) {
      console.error("Dropdown load error:", err.message);
    }
  };

  const handleFileChange = (e) => {
    setForm({ ...form, photo: e.target.files[0] });
  };

  const handleSave = async (e) => {
    e.preventDefault();

    if (!form.photo) {
      alert("Select a file first!");
      return;
    }

    let formData = new FormData();

    // Append all form fields
    Object.entries(form).forEach(([key, value]) => {
      if (value !== null && value !== undefined) {
        formData.append(key, value);
      }
    });

    // Final check for the NOT NULL regular_price if user left it empty
    if (!form.regular_price) {
      formData.set("regular_price", form.offer_price || 0);
    }

    try {
      const response = await fetch(`${AppConfig.apiUrl}/product/save`, {
        method: "POST",
        headers: {
          "Accept": "application/json",
          "Authorization": `Bearer ${getToken()}`
        },
        body: formData,
      });

      const data = await response.json();

      if (response.ok) {
        alert("Product Created Successfully!");
        setForm(initialFormState);
        navigate("/product");
      } else {
        alert("Error: " + (data.message || "Failed to save product"));
      }
    } catch (err) {
      console.error("Save error:", err);
      alert("System error. Check console.");
    }
  };

  return (
    <>
      <NavLink className="btn btn-success mb-2" to="/product">Back</NavLink>

      <Card title="Create Product">
        <form onSubmit={handleSave}>


          <Select value={form.product_category_id} label="Category" onChange={e => setForm({ ...form, product_category_id: e.target.value })}>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>{category.name}</option>
            ))}
          </Select>

          <Select value={form.product_type_id} label="Type" onChange={e => setForm({ ...form, product_type_id: e.target.value })}>
            {types.map((type) => (
              <option key={type.id} value={type.id}>{type.name}</option>
            ))}
          </Select>





          <Select value={form.manufacturer_id} label="Manufacturer" onChange={e => setForm({ ...form, manufacturer_id: e.target.value })}>
            {manufacturers.map((m) => (
              <option key={m.id} value={m.id}>{m.name}</option>
            ))}
          </Select>


          <Select value={form.uom_id} label="UoM" onChange={e => setForm({ ...form, uom_id: e.target.value })}>
            {uoms.map((uom) => (
              <option key={uom.id} value={uom.id}>{uom.name}</option>
            ))}
          </Select>


          <Input label="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} type="text" />
          <Input label="Barcode" value={form.barcode} onChange={e => setForm({ ...form, barcode: e.target.value })} type="text" />



          <Input label="Regular Price" value={form.regular_price} onChange={e => setForm({ ...form, regular_price: e.target.value })} type="number" />

          <Input label="Offer Price" value={form.offer_price} onChange={e => setForm({ ...form, offer_price: e.target.value })} type="number" />

          <Input label="Weight" value={form.weight} onChange={e => setForm({ ...form, weight: e.target.value })} type="text" />



          <Input accept="image/*" type="file" label="Product Photo" onChange={handleFileChange} />
          <TextArea label="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />

          <Button value="Save Product" type="submit" />
        </form>
      </Card>
    </>
  );
}

export default CreateProduct;