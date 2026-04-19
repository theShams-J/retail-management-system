import React, { useState, useEffect, useRef } from "react";
import { useLocation, useNavigate, NavLink } from "react-router-dom";
import AppConfig from "../../config/AppConfig";
import Cookie from "../../utils/cookie";

function DetailMR() {
    const location = useLocation();
    const navigate = useNavigate();
    const state    = location.state;

    const getToken  = () => localStorage.getItem("token") || Cookie.get("token");
    const getUser   = () => { try { return JSON.parse(localStorage.getItem("user")) || {}; } catch { return {}; } };
    const currentUser = getUser();

    const [receipt, setReceipt]   = useState(null);
    const [customer, setCustomer] = useState(null);
    const [lines, setLines]       = useState([]);
    const [loading, setLoading]   = useState(true);

    useEffect(() => {
        if (state?.id) {
            fetchReceipt(state.id);
        }
    }, []);

    useEffect(() => {
        if (state?.print && receipt) {
            setTimeout(() => window.print(), 500);
        }
    }, [receipt]);

    const fetchReceipt = async (id) => {
        setLoading(true);
        try {
            const res  = await fetch(`${AppConfig.apiUrl}/money-receipts/${id}`, {
                headers: { "Accept": "application/json", "Authorization": `Bearer ${getToken()}` }
            });
            const data = await res.json();
            const mr   = data.moneyreceipt || data.money_receipt || data;
            setReceipt(mr);

            // Fetch customer name
            if (mr.customer_id) {
                const cRes  = await fetch(`${AppConfig.apiUrl}/customers/${mr.customer_id}`, {
                    headers: { "Accept": "application/json", "Authorization": `Bearer ${getToken()}` }
                });
                const cData = await cRes.json();
                setCustomer(cData.customer || null);
            }

            // If lines were passed via state (just created), use them
            if (state?.lines) setLines(state.lines);

        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        if (!window.confirm(`Delete MR #${receipt?.id}?`)) return;
        try {
            const res = await fetch(`${AppConfig.apiUrl}/money-receipts/${receipt.id}`, {
                method: "DELETE",
                headers: { "Accept": "application/json", "Authorization": `Bearer ${getToken()}` }
            });
            if (res.ok) { alert("Deleted."); navigate("/accounts/manage-mr"); }
            else alert("Delete failed.");
        } catch (err) { console.error(err); }
    };

    const formatDate = (d) => d ? new Date(d).toLocaleDateString("en-GB", { day: "2-digit", month: "long", year: "numeric" }) : "—";
    const formatAmt  = (a) => parseFloat(a || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

    // Use passed lines from state or receipt detail lines
    const displayLines = lines.length > 0
        ? lines
        : (receipt?.details || receipt?.money_receipt_details || []);

    if (loading) return <div className="text-center py-5"><div className="spinner-border text-success"></div></div>;
    if (!receipt) return <div className="alert alert-warning">Receipt not found. <NavLink to="/accounts/manage-mr">Go back</NavLink></div>;

    return (
        <>
            <style>{`
                @media print {
                    body * { visibility: hidden; }
                    .receipt-area, .receipt-area * { visibility: visible; }
                    .receipt-area { position: absolute; top: 0; left: 0; width: 100%; }
                    .no-print { display: none !important; }
                }
                @media screen {
                    .receipt-area { box-shadow: 0 2px 12px rgba(0,0,0,0.08); border-radius: 8px; background: #fff; }
                }
            `}</style>

            {/* Action Bar */}
            <div className="no-print d-flex justify-content-between align-items-center mb-3">
                <NavLink className="btn btn-success" to="/accounts/manage-mr">
                    <i className="fa fa-arrow-left"></i> Back
                </NavLink>
                <div className="btn-group">
                    <button className="btn btn-primary" onClick={() => window.print()}>
                        <i className="fa fa-print me-1"></i> Print
                    </button>
                    <button className="btn btn-danger" onClick={handleDelete}>
                        <i className="fa fa-trash me-1"></i> Delete
                    </button>
                </div>
            </div>

            {/* Receipt */}
            <div className="receipt-area p-4" style={{ maxWidth: "100%", margin: "0 auto" }}>

                {/* Letterhead */}
                <div className="row align-items-start mb-3">
                    <div className="col-7">
                        <img className="me-2" src={`${AppConfig.fileUrl}/img/${AppConfig.logo}`} width={120} />
                        <h3 className="fw-bold text-success mb-0">{AppConfig.appName}</h3>
                        <p className="text-muted small mb-0">Official Money Receipt</p>
                    </div>
                    <div className="col-5 text-end">
                        <h5 className="fw-bold text-uppercase mb-1">Money Receipt</h5>
                        <p className="small text-muted mb-0">Receipt No: <strong>#{receipt.id}</strong></p>
                        <p className="small text-muted mb-0">Date: <strong>{formatDate(receipt.created_at)}</strong></p>
                    </div>
                </div>

                <hr className="my-2" style={{ borderColor: "#28a745", borderWidth: "2px" }} />

                {/* Customer Info */}
                <div className="row mb-4">
                    <div className="col-7">
                        <p className="text-muted small fw-bold mb-1">RECEIVED FROM</p>
                        <p className="fw-bold mb-0 fs-5">{customer?.name || `Customer #${receipt.customer_id}`}</p>
                        {customer?.mobile && <p className="text-muted small mb-0">{customer.mobile}</p>}
                        {customer?.email  && <p className="text-muted small mb-0">{customer.email}</p>}
                        {customer?.address && <p className="text-muted small mb-0">{customer.address}</p>}
                    </div>
                    <div className="col-5 text-end">
                        {receipt.remark && receipt.remark !== "NA" && (
                            <>
                                <p className="text-muted small fw-bold mb-1">NOTE</p>
                                <p className="mb-0">{receipt.remark}</p>
                            </>
                        )}
                    </div>
                </div>

                {/* Items Table */}
                <table className="table table-bordered table-sm align-middle mb-2">
                    <thead style={{ backgroundColor: "#f0faf0" }}>
                        <tr>
                            <th style={{ width: "40px" }} className="text-center">#</th>
                            <th>Product / Description</th>
                            <th style={{ width: "130px" }} className="text-end">Unit Price (৳)</th>
                            <th style={{ width: "80px" }} className="text-center">Qty</th>
                            <th style={{ width: "130px" }} className="text-end">Amount (৳)</th>
                        </tr>
                    </thead>
                    <tbody>
                        {displayLines.length > 0 ? displayLines.map((line, index) => {
                            const price    = parseFloat(line.price) || 0;
                            const qty      = parseFloat(line.qty)   || 0;
                            const subtotal = price * qty;
                            const name     = line.name || line.product?.name || `Product #${line.product_id}`;
                            return (
                                <tr key={index}>
                                    <td className="text-center text-muted">{index + 1}</td>
                                    <td className="fw-bold">{name}</td>
                                    <td className="text-end">{price.toFixed(2)}</td>
                                    <td className="text-center">{qty}</td>
                                    <td className="text-end fw-bold">{subtotal.toFixed(2)}</td>
                                </tr>
                            );
                        }) : (
                            <tr>
                                <td colSpan="5" className="text-center text-muted py-3">No line items available.</td>
                            </tr>
                        )}
                    </tbody>
                    <tfoot>
                        <tr style={{ backgroundColor: "#f0faf0" }}>
                            <td colSpan="4" className="text-end fw-bold">TOTAL AMOUNT</td>
                            <td className="text-end fw-bold text-success fs-5">
                                ৳ {formatAmt(receipt.receipt_total)}
                            </td>
                        </tr>
                    </tfoot>
                </table>

                {/* Signatures */}
                <div className="row mt-5 mb-2">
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

                <hr className="mt-4 mb-2" />
                <p className="text-center text-muted small mb-0">Thank you for your business!</p>

            </div>
        </>
    );
}

export default DetailMR;