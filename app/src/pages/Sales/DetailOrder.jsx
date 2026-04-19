import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import AppConfig from '../../config/AppConfig';

function DetailOrder() {
    const location = useLocation();
    const navigate = useNavigate();
    const [order, setOrder] = useState(null);
    const [items, setItems] = useState([]);

    const orderId = location.state?.id;
    const token   = localStorage.getItem('token');
    const headers = {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Authorization': `Bearer ${token}`
    };

    useEffect(() => {
        if (orderId) {
            fetch(`${AppConfig.apiUrl}/orders/${orderId}/detail`, { method: 'GET', headers })
                .then(res => res.json())
                .then(data => {
                    if (data.order && data.order.length > 0) {
                        setOrder(data.order[0]);
                        setItems(data.details || []);
                    }
                })
                .catch(err => console.error("Error:", err));
        } else {
            navigate('/order/manage');
        }
    }, [orderId, navigate]);

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this order?")) {
            try {
                await fetch(`${AppConfig.apiUrl}/orders/${id}`, { method: 'DELETE', headers });
                navigate('/order/manage');
            } catch (err) {
                console.error('Delete error:', err);
            }
        }
    };

    if (!order) return <div className="p-5 text-center">Loading Invoice...</div>;

    const subtotal   = items.reduce((sum, item) => sum + (item.qty * item.price), 0);
    const taxAmount  = Number(order.vat || 0);
    const discount   = Number(order.discount || 0);
    const grandTotal = (subtotal + taxAmount) - discount;

    return (
        <div className="py-4 bg-light min-vh-100">

            {/* ACTION BAR */}
            <div className="container no-print mb-4 d-flex justify-content-between" style={{ maxWidth: '100%' }}>
                <div>
                    <button className="btn btn-sm btn-outline-secondary rounded-pill px-3 me-2" onClick={() => navigate(-1)}>
                        <i className="fa fa-arrow-left me-1"></i> Back
                    </button>
                    <button className="btn btn-sm btn-outline-danger rounded-pill px-3" onClick={() => handleDelete(order.id)}>
                        <i className="fa fa-trash me-1"></i> Delete
                    </button>
                </div>
                <button className="btn btn-sm btn-dark rounded-pill px-4 shadow-sm" onClick={() => window.print()}>
                    <i className="fa fa-print me-1"></i> Print Invoice
                </button>
            </div>

            {/* INVOICE PAPER */}
            <div className="bg-white mx-auto shadow-sm border" id="printable-invoice"
                style={{ width: '210mm', minHeight: '297mm', padding: '50px 70px', color: '#2d3436' }}>

                {/* HEADER */}
                <div className="d-flex justify-content-between align-items-start mb-5">
                    <div>
                        <img src={`/assets/img/icons/spot-illustrations/${AppConfig.logo}`} alt="Logo" style={{ width: '60px', marginBottom: '15px' }} />
                        <h3 className="fw-bold mb-0" style={{ color: '#1a4332' }}>FreshMart</h3>
                        <div className="text-muted small uppercase fw-bold tracking-wider">Retail Invoice</div>
                    </div>
                    <div className="text-end">
                        <h1 className="fw-light text-uppercase m-0" style={{ letterSpacing: '4px', fontSize: '2.5rem' }}>Invoice</h1>
                        <div className="fw-bold">No. INV-{order.id}</div>
                        <div className="text-muted small">Date: {order.date}</div>
                    </div>
                </div>

                <hr className="my-5" style={{ opacity: '0.1' }} />

                {/* CUSTOMER INFO */}
                <div className="row mb-5">
                    <div className="col-7">
                        <div className="text-uppercase text-muted small fw-bold mb-3 font-monospace">Billed To</div>
                        <h5 className="fw-bold mb-1 text-uppercase">{order.name}</h5>
                        <div className="text-muted small">{order.address || "Address not provided"}</div>
                        <div className="text-muted small">Phone: {order.mobile}</div>
                    </div>
                    <div className="col-5 text-end">
                        <div className="text-uppercase text-muted small fw-bold mb-3 font-monospace">Payment Info</div>
                        <div className="small mb-1"><span className="text-muted">Status:</span> <span className="text-success fw-bold">PAID</span></div>
                        <div className="small"><span className="text-muted">Method:</span> Cash/Online</div>
                    </div>
                </div>

                {/* ITEMS TABLE */}
                <table className="table table-borderless mt-5">
                    <thead className="border-bottom">
                        <tr className="text-uppercase small text-muted font-monospace">
                            <th className="py-3 px-0">Description</th>
                            <th className="py-3 text-center">Qty</th>
                            <th className="py-3 text-end">Price</th>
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
                        <div className="d-flex justify-content-between mb-2">
                            <span className="text-muted small text-uppercase">VAT ({order.vat_percent || 0}%)</span>
                            <span className="fw-bold">+{taxAmount.toFixed(2)}</span>
                        </div>
                        {discount > 0 && (
                            <div className="d-flex justify-content-between mb-2 text-danger">
                                <span className="small text-uppercase">Discount</span>
                                <span className="fw-bold">-{discount.toFixed(2)}</span>
                            </div>
                        )}
                        <div className="d-flex justify-content-between border-top border-dark border-2 pt-3 mt-3">
                            <span className="fw-bold text-uppercase">Grand Total</span>
                            <span className="fw-bold fs-3" style={{ color: '#1a4332' }}>${grandTotal.toFixed(2)}</span>
                        </div>
                    </div>
                </div>

                {/* FOOTER */}
                <div className="pt-5" style={{ marginTop: '100px' }}>
                    <div className="row">
                        <div className="col-4 text-center">
                            <div className="border-top border-secondary pt-2 small text-muted">Customer Signature</div>
                        </div>
                        <div className="col-4 offset-4 text-center">
                            <div className="border-top border-secondary pt-2 small text-muted">Authorized Signature</div>
                        </div>
                    </div>
                    <div className="text-center mt-5 small text-muted fst-italic">
                        Thank you for shopping with FreshMart!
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

export default DetailOrder;