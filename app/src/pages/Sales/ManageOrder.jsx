import { useState, useEffect } from "react";
import { NavLink, useNavigate } from 'react-router-dom';
import AppConfig from '../../config/AppConfig';
import Card from "../../components/Card";
import Pagination from "../../components/Pagination";
import Search from "../../components/Search";

function ManageOrder() {
    const [orders, setOrders] = useState([]);
    const [page, setPage] = useState(1);
    const [perPage, setPerPage] = useState(5);
    const [lastPage, setLastPage] = useState(1);
    const [searchKeyword, setSearchKeyword] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        if (searchKeyword) {
            fetchSearchOrders();
        } else {
            fetchOrders();
        }
    }, [page, searchKeyword]);

    const getToken = () => localStorage.getItem('token');

    const fetchOrders = async () => {
        try {
            const res = await fetch(`${AppConfig.apiUrl}/orders?page=${page}&perpage=${perPage}`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json",
                    "Authorization": `Bearer ${getToken()}`
                }
            });

            if (!res.ok) throw new Error('Failed to fetch orders');

            const data = await res.json();
            setOrders(data.orders);
            setLastPage(Math.ceil(data.total_records / perPage));

        } catch (err) {
            console.error('Error:', err.message);
        }
    };

    const fetchSearchOrders = async () => {
        try {
            const res = await fetch(`${AppConfig.apiUrl}/orders/search?q=${searchKeyword}`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json",
                    "Authorization": `Bearer ${getToken()}`
                }
            });

            if (!res.ok) throw new Error('Failed to search orders');

            const data = await res.json();
            setOrders(data.orders);
            setLastPage(Math.ceil(data.orders.length / perPage));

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
            <NavLink className="btn btn-primary mb-2" to="/order/create">New</NavLink>
            <Card title="Manage Orders">
                <div className="row">
                    <div className="col-3 offset-9">
                        <Search name="search" placeholder="Search..." onChange={handleSearch} />
                    </div>
                </div>
                <table className="table">
                    <thead>
                        <tr>
                            <th>Id</th>
                            <th>Name</th>
                            <th>Total</th>
                            <th>Date</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.map(order => (
                            <tr key={order.id}>
                                <td>{order.id}</td>
                                <td>{order.name}</td>
                                <td>{order.order_total}</td>
                                <td>{order.date}</td>
                                <td>
    <div className="btn-group">
        <button onClick={() => navigate('/order/detail', { state: order })} className="btn btn-sm btn-success">View</button>
        {/* <button onClick={() => navigate("/order/delete", { state: order })} className="btn btn-sm btn-danger">Delete</button> */}
    </div>
</td>
                            </tr>
                        ))}
                        {orders.length === 0 && (
                            <tr><td colSpan="5" className="text-center py-3">No orders found.</td></tr>
                        )}
                    </tbody>
                </table>
                <Pagination page={page} lastPage={lastPage} onPageChange={(p) => setPage(p)} />
            </Card>
        </>
    );
}

export default ManageOrder;