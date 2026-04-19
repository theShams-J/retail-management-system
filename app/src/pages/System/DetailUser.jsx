import React from 'react';
import { useLocation, useNavigate, NavLink } from 'react-router-dom';
import Card from "../../components/Card";
import AppConfig from '../../config/AppConfig';
import Cookie from '../../utils/cookie';

function DetailUser() {
    const location = useLocation();
    const navigate = useNavigate();
    const user = location.state;

    const getToken = () => localStorage.getItem('token') || Cookie.get("token");

    const handleDelete = async () => {
        if (!window.confirm(`Are you sure you want to delete user: ${user.name}?`)) return;

        try {
            const res = await fetch(`${AppConfig.apiUrl}/users/${user.id}`, {
                method: "DELETE",
                headers: {
                    "Accept": "application/json",
                    "Authorization": `Bearer ${getToken()}`
                }
            });

            if (res.ok) {
                alert("User deleted successfully.");
                navigate('/user/manage');
            } else {
                alert("Failed to delete user.");
            }
        } catch (err) {
            console.error("Delete error:", err);
        }
    };

    if (!user) {
        return (
            <Card title="User Details">
                <p className="text-muted">No user data found.</p>
                <NavLink className="btn btn-secondary" to="/user/manage">Back to List</NavLink>
            </Card>
        );
    }

    return (
        <>
            <div className="d-flex justify-content-between align-items-center mb-3">
                <NavLink className="btn btn-success" to="/user/manage">
                    <i className="fa fa-arrow-left"></i> Back to List
                </NavLink>
                <div className="btn-group">
                    <button
                        className="btn btn-primary"
                        onClick={() => navigate('/user/edit', { state: user })}
                    >
                        <i className="fa fa-edit"></i> Edit
                    </button>
                    <button className="btn btn-danger" onClick={handleDelete}>
                        <i className="fa fa-trash"></i> Delete
                    </button>
                </div>
            </div>

            <Card title="User Details">
                <div className="row">
                    {/* Photo Column */}
                    <div className="col-md-3 text-center border-end pb-3 pb-md-0">
                        <img
                            src={`${AppConfig.baseUrl}/img/users/${user.photo}`}
                            alt={user.name}
                            className="img-thumbnail rounded-circle mb-3"
                            style={{ width: '150px', height: '150px', objectFit: 'cover' }}
                            onError={(e) => e.target.src = "https://placehold.co/150x150?text=U"}
                        />
                        <div>
                            <span className={`badge fs-6 ${user.role_id === 1 ? 'bg-danger' : 'bg-info'}`}>
                                {user.role?.name ?? 'Unknown'}
                            </span>
                        </div>
                    </div>

                    {/* Info Column */}
                    <div className="col-md-9">
                        <table className="table table-borderless">
                            <tbody>
                                <tr>
                                    <th style={{ width: '160px' }} className="text-muted fw-normal">ID</th>
                                    <td>{user.id}</td>
                                </tr>
                                <tr>
                                    <th className="text-muted fw-normal">Full Name</th>
                                    <td>{user.full_name || <span className="text-muted">—</span>}</td>
                                </tr>
                                <tr>
                                    <th className="text-muted fw-normal">Username</th>
                                    <td>@{user.name}</td>
                                </tr>
                                <tr>
                                    <th className="text-muted fw-normal">Email</th>
                                    <td>{user.email}</td>
                                </tr>
                                <tr>
                                    <th className="text-muted fw-normal">Mobile</th>
                                    <td>{user.mobile || <span className="text-muted">—</span>}</td>
                                </tr>
                                <tr>
                                    <th className="text-muted fw-normal">Created At</th>
                                    <td>{user.created_at ? new Date(user.created_at).toLocaleString() : '—'}</td>
                                </tr>
                                <tr>
                                    <th className="text-muted fw-normal">Last Updated</th>
                                    <td>{user.updated_at ? new Date(user.updated_at).toLocaleString() : '—'}</td>
                                </tr>
                                <tr>
                                    <th className="text-muted fw-normal">IP Address</th>
                                    <td>{user.ip || <span className="text-muted">—</span>}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </Card>
        </>
    );
}

export default DetailUser;