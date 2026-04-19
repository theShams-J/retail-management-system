import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import AppConfig from '../config/AppConfig';
import Card from '../components/Card';

function Dashboard() {
    const [data, setData] = useState({
        stats: { customers: 0, suppliers: 0, products: 0, orders: 0 },
        recent: []
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            const token = localStorage.getItem('token');
            const res = await fetch(`${AppConfig.apiUrl}/dashboard`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'Authorization': `Bearer ${token}`
                }
            });
            const result = await res.json();
            if (result.success) {
                setData({
                    stats: result.stats,
                    recent: result.recent || []
                });
            }
        } catch (err) {
            console.error("Dashboard Fetch Error:", err);
        } finally {
            setLoading(false);
        }
    };

    const statCards = [
        { title: "Customers", count: data.stats.customers, icon: "fa-users", color: "primary", link: "/customer/manage" },
        { title: "Suppliers", count: data.stats.suppliers, icon: "fa-truck", color: "success", link: "/supplier/manage" },
        { title: "Products", count: data.stats.products, icon: "fa-box", color: "warning", link: "/product" },
        { title: "Orders", count: data.stats.orders, icon: "fa-shopping-cart", color: "danger", link: "/order/manage" },
    ];

    return (
        <div className="container-fluid py-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h3 className="fw-bold text-dark mb-0">ERP Dashboard</h3>
                <button onClick={fetchDashboardData} className="btn btn-light btn-sm border shadow-sm">
                    <i className="fa fa-sync-alt me-2"></i>Refresh Data
                </button>
            </div>

            {/* Statistics Cards */}
            <div className="row mb-4">
                {statCards.map((item, index) => (
                    <div className="col-xl-3 col-md-6 mb-4" key={index}>
                        <div className={`card border-0 shadow-sm h-100 border-start border-4 border-${item.color}`}>
                            <div className="card-body">
                                <div className="d-flex justify-content-between align-items-center">
                                    <div>
                                        <div className={`text-xs font-weight-bold text-${item.color} text-uppercase mb-1`}>
                                            {item.title}
                                        </div>
                                        <div className="h4 mb-0 font-weight-bold text-dark">
                                            {loading ? "..." : item.count}
                                        </div>
                                    </div>
                                    <div className="bg-light p-3 rounded-circle">
                                        <i className={`fas ${item.icon} fa-lg text-${item.color}`}></i>
                                    </div>
                                </div>
                                <NavLink to={item.link} className="stretched-link"></NavLink>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="row">
                {/* Recent Customers Table */}
                <div className="col-lg-8 mb-4">
                    <Card title="Recently Added Customers">
                        <div className="table-responsive">
                            <table className="table align-middle table-hover mb-0">
                                <thead className="table-light">
                                    <tr>
                                        <th>ID</th>
                                        <th>Customer Name</th>
                                        <th>Joined Date</th>
                                        <th className="text-end">Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {data.recent.length > 0 ? (
                                        data.recent.map((cust) => {
                                            const isValidDate = cust.created_at && cust.created_at !== "0000-00-00 00:00:00";
                                            return (
                                                <tr key={cust.id}>
                                                    <td className="text-muted small">#C-{cust.id}</td>
                                                    <td><span className="fw-bold">{cust.name}</span></td>
                                                    <td>
                                                        <span className={`small ${isValidDate ? 'text-dark' : 'text-muted italic'}`}>
                                                            <i className="far fa-calendar-alt me-1"></i>
                                                            {isValidDate ? new Date(cust.created_at).toLocaleDateString() : "No Date"}
                                                        </span>
                                                    </td>
                                                    <td className="text-end">
                                                        <NavLink to={`/customer/edit/${cust.id}`} className="btn btn-sm btn-outline-primary py-0 px-2">
                                                            <i className="fa fa-edit small"></i>
                                                        </NavLink>
                                                    </td>
                                                </tr>
                                            );
                                        })
                                    ) : (
                                        <tr><td colSpan="4" className="text-center py-4">No recent records.</td></tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </Card>
                </div>

                {/* Quick Actions Sidebar */}
                <div className="col-lg-4">
                    <Card title="Quick Actions">
                        <div className="list-group list-group-flush">
                            <NavLink to="/customer/create" className="list-group-item list-group-item-action border-0 py-3">
                                <i className="fa fa-user-plus text-primary me-3"></i>Register New Customer
                            </NavLink>
                            <NavLink to="/supplier/create" className="list-group-item list-group-item-action border-0 py-3">
                                <i className="fa fa-truck-loading text-success me-3"></i>Add New Supplier
                            </NavLink>
                            <NavLink to="/product/create" className="list-group-item list-group-item-action border-0 py-3">
                                <i className="fa fa-plus-circle text-warning me-3"></i>Inventory Entry
                            </NavLink>
                            <NavLink to="/reports" className="list-group-item list-group-item-action border-0 py-3">
                                <i className="fa fa-chart-line text-danger me-3"></i>View System Reports
                            </NavLink>
                        </div>
                    </Card>

                    <div className="card shadow-sm border-0 bg-primary text-white mt-4">
                        <div className="card-body p-4 text-center">
                            <h5 className="mb-2">System Status</h5>
                            <p className="small opacity-75">All modules are currently online and syncing with XAMPP server.</p>
                            <div className="badge bg-white text-primary">v2.1 Stable</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Dashboard;