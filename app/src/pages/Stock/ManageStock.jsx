import React, { useState, useEffect } from 'react';
import AppConfig from '../../config/AppConfig';

function StockBalance() {
    const [stocks, setStocks] = useState([]);
    const [history, setHistory] = useState([]);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [loading, setLoading] = useState(true);

    const [page, setPage] = useState(1);
    const [perPage, setPerPage] = useState(10);
    const [lastPage, setLastPage] = useState(1);
    const [searchKeyword, setSearchKeyword] = useState("");

    const token   = localStorage.getItem('token');
    const headers = {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Authorization': `Bearer ${token}`
    };

    useEffect(() => {
        if (searchKeyword) {
            fetchSearchStocks();
        } else {
            fetchStocks();
        }
    }, [page, searchKeyword]);

    const fetchStocks = async () => {
        try {
            const res = await fetch(
                `${AppConfig.apiUrl}/stocks/balance`,
                { method: 'GET', headers }
            );
            if (!res.ok) throw new Error('Failed to fetch stocks');
            const data = await res.json();
            setStocks(data.balance);
            setLoading(false);
        } catch (err) {
            console.error('Error:', err.message);
        }
    };

    const fetchSearchStocks = async () => {
        try {
            const res = await fetch(
                `${AppConfig.apiUrl}/stocks/balance?q=${searchKeyword}`,
                { method: 'GET', headers }
            );
            if (!res.ok) throw new Error('Failed to search stocks');
            const data = await res.json();
            setStocks(data.balance);
            setLoading(false);
        } catch (err) {
            console.error('Error:', err.message);
        }
    };

    const fetchHistory = async (item) => {
    setSelectedProduct(item);
    try {
        const res = await fetch(
            `${AppConfig.apiUrl}/stocks/${item.id}/history`,
            { method: 'GET', headers }
        );
        const data = await res.json();
        setHistory(data.history || []);
        // Open Bootstrap modal
        const modal = new window.bootstrap.Modal(document.getElementById('historyModal'));
        modal.show();
    } catch (err) {
        console.error('History fetch error:', err);
    }
};

    const handleSearch = (e) => {
        setSearchKeyword(e.target.value);
        setPage(1);
    };

    return (
        <div className="container-fluid py-4">
            <div className="card shadow-sm border-0">
                <div className="card-header bg-white py-3">
                    <h5 className="mb-0 fw-bold text-warning">Inventory Balance</h5>
                </div>
                <div className="card-body p-0">
                    <table className="table table-hover align-middle mb-0">
                        <thead className="bg-light text-dark">
                            <tr>
                                <th className="ps-4">ID</th>
                                <th>Product Name</th>
                                <th className="text-center">Total Qty</th>
                                <th className="text-end pe-4">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {stocks.map((item, index) => (
                                <tr key={index}>
                                    <td className="ps-4">#{item.id}</td>
                                    <td className="fw-bold">{item.name}</td>
                                    <td className="text-center">
                                        <span className={`badge rounded-pill ${item.total > 0 ? 'bg-success' : 'bg-danger'}`}>
                                            {item.total}
                                        </span>
                                    </td>
                                    <td className="text-end pe-4">
                                        <button 
                                            className="btn btn-sm btn-outline-info rounded-pill"
                                            onClick={() => fetchHistory(item)}
                                        >
                                            <i className="fa fa-history me-1 text-dark"></i> History
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* HISTORY MODAL */}
            <div className="modal fade" id="historyModal" tabIndex="-1" aria-hidden="true">
                <div className="modal-dialog modal-lg">
                    <div className="modal-content border-0 shadow">
                        <div className="modal-header bg-info text-white">
                            <h5 className="modal-title">Stock History: {selectedProduct?.name}</h5>
                            <button type="button" className="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                        </div>
                        <div className="modal-body">
                            <div className="table-responsive">
                                <table className="table table-sm">
                                    <thead>
                                        <tr className="text-dark small">
                                            <th>Date</th>
                                            <th>Type</th>
                                            <th className="text-center">Qty</th>
                                            <th>Remark</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {history.length > 0 ? history.map((h, i) => (
                                            <tr key={i}>
                                                <td className="small">{h.created_at}</td>
                                                <td>
                                                    <span className={`badge ${h.qty > 0 ? 'text-success' : 'text-danger'} small`}>
                                                        {h.type}
                                                    </span>
                                                </td>
                                                <td className={`text-center fw-bold ${h.qty > 0 ? 'text-success' : 'text-danger'}`}>
                                                    {h.qty > 0 ? `+${h.qty}` : h.qty}
                                                </td>
                                                <td className="small text-muted">{h.remark}</td>
                                            </tr>
                                        )) : (
                                            <tr><td colSpan="4" className="text-center py-4">No history found</td></tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default StockBalance;