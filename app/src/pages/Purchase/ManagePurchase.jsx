import { useState, useEffect } from "react";
import { NavLink, useNavigate } from 'react-router-dom';
import AppConfig from '../../config/AppConfig';
import Card from "../../components/Card";
import Pagination from "../../components/Pagination";
import Search from "../../components/Search";

function ManagePurchase() {
    const [purchases, setPurchases] = useState([]);
    const [page, setPage] = useState(1);
    const [perPage, setPerPage] = useState(5);
    const [lastPage, setLastPage] = useState(1);
    const [searchKeyword, setSearchKeyword] = useState("");
    const navigate = useNavigate();

    const token   = localStorage.getItem('token');
    const headers = {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Authorization': `Bearer ${token}`
    };

    useEffect(() => {
        if (searchKeyword) {
            fetchSearchPurchases();
        } else {
            fetchPurchases();
        }
    }, [page, searchKeyword]);

    const fetchPurchases = async () => {
        try {
            const res = await fetch(
                `${AppConfig.apiUrl}/purchases?page=${page}&perpage=${perPage}`,
                { method: 'GET', headers }
            );
            if (!res.ok) throw new Error('Failed to fetch purchases');
            const data = await res.json();
            setPurchases(data.purchases);
            setLastPage(Math.ceil(data.total_records / perPage));
        } catch (err) {
            console.error('Error:', err.message);
        }
    };

    const fetchSearchPurchases = async () => {
        try {
            const res = await fetch(
                `${AppConfig.apiUrl}/purchases?q=${searchKeyword}`,
                { method: 'GET', headers }
            );
            if (!res.ok) throw new Error('Failed to search purchases');
            const data = await res.json();
            setPurchases(data.purchases);
            setLastPage(Math.ceil(data.purchases.length / perPage));
        } catch (err) {
            console.error('Error:', err.message);
        }
    };

    const handleSearch = (e) => {
        setSearchKeyword(e.target.value);
        setPage(1);
    };

    return (
        <>
            <NavLink className="btn btn-primary mb-2" to="/purchase/create">New</NavLink>
            <Card title="Manage Purchases">
                <div className="row">
                    <div className="col-3 offset-9">
                        <Search name="search" placeholder="Search..." onChange={handleSearch} />
                    </div>
                </div>
                <table className="table">
                    <thead>
                        <tr>
                            <th>Id</th>
                            <th>Supplier</th>
                            <th>Total</th>
                            <th>Date</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {purchases.map(purchase => (
                            <tr key={purchase.id}>
                                <td>{purchase.id}</td>
                                <td>{purchase.name}</td>
                                <td>{purchase.purchase_total}</td>
                                <td>{purchase.date}</td>
                                <td>
                                    <div className="btn-group">
                                        <button onClick={() => navigate('/purchase/detail', { state: purchase })} className="btn btn-sm btn-success">View</button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        {purchases.length === 0 && (
                            <tr><td colSpan="5" className="text-center py-3">No purchases found.</td></tr>
                        )}
                    </tbody>
                </table>
                <Pagination page={page} lastPage={lastPage} onPageChange={(p) => setPage(p)} />
            </Card>
        </>
    );
}

export default ManagePurchase;