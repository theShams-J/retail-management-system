import React, { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import AppConfig from "../../config/AppConfig";
import Cookie from "../../utils/cookie";

function CreateMR() {
    const navigate    = useNavigate();
    const getToken    = () => localStorage.getItem("token") || Cookie.get("token");
    const getUser     = () => { try { return JSON.parse(localStorage.getItem("user")) || {}; } catch { return {}; } };
    const currentUser = getUser();

    const [customers, setCustomers] = useState([]);
    const [products, setProducts]   = useState([]);
    const [loading, setLoading]     = useState(false);
    const [errors, setErrors]       = useState({});

    const [form, setForm] = useState({
        customer_id: "",
        remark:      "",
        discount:    "0",
        vat:         "0",
    });

    const [lines, setLines] = useState([{ product_id: "", price: "", qty: "" }]);

    useEffect(() => { fetchCustomers(); fetchProducts(); }, []);

    // Computed totals
    const subtotalAll = lines.reduce((sum, l) => sum + (parseFloat(l.price) || 0) * (parseFloat(l.qty) || 0), 0);
    const discountAmt = parseFloat(form.discount) || 0;
    const vatAmt      = parseFloat(form.vat)      || 0;
    const grandTotal  = subtotalAll - discountAmt + vatAmt;

    const fetchCustomers = async () => {
        try {
            const res  = await fetch(`${AppConfig.apiUrl}/customers`, { headers: { "Accept": "application/json", "Authorization": `Bearer ${getToken()}` } });
            const data = await res.json();
            setCustomers(data.customers || []);
        } catch (err) { console.error(err); }
    };

    const fetchProducts = async () => {
        try {
            const res  = await fetch(`${AppConfig.apiUrl}/products`, { headers: { "Accept": "application/json", "Authorization": `Bearer ${getToken()}` } });
            const data = await res.json();
            setProducts(data.products || []);
        } catch (err) { console.error(err); }
    };

    const handleLineChange = (index, field, value) => {
        const updated = [...lines];
        updated[index][field] = value;
        if (field === "product_id") {
            const p = products.find(p => p.id === parseInt(value));
            if (p) updated[index].price = p.offer_price || p.price || p.sale_price || "";
        }
        setLines(updated);
    };

    const addLine    = () => setLines([...lines, { product_id: "", price: "", qty: "" }]);
    const removeLine = (i) => { if (lines.length > 1) setLines(lines.filter((_, idx) => idx !== i)); };

    const selectedCustomer = customers.find(c => c.id === parseInt(form.customer_id));

    const doSave = async () => {
        setErrors({});
        setLoading(true);
        const payload = {
            customer_id:   parseInt(form.customer_id),
            remark:        form.remark || "NA",
            discount:      discountAmt,
            vat:           vatAmt,
            receipt_total: grandTotal,
            products:      lines.map(l => ({
                product_id: parseInt(l.product_id),
                price:      parseFloat(l.price),
                qty:        parseFloat(l.qty),
                vat:        0,
            }))
        };
        try {
            const res  = await fetch(`${AppConfig.apiUrl}/money-receipts`, {
                method: "POST",
                headers: { "Accept": "application/json", "Content-Type": "application/json", "Authorization": `Bearer ${getToken()}` },
                body: JSON.stringify(payload)
            });
            const data = await res.json();
            if (res.ok) return {
                id:       data.id,
                customer: selectedCustomer,
                lines,
                total:    grandTotal.toFixed(2),
                discount: discountAmt,
                vat:      vatAmt,
                remark:   form.remark,
            };
            if (res.status === 422) setErrors(data.errors || {});
            else alert(data.message || "Something went wrong.");
        } catch (err) { console.error(err); }
        finally { setLoading(false); }
        return null;
    };

    const handleSave = async (e) => {
        e.preventDefault();
        const result = await doSave();
        if (result) navigate("/accounts/manage-mr");
    };

    const handleSavePrint = async (e) => {
        e.preventDefault();
        const result = await doSave();
        if (result) navigate("/accounts/detail-mr", { state: { ...result, print: true } });
    };

    const fmt   = (n) => parseFloat(n || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const today = new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "long", year: "numeric" });

    return (
        <>
            <style>{`
                @media print {
                    body * { visibility: hidden; }
                    .receipt-area, .receipt-area * { visibility: visible; }
                    .receipt-area { position: absolute; top: 0; left: 0; width: 100%; }
                    .no-print { display: none !important; }
                }
            `}</style>

            <div className="no-print d-flex justify-content-between align-items-center mb-3">
                <NavLink className="btn btn-success" to="/accounts/manage-mr">
                    <i className="fa fa-arrow-left"></i> Back
                </NavLink>
            </div>

            <form onSubmit={handleSave}>
                <div className="card shadow receipt-area" style={{ maxWidth: "100%", margin: "0 auto" }}>
                    <div className="card-body px-4 pt-4 pb-0">

                        {/* Letterhead */}
                        <div className="row align-items-start mb-2">
                            <div className="col-7">
                                <img className="me-2" src={`${AppConfig.fileUrl}/img/${AppConfig.logo}`} width={120} />
                                <h4 className="fw-bold text-success mb-0">{AppConfig.appName}</h4>
                                <p className="text-muted small mb-0">Official Money Receipt</p>
                            </div>
                            <div className="col-5 text-end">
                                <h5 className="fw-bold text-uppercase mb-0">Money Receipt</h5>
                                <p className="text-muted small mb-0">Date: {today}</p>
                            </div>
                        </div>
                        <hr className="my-2" />

                        {/* Customer + Remark */}
                        <div className="row mb-3">
                            <div className="col-md-7">
                                <p className="text-muted small fw-bold mb-1">RECEIVED FROM</p>
                                <select
                                    className="form-select no-print"
                                    value={form.customer_id}
                                    onChange={e => setForm({ ...form, customer_id: e.target.value })}
                                    required
                                >
                                    <option value="">-- Select Customer --</option>
                                    {customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                                </select>
                                {errors.customer_id && <div className="text-danger small mt-1">{errors.customer_id[0]}</div>}
                                {selectedCustomer && (
                                    <div className="mt-1">
                                        <span className="fw-bold">{selectedCustomer.name}</span>
                                        {selectedCustomer.mobile && <span className="text-muted small ms-2">{selectedCustomer.mobile}</span>}
                                    </div>
                                )}
                            </div>
                            <div className="col-md-5">
                                <p className="text-muted small fw-bold mb-1">REMARK</p>
                                <input
                                    className="form-control"
                                    placeholder="Optional note..."
                                    value={form.remark}
                                    onChange={e => setForm({ ...form, remark: e.target.value })}
                                />
                            </div>
                        </div>

                        {/* Product Lines */}
                        <table className="table table-bordered table-sm align-middle mb-2">
                            <thead style={{ backgroundColor: "#f0faf0" }}>
                                <tr>
                                    <th style={{ width: "36px" }} className="text-center">#</th>
                                    <th>Product / Description</th>
                                    <th style={{ width: "130px" }}>Unit Price (৳)</th>
                                    <th style={{ width: "90px" }}>Qty</th>
                                    <th style={{ width: "120px" }} className="text-end">Amount (৳)</th>
                                    <th style={{ width: "44px" }} className="no-print"></th>
                                </tr>
                            </thead>
                            <tbody>
                                {lines.map((line, index) => {
                                    const subtotal    = (parseFloat(line.price) || 0) * (parseFloat(line.qty) || 0);
                                    const productName = products.find(p => p.id === parseInt(line.product_id))?.name || "";
                                    return (
                                        <tr key={index}>
                                            <td className="text-center text-muted">{index + 1}</td>
                                            <td>
                                                <select
                                                    className="form-select form-select-sm no-print"
                                                    value={line.product_id}
                                                    onChange={e => handleLineChange(index, "product_id", e.target.value)}
                                                    required
                                                >
                                                    <option value="">-- Select --</option>
                                                    {products.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                                                </select>
                                                {productName && <span className="small fw-bold d-block mt-1">{productName}</span>}
                                            </td>
                                            <td>
                                                <input type="number" min="0" step="0.01"
                                                    className="form-control form-control-sm"
                                                    value={line.price}
                                                    onChange={e => handleLineChange(index, "price", e.target.value)}
                                                    required />
                                            </td>
                                            <td>
                                                <input type="number" min="0.01" step="0.01"
                                                    className="form-control form-control-sm"
                                                    value={line.qty}
                                                    onChange={e => handleLineChange(index, "qty", e.target.value)}
                                                    required />
                                            </td>
                                            <td className="text-end fw-bold">{subtotal.toFixed(2)}</td>
                                            <td className="text-center no-print">
                                                <button type="button" className="btn btn-sm btn-outline-danger"
                                                    onClick={() => removeLine(index)} disabled={lines.length === 1}>
                                                    <i className="fa fa-times"></i>
                                                </button>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                            <tfoot>
                                {/* Subtotal */}
                                <tr>
                                    <td colSpan="4" className="text-end text-muted small">Subtotal</td>
                                    <td className="text-end">৳ {fmt(subtotalAll)}</td>
                                    <td className="no-print"></td>
                                </tr>
                                {/* Discount */}
                                <tr>
                                    <td colSpan="3" className="text-end text-muted small">Discount (৳)</td>
                                    <td colSpan="1">
                                        <input
                                            type="number" min="0" step="0.01"
                                            className="form-control form-control-sm text-end no-print"
                                            value={form.discount}
                                            onChange={e => setForm({ ...form, discount: e.target.value })}
                                        />
                                    </td>
                                    <td className="text-end text-danger">
                                        {discountAmt > 0 ? `- ৳ ${fmt(discountAmt)}` : "—"}
                                    </td>
                                    <td className="no-print"></td>
                                </tr>
                                {/* VAT */}
                                <tr>
                                    <td colSpan="3" className="text-end text-muted small">VAT (৳)</td>
                                    <td colSpan="1">
                                        <input
                                            type="number" min="0" step="0.01"
                                            className="form-control form-control-sm text-end no-print"
                                            value={form.vat}
                                            onChange={e => setForm({ ...form, vat: e.target.value })}
                                        />
                                    </td>
                                    <td className="text-end text-warning">
                                        {vatAmt > 0 ? `+ ৳ ${fmt(vatAmt)}` : "—"}
                                    </td>
                                    <td className="no-print"></td>
                                </tr>
                                {/* Grand Total */}
                                <tr style={{ backgroundColor: "#f0faf0" }}>
                                    <td colSpan="4" className="text-end fw-bold">GRAND TOTAL</td>
                                    <td className="text-end fw-bold text-success fs-5">
                                        ৳ {fmt(grandTotal)}
                                    </td>
                                    <td className="no-print"></td>
                                </tr>
                            </tfoot>
                        </table>

                        <div className="no-print mb-3">
                            <button type="button" className="btn btn-outline-secondary btn-sm" onClick={addLine}>
                                <i className="fa fa-plus me-1"></i> Add Row
                            </button>
                        </div>

                        {/* Signatures */}
                        <div className="row mt-5 mb-4">
                            <div className="col-5 text-center">
                                <div style={{ borderTop: "1px solid #aaa", paddingTop: "6px" }}>
                                    <div className="fw-bold small">{currentUser?.full_name || currentUser?.name}</div>
                                    <small className="text-muted">Authorized Signature</small>
                                </div>
                            </div>
                            <div className="col-5 offset-2 text-center">
                                <div style={{ borderTop: "1px solid #aaa", paddingTop: "6px" }}>
                                    <small className="text-muted">Customer Signature</small>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Footer Buttons */}
                    <div className="card-footer bg-white no-print d-flex justify-content-end gap-2 py-3">
                        <button type="submit" className="btn btn-primary px-4" disabled={loading}>
                            <i className="fa fa-save me-1"></i>{loading ? "Saving..." : "Save"}
                        </button>
                        <button type="button" className="btn btn-success px-4" disabled={loading} onClick={handleSavePrint}>
                            <i className="fa fa-print me-1"></i>{loading ? "Saving..." : "Save & Print"}
                        </button>
                    </div>
                </div>
            </form>
        </>
    );
}

export default CreateMR;