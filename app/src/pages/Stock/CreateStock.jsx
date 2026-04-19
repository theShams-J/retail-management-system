import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import AppConfig from "../../config/AppConfig";
import Cookie from "../../utils/cookie";
import Card from "../../components/Card";

function CreateStock() {
    const navigate = useNavigate();
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const [formData, setFormData] = useState({
        product_id: "",
        qty: "", // Matches your PHP $validated['qty']
        transaction_type_id: "1", // 1 for Stock In, 2 for Stock Out (adjust based on your DB)
        remark: "",
    });

    const getToken = () => {
        const token = localStorage.getItem('token');
        console.log("DEBUG: Current Token is:", token); // Look at your browser console!
        return token;
    };

    useEffect(() => {
        fetchProductList();
    }, []);

    const fetchProductList = async () => {
        try {
            // Calling your specific endpoint: GET /api/stocks/products
            const res = await fetch(`${AppConfig.apiUrl}/stocks/products`, {
                headers: {
                    Accept: "application/json",
                    Authorization: `Bearer ${getToken()}`,
                },
            });

            if (!res.ok) throw new Error("Failed to load products");

            const data = await res.json();
            setProducts(data.products || []);
        } catch (err) {
            setError("Could not load product list. Check backend logs.");
            console.error(err);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const res = await fetch(`${AppConfig.apiUrl}/stocks`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                    Authorization: `Bearer ${getToken()}`,
                },
                body: JSON.stringify(formData),
            });

            const result = await res.json();

            if (res.status === 201) {
                alert(result.message || "Stock saved!");
                navigate("/stock/manage"); // Adjust to your balance route
            } else {
                // Handle Laravel validation errors
                setError(result.message || "Validation failed");
            }
        } catch (err) {
            setError("Network error. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mt-4">
            <Card title="New Stock Transaction">
                {error && <div className="alert alert-danger">{error}</div>}

                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label">Product</label>
                        <select
                            name="product_id"
                            className="form-select"
                            value={formData.product_id}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select a product...</option>
                            {products.map((p) => (
                                <option key={p.id} value={p.id}>
                                    {p.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Quantity</label>
                        <input
                            type="number"
                            name="qty"
                            className="form-control"
                            value={formData.qty}
                            onChange={handleChange}
                            placeholder="e.g., 10 or -10"
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Transaction Type</label>
                        <select
                            name="transaction_type_id"
                            className="form-select"
                            value={formData.transaction_type_id}
                            onChange={handleChange}
                        >
                            <option value="1">Stock In</option>
                            <option value="2">Stock Out</option>
                            <option value="3">Adjustment</option>
                        </select>
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Remark</label>
                        <textarea
                            name="remark"
                            className="form-control"
                            value={formData.remark}
                            onChange={handleChange}
                            rows="2"
                        />
                    </div>

                    <button type="submit" className="btn btn-primary" disabled={loading}>
                        {loading ? "Saving..." : "Save Record"}
                    </button>
                </form>
            </Card>
        </div>
    );
}

export default CreateStock;