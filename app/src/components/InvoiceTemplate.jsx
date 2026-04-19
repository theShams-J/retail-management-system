import React from 'react';
import AppConfig from '../config/AppConfig';

const InvoiceTemplate = ({
    type, entityLabel, entityData, entitiesList, onEntityChange,
    invoiceNumber, date, setDate, items, onRemoveItem,
    taxPercent, discount, productsList, onAddItem,
    selectedProduct, setSelectedProduct, qty, setQty, price, setPrice
}) => {
    const subtotal = items.reduce((sum, item) => sum + item.subtotal, 0);
    const taxAmount = (subtotal * (taxPercent / 100));
    const total = (subtotal + taxAmount) - Number(discount);

    return (
        <div className="invoice-print-wrapper bg-white p-4 mx-auto" style={{ maxWidth: '100%', minHeight: '1000px shadow-sm' }}>

            {/* HEADER */}
            <div className="d-flex justify-content-between mb-5">
                <div>
                    <img className="me-2" src={`${AppConfig.fileUrl}/img/${AppConfig.logo}`} width={120} />
                    <div className="mt-2 small text-muted">
                        <strong>FreshMart</strong><br />
                        4/A, Dhanmondi, Dhaka
                    </div>
                </div>
                <div className="text-end">
                    <h1 className="fw-bold mb-0" style={{ color: '#1a4332', fontSize: '3rem' }}>{type}</h1>
                    <div className="text-muted fw-bold">#{invoiceNumber}</div>
                    <div className="mt-2">
                        <span className="small me-2 text-muted">Date:</span>
                        <input
                            type="date"
                            className="border-0 fw-bold p-0"
                            style={{ outline: 'none', cursor: 'pointer' }}
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            {/* SUPPLIER/CUSTOMER SECTION */}
            <div className="mb-4">
                <label className="small text-muted fw-bold d-block mb-1">{entityLabel} Details:</label>
                <div className="no-print mb-2">
                    <select
                        className="form-select form-select-sm w-50 border-secondary-subtle"
                        value={entityData?.id || ""}
                        onChange={(e) => onEntityChange(e.target.value)}
                    >
                        <option value="">-- Choose {entityLabel} --</option>
                        {entitiesList && entitiesList.map(item => (
                            <option key={item.id} value={item.id}>{item.name}</option>
                        ))}
                    </select>
                </div>
                <div className="fw-bold fs-2 text-uppercase" style={{ color: '#333' }}>
                    {entityData?.name || <span className="text-muted small fw-normal fst-italic">(Select {entityLabel.toLowerCase()} above)</span>}
                </div>
                <div className="small text-muted mt-1">
                    {entityData?.mobile && <div>Mobile: {entityData.mobile}</div>}
                    {entityData?.address && <div>{entityData.address}</div>}
                </div>
            </div>

            {/* TABLE HEADER */}
            <div className="row mx-0 fw-bold text-white py-2 mb-0" style={{ backgroundColor: '#4c8c2b' }}>
                <div className="col-5">Item Description</div>
                <div className="col-2 text-center">Qty</div>
                <div className="col-2 text-end">Rate</div>
                <div className="col-3 text-end pe-3">Total</div>
            </div>

            {/* INPUT ROW (HIDDEN ON PRINT) */}
            <div className="row mx-0 border-start border-end py-3 align-items-center bg-light no-print">
                <div className="col-5">
                    <select className="form-select form-select-sm" value={selectedProduct} onChange={e => setSelectedProduct(e.target.value)}>
                        <option value="">Select Product</option>
                        {productsList.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                    </select>
                </div>
                <div className="col-2 px-1">
                    <input type="number" className="form-control form-control-sm text-center" value={qty} onChange={e => setQty(e.target.value)} />
                </div>
                <div className="col-2 px-1">
                    <input type="number" className="form-control form-control-sm text-end" value={price} onChange={e => setPrice(e.target.value)} />
                </div>
                <div className="col-3 text-end pe-3">
                    <button className="btn btn-sm rounded-circle text-white shadow-sm"
                        style={{ backgroundColor: '#76b82a', width: '32px', height: '32px' }}
                        onClick={onAddItem}>+</button>
                </div>
            </div>

            {/* ITEM LIST */}
            <div className="border-bottom">
                {items.map((item, i) => (
                    <div key={i} className="row mx-0 border-start border-end border-top py-2 small align-items-center">
                        <div className="col-5 ps-3">{i + 1}. {item.name}</div>
                        <div className="col-2 text-center">{item.qty}</div>
                        <div className="col-2 text-end">{Number(item.price).toFixed(2)}</div>
                        <div className="col-3 text-end pe-3 fw-bold d-flex justify-content-between align-items-center">
                            <span className="ms-auto">{Number(item.subtotal).toFixed(2)}</span>
                            <button className="btn btn-link text-danger p-0 ms-2 no-print" onClick={() => onRemoveItem(i)}>
                                <span style={{ fontSize: '1.2rem', lineHeight: '1' }}>&times;</span>
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* TOTALS */}
            <div className="row mt-4 justify-content-end text-end">
                <div className="col-5">
                    <div className="d-flex justify-content-between mb-1 small">
                        <span className="text-muted">Subtotal</span>
                        <span className="fw-bold">{subtotal.toFixed(2)}</span>
                    </div>
                    <div className="d-flex justify-content-between mb-1 small align-items-center">
                        <span className="text-muted">VAT ({taxPercent}%)</span>
                        <span className="fw-bold">{taxAmount.toFixed(2)}</span>
                    </div>
                    <div className="d-flex justify-content-between mb-3 small">
                        <span className="text-muted">Discount (-)</span>
                        <span className="fw-bold">{discount}</span>
                    </div>
                    <div className="border-top pt-3 d-flex justify-content-between align-items-center">
                        <h4 className="fw-bold mb-0">Net Payable</h4>
                        <h2 className="fw-bold mb-0 text-primary" style={{ fontSize: '2.2rem' }}>{total.toFixed(2)}</h2>
                    </div>
                </div>
            </div>

            {/* SIGNATURES */}
            <div className="print-only" style={{ marginTop: '80px' }}>
                <div className="row mt-5">
                    <div className="col-4 border-top text-center pt-2 small fw-bold">Receiver Signature</div>
                    <div className="col-4 offset-4 border-top text-center pt-2 small fw-bold">Authorized Signatory</div>
                </div>
            </div>
        </div>
    );
};

export default InvoiceTemplate;