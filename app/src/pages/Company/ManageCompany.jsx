import React, { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import AppConfig from "../../config/AppConfig";
import Cookie from "../../utils/cookie";
import Card from "../../components/Card";
import Pagination from "../../components/Pagination";
import Search from "../../components/Search";

function ManageCompany() {
    const navigate = useNavigate();

    const [companies, setCompanies]       = useState([]);
    const [page, setPage]                 = useState(1);
    const [perPage]                       = useState(5);
    const [lastPage, setLastPage]         = useState(1);
    const [searchKeyword, setSearchKeyword] = useState("");

    const getToken = () => localStorage.getItem("token") || Cookie.get("token");

    useEffect(() => {
        if (searchKeyword) {
            fetchSearchCompanies();
        } else {
            fetchCompanies();
        }
    }, [page, searchKeyword]);

    const fetchCompanies = async () => {
        try {
            const res = await fetch(`${AppConfig.apiUrl}/companies/paginate?page=${page}&perpage=${perPage}`, {
                headers: {
                    "Accept":        "application/json",
                    "Authorization": `Bearer ${getToken()}`
                }
            });

            if (res.status === 401) { navigate("/login"); return; }
            if (!res.ok) throw new Error("Failed to fetch");

            const data = await res.json();
            setCompanies(data.companies || []);
            setLastPage(Math.ceil(data.total_records / perPage));
        } catch (err) {
            console.error("Fetch error:", err.message);
        }
    };

    const fetchSearchCompanies = async () => {
        try {
            const res = await fetch(`${AppConfig.apiUrl}/companies/search?q=${searchKeyword}`, {
                headers: {
                    "Accept":        "application/json",
                    "Authorization": `Bearer ${getToken()}`
                }
            });

            if (!res.ok) throw new Error("Search failed");

            const data = await res.json();
            setCompanies(data.companies || []);
            setLastPage(1);
        } catch (err) {
            console.error("Search error:", err.message);
        }
    };

    const handleSearch = (e) => {
        setSearchKeyword(e.target.value);
        setPage(1);
    };

    const handleDelete = async (id, name) => {
        if (!window.confirm(`Are you sure you want to delete: ${name}?`)) return;
        try {
            const res = await fetch(`${AppConfig.apiUrl}/companies/${id}`, {
                method: "DELETE",
                headers: {
                    "Accept":        "application/json",
                    "Authorization": `Bearer ${getToken()}`
                }
            });

            if (res.ok) {
                setCompanies(companies.filter(c => c.id !== id));
            } else {
                alert("Delete failed.");
            }
        } catch (err) {
            console.error("Delete error:", err);
        }
    };

    return (
        <>
            <div className="d-flex justify-content-between align-items-center mb-3">
                <NavLink className="btn btn-success" to="/company/create">
                    <i className="fa fa-plus"></i> New Company
                </NavLink>
            </div>

            <Card title="Manage Companies">
                <div className="row mb-3">
                    <div className="col-md-4 offset-md-8">
                        <Search name="search" placeholder="Search..." onChange={handleSearch} />
                    </div>
                </div>

                <div className="table-responsive">
                    <table className="table table-bordered table-hover align-middle">
                        <thead className="table-light">
                            <tr>
                                <th>Id</th>
                                <th>Logo</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>City</th>
                                <th>Status</th>
                                <th className="text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {companies.length > 0 ? companies.map(company => (
                                <tr key={company.id}>
                                    <td>{company.id}</td>
                                    <td>
                                        <img
                                            src={`${AppConfig.baseUrl}/img/companies/${company.logo}`}
                                            width="50" height="50"
                                            className="rounded border"
                                            style={{ objectFit: "cover" }}
                                            alt={company.name}
                                            onError={e => e.target.src = "https://placehold.co/50x50?text=Co"}
                                        />
                                    </td>
                                    <td>
                                        <div className="fw-bold">{company.name}</div>
                                        <small className="text-muted">{company.website}</small>
                                    </td>
                                    <td>{company.email}</td>
                                    <td>{company.city}</td>
                                    <td>
                                        <span className={`badge ${company.inactive ? "bg-secondary" : "bg-success"}`}>
                                            {company.inactive ? "Inactive" : "Active"}
                                        </span>
                                    </td>
                                    <td className="text-center">
                                        <div className="btn-group">
                                            <button onClick={() => navigate("/company/detail", { state: company })} className="btn btn-sm btn-outline-info" title="View">
                                                <i className="fa fa-eye"></i>
                                            </button>
                                            <button onClick={() => navigate("/company/edit", { state: company })} className="btn btn-sm btn-outline-primary" title="Edit">
                                                <i className="fa fa-edit"></i>
                                            </button>
                                            <button onClick={() => handleDelete(company.id, company.name)} className="btn btn-sm btn-outline-danger" title="Delete">
                                                <i className="fa fa-trash"></i>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            )) : (
                                <tr><td colSpan="7" className="text-center py-4">No companies found.</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>

                <Pagination page={page} lastPage={lastPage} onPageChange={(p) => setPage(p)} />
            </Card>
        </>
    );
}

export default ManageCompany;
