import React, { useState, useEffect } from "react";
import { useNavigate, NavLink } from "react-router-dom";
import AppConfig from "../../config/AppConfig";
import Cookie from "../../utils/cookie";
import Card from "../../components/Card";
import Pagination from "../../components/Pagination";

function ManageMR() {
    const navigate = useNavigate();

    const [receipts, setReceipts]     = useState([]);
    const [customers, setCustomers]   = useState({});  // map: id -> name
    const [page, setPage]             = useState(1);
    const [perPage]                   = useState(10);
    const [lastPage, setLastPage]     = useState(1);
    const [loading, setLoading]       = useState(false);

    const getToken = () => localStorage.getItem("token") || Cookie.get("token");

    useEffect(() => {
        fetchCustomers();
    }, []);

    useEffect(() => {
        fetchReceipts();
    }, [page]);

    const fetchCustomers = async () => {
        try {
            const res  = await fetch(`${AppConfig.apiUrl}/customers`, {
                headers: { "Accept": "application/json", "Authorization": `Bearer ${getToken()}` }
            });
            const data = await res.json();
            // Build a map { id: name } for quick lookup
            const map  = {};
            (data.customers || []).forEach(c => { map[c.id] = c.name; });
            setCustomers(map);
        } catch (err) { console.error("Customers fetch error:", err); }
    };

    const fetchReceipts = async () => {
        setLoading(true);
        try {
            const res = await fetch(`${AppConfig.apiUrl}/money-receipts/paginate?page=${page}&perpage=${perPage}`, {
                headers: { "Accept": "application/json", "Authorization": `Bearer ${getToken()}` }
            });

            if (res.status === 401) { navigate("/login"); return; }
            if (!res.ok) throw new Error("Failed to fetch");

            const data = await res.json();
            setReceipts(data.money_receipts || []);
            setLastPage(Math.ceil(data.total_records / perPage));
        } catch (err) {
            console.error("Fetch error:", err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm(`Delete MR #${id}?`)) return;
        try {
            const res = await fetch(`${AppConfig.apiUrl}/money-receipts/${id}`, {
                method: "DELETE",
                headers: { "Accept": "application/json", "Authorization": `Bearer ${getToken()}` }
            });
            if (res.ok) setReceipts(receipts.filter(r => r.id !== id));
            else alert("Delete failed.");
        } catch (err) { console.error(err); }
    };

    const formatDate = (d) =>
        new Date(d).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });

    const formatAmt = (a) =>
        parseFloat(a || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

    return (
        <>
            <div className="d-flex justify-content-between align-items-center mb-3">
                <NavLink className="btn btn-success" to="/accounts/create-mr">
                    <i className="fa fa-plus"></i> New Receipt
                </NavLink>
            </div>

            <Card title="Money Receipts">
                <div className="table-responsive">
                    <table className="table table-bordered table-hover align-middle">
                        <thead className="table-light">
                            <tr>
                                <th style={{ width: "80px" }}>MR #</th>
                                <th>Customer</th>
                                <th>Remark</th>
                                <th className="text-end">Total (৳)</th>
                                <th>Date</th>
                                <th className="text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr><td colSpan="6" className="text-center py-4"><div className="spinner-border spinner-border-sm text-success"></div> Loading...</td></tr>
                            ) : receipts.length > 0 ? receipts.map(receipt => (
                                <tr key={receipt.id}>
                                    <td><span className="badge bg-secondary">#{receipt.id}</span></td>
                                    <td className="fw-bold">
                                        {customers[receipt.customer_id] || (
                                            <span className="text-muted">Customer #{receipt.customer_id}</span>
                                        )}
                                    </td>
                                    <td>{receipt.remark && receipt.remark !== "NA"
                                        ? receipt.remark
                                        : <span className="text-muted">—</span>}
                                    </td>
                                    <td className="text-end fw-bold text-success">
                                        ৳ {formatAmt(receipt.receipt_total)}
                                    </td>
                                    <td>{formatDate(receipt.created_at)}</td>
                                    <td className="text-center">
                                        <div className="btn-group">
                                            <button
                                                onClick={() => navigate("/accounts/detail-mr", { state: receipt })}
                                                className="btn btn-sm btn-outline-info" title="View">
                                                <i className="fa fa-eye"></i>
                                            </button>
                                            <button
                                                onClick={() => window.print()}
                                                className="btn btn-sm btn-outline-secondary" title="Print"
                                                style={{ display: "none" }}>
                                            </button>
                                            <button
                                                onClick={() => handleDelete(receipt.id)}
                                                className="btn btn-sm btn-outline-danger" title="Delete">
                                                <i className="fa fa-trash"></i>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            )) : (
                                <tr><td colSpan="6" className="text-center py-4 text-muted">No money receipts found.</td></tr>
                            )}
                        </tbody>
                        {receipts.length > 0 && (
                            <tfoot className="table-light">
                                <tr>
                                    <td colSpan="3" className="text-end fw-bold">Page Total:</td>
                                    <td className="text-end fw-bold text-success">
                                        ৳ {formatAmt(receipts.reduce((s, r) => s + parseFloat(r.receipt_total || 0), 0))}
                                    </td>
                                    <td colSpan="2"></td>
                                </tr>
                            </tfoot>
                        )}
                    </table>
                </div>

                <Pagination page={page} lastPage={lastPage} onPageChange={(p) => setPage(p)} />
            </Card>
        </>
    );
}

export default ManageMR;