import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import AppConfig from '../../config/AppConfig';

function DetailPurchase() {
    const location = useLocation();
    const navigate = useNavigate();
    const [purchase, setPurchase] = useState(null);
    const [items, setItems] = useState([]);

    const purchaseId = location.state?.id;
    const token      = localStorage.getItem('token');
    const headers    = {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Authorization': `Bearer ${token}`
    };

    useEffect(() => {
        if (purchaseId) {
            fetch(`${AppConfig.apiUrl}/purchases/${purchaseId}/detail`, { method: 'GET', headers })
                .then(res => res.json())
                .then(data => {
                    if (data.purchase && data.purchase.length > 0) {
                        setPurchase(data.purchase[0]);
                        setItems(data.details || []);
                    }
                })
                .catch(err => console.error("Error fetching purchase detail:", err));
        } else {
            navigate('/purchase/manage');
        }
    }, [purchaseId, navigate]);

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this purchase?")) {
            try {
                await fetch(`${AppConfig.apiUrl}/purchases/${id}`, { method: 'DELETE', headers });
                navigate('/purchase/manage');
            } catch (err) {
                console.error('Delete error:', err);
            }
        }
    };

    if (!purchase) return <div className="p-5 text-center">Loading Purchase Order...</div>;

    const subtotal   = items.reduce((sum, item) => sum + (Number(item.qty) * Number(item.price)), 0);
    const grandTotal = Number(purchase.purchase_total);

    return (
        <div className="py-4 bg-light min-vh-100">

            {/* ACTION BAR */}
            <div className="container no-print mb-4 d-flex justify-content-between" style={{ maxWidth: '100%' }}>
                <div>
                    <button className="btn btn-sm btn-outline-secondary rounded-pill px-3 me-2" onClick={() => navigate(-1)}>
                        <i className="fa fa-arrow-left me-1"></i> Back
                    </button>
                    <button className="btn btn-sm btn-outline-danger rounded-pill px-3" onClick={() => handleDelete(purchase.id)}>
                        <i className="fa fa-trash me-1"></i> Delete
                    </button>
                </div>
                <button className="btn btn-sm btn-dark rounded-pill px-4 shadow-sm" onClick={() => window.print()}>
                    <i className="fa fa-print me-1"></i> Print Purchase Order
                </button>
            </div>

            {/* INVOICE PAPER */}
            <div className="bg-white mx-auto shadow-sm border" id="printable-invoice"
                style={{ width: '100%', minHeight: '297mm', padding: '50px 70px', color: '#2d3436' }}>

                {/* HEADER */}
                <div className="d-flex justify-content-between align-items-start mb-5">
                    <div>
                        <img src={`/assets/img/icons/spot-illustrations/${AppConfig.logo}`} alt="Logo" style={{ width: '60px', marginBottom: '15px' }} />
                        <h3 className="fw-bold mb-0" style={{ color: '#0d6efd' }}>FreshMart</h3>
                        <div className="text-muted small uppercase fw-bold tracking-wider">Purchase Record</div>
                    </div>
                    <div className="text-end">
                        <h1 className="fw-light text-uppercase m-0" style={{ letterSpacing: '4px', fontSize: '2.5rem', color: '#6c757d' }}>PO</h1>
                        <div className="fw-bold">No. PO-{purchase.id}</div>
                        <div className="text-muted small">Date: {purchase.date}</div>
                    </div>
                </div>

                <hr className="my-5" style={{ opacity: '0.1' }} />

                {/* SUPPLIER INFO */}
                <div className="row mb-5">
                    <div className="col-7">
                        <div className="text-uppercase text-muted small fw-bold mb-3 font-monospace">Supplier Information</div>
                        <h5 className="fw-bold mb-1 text-uppercase">{purchase.name}</h5>
                        <div className="text-muted small">Purchased by: Admin</div>
                    </div>
                    <div className="col-5 text-end">
                        <div className="text-uppercase text-muted small fw-bold mb-3 font-monospace">Inbound Status</div>
                        <div className="small mb-1"><span className="text-muted">Status:</span> <span className="text-primary fw-bold">RECEIVED</span></div>
                        <div className="small"><span className="text-muted">Type:</span> Inventory Purchase</div>
                    </div>
                </div>

                {/* ITEMS TABLE */}
                <table className="table table-borderless mt-5">
                    <thead className="border-bottom">
                        <tr className="text-uppercase small text-muted font-monospace">
                            <th className="py-3 px-0">Item Description</th>
                            <th className="py-3 text-center">Qty</th>
                            <th className="py-3 text-end">Unit Cost</th>
                            <th className="py-3 text-end px-0">Total</th>
                        </tr>
                    </thead>
                    <tbody>
                        {items.map((item, i) => (
                            <tr key={i} className="border-bottom">
                                <td className="py-3 px-0 fw-bold">{item.name}</td>
                                <td className="py-3 text-center">{item.qty}</td>
                                <td className="py-3 text-end">{Number(item.price).toFixed(2)}</td>
                                <td className="py-3 text-end px-0 fw-bold">{(item.qty * item.price).toFixed(2)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {/* TOTALS */}
                <div className="d-flex justify-content-end mt-5">
                    <div style={{ width: '280px' }}>
                        <div className="d-flex justify-content-between mb-2">
                            <span className="text-muted small text-uppercase">Subtotal</span>
                            <span className="fw-bold">{subtotal.toFixed(2)}</span>
                        </div>
                        <div className="d-flex justify-content-between border-top border-dark border-2 pt-3 mt-3">
                            <span className="fw-bold text-uppercase">Total Amount</span>
                            <span className="fw-bold fs-3" style={{ color: '#0d6efd' }}>${grandTotal.toFixed(2)}</span>
                        </div>
                    </div>
                </div>

                {/* FOOTER */}
                <div className="pt-5" style={{ marginTop: '100px' }}>
                    <div className="row">
                        <div className="col-4 text-center">
                            <div className="border-top border-secondary pt-2 small text-muted">Stock Manager Signature</div>
                        </div>
                        <div className="col-4 offset-4 text-center">
                            <div className="border-top border-secondary pt-2 small text-muted">Authorized Signature</div>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
                @media print {
                    body * { visibility: hidden; }
                    .navbar, .nav, .header, .no-print, [role="navigation"] { display: none !important; }
                    #printable-invoice, #printable-invoice * { visibility: visible; }
                    #printable-invoice {
                        position: absolute; left: 0; top: 0;
                        width: 100% !important; margin: 0 !important;
                        padding: 15mm !important; border: none !important;
                        box-shadow: none !important;
                    }
                    * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
                }
                .font-monospace { font-family: 'Courier New', Courier, monospace; }
                .tracking-wider { letter-spacing: 2px; }
            `}</style>
        </div>
    );
}

export default DetailPurchase;