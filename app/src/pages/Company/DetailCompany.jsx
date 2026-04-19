import React from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import Card from "../../components/Card";
import AppConfig from "../../config/AppConfig";
import Cookie from "../../utils/cookie";

function DetailCompany() {
    const location = useLocation();
    const navigate = useNavigate();
    const company  = location.state;

    const getToken = () => localStorage.getItem("token") || Cookie.get("token");

    const handleDelete = async () => {
        if (!window.confirm(`Are you sure you want to delete: ${company.name}?`)) return;

        try {
            const res = await fetch(`${AppConfig.apiUrl}/companies/${company.id}`, {
                method: "DELETE",
                headers: {
                    "Accept":        "application/json",
                    "Authorization": `Bearer ${getToken()}`
                }
            });

            if (res.ok) {
                alert("Company deleted successfully.");
                navigate("/company/manage");
            } else {
                alert("Failed to delete company.");
            }
        } catch (err) {
            console.error("Delete error:", err);
        }
    };

    if (!company) {
        return (
            <Card title="Company Details">
                <p className="text-muted">No company data found.</p>
                <NavLink className="btn btn-secondary" to="/company/manage">Back to List</NavLink>
            </Card>
        );
    }

    return (
        <>
            <div className="d-flex justify-content-between align-items-center mb-3">
                <NavLink className="btn btn-success" to="/company/manage">
                    <i className="fa fa-arrow-left"></i> Back to List
                </NavLink>
                <div className="btn-group">
                    <button className="btn btn-primary" onClick={() => navigate("/company/edit", { state: company })}>
                        <i className="fa fa-edit"></i> Edit
                    </button>
                    <button className="btn btn-danger" onClick={handleDelete}>
                        <i className="fa fa-trash"></i> Delete
                    </button>
                </div>
            </div>

            <Card title="Company Details">
                <div className="row">

                    {/* Logo Column */}
                    <div className="col-md-3 text-center border-end pb-3 pb-md-0">
                        <img
                            src={`${AppConfig.baseUrl}/img/companies/${company.logo}`}
                            alt={company.name}
                            className="img-thumbnail mb-3"
                            style={{ width: "150px", height: "150px", objectFit: "cover" }}
                            onError={e => e.target.src = "https://placehold.co/150x150?text=Logo"}
                        />
                        <div>
                            <span className={`badge fs-6 ${company.inactive ? "bg-secondary" : "bg-success"}`}>
                                {company.inactive ? "Inactive" : "Active"}
                            </span>
                        </div>
                    </div>

                    {/* Info Column */}
                    <div className="col-md-9">
                        <table className="table table-borderless">
                            <tbody>
                                <tr>
                                    <th style={{ width: "160px" }} className="text-muted fw-normal">ID</th>
                                    <td>{company.id}</td>
                                </tr>
                                <tr>
                                    <th className="text-muted fw-normal">Company Name</th>
                                    <td>{company.name}</td>
                                </tr>
                                <tr>
                                    <th className="text-muted fw-normal">Mobile</th>
                                    <td>{company.mobile || <span className="text-muted">—</span>}</td>
                                </tr>
                                <tr>
                                    <th className="text-muted fw-normal">Email</th>
                                    <td>{company.email || <span className="text-muted">—</span>}</td>
                                </tr>
                                <tr>
                                    <th className="text-muted fw-normal">Website</th>
                                    <td>{company.website || <span className="text-muted">—</span>}</td>
                                </tr>
                                <tr>
                                    <th className="text-muted fw-normal">BIN</th>
                                    <td>{company.bin || <span className="text-muted">—</span>}</td>
                                </tr>
                                <tr>
                                    <th className="text-muted fw-normal">City</th>
                                    <td>{company.city || <span className="text-muted">—</span>}</td>
                                </tr>
                                <tr>
                                    <th className="text-muted fw-normal">Area</th>
                                    <td>{company.area || <span className="text-muted">—</span>}</td>
                                </tr>
                                <tr>
                                    <th className="text-muted fw-normal">Street Address</th>
                                    <td>{company.street_address || <span className="text-muted">—</span>}</td>
                                </tr>
                                <tr>
                                    <th className="text-muted fw-normal">Post Code</th>
                                    <td>{company.post_code || <span className="text-muted">—</span>}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                </div>
            </Card>
        </>
    );
}

export default DetailCompany;
