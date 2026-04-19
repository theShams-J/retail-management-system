import { useState, useEffect } from "react";
import { NavLink, useNavigate } from 'react-router-dom';
import AppConfig from '../../config/AppConfig';
import Cookie from '../../utils/cookie';
import Card from "../../components/Card";
import Pagination from "../../components/Pagination";
import Search from "../../components/Search";

function Suppliers() {
    const [suppliers, setSuppliers] = useState([]);
    const navigate = useNavigate();

    const [page, setPage] = useState(1);
    const [perPage, setPerPage] = useState(5);
    const [lastPage, setLastPage] = useState(1);
    const [searchKeyword, setSearchKeyword] = useState("");

    const getToken = () => localStorage.getItem('token') || Cookie.get("token");

    useEffect(() => {
        if (searchKeyword.trim()) {
            fetchSearchSuppliers();
        } else {
            fetchSuppliers();
        }
        // REMOVED 'suppliers' from dependency to prevent infinite loop
    }, [page, searchKeyword]); 

    const fetchSuppliers = async () => {
        try {
            // Updated to GET and plural 'suppliers' to match Laravel standards
            const res = await fetch(`${AppConfig.apiUrl}/suppliers/paginate?page=${page}&perpage=${perPage}`, {
                method: "GET",
                headers: {
                    "Accept": "application/json",
                    "Authorization": `Bearer ${getToken()}`
                }
            });

            const data = await res.json();
            if (res.ok) {
                setSuppliers(data.suppliers || []);
                setLastPage(Math.ceil(data.total_records / perPage) || 1);
            }
        } catch (err) {
            console.error('Error:', err.message);
        }
    };

    const handleDelete = async (id, name) => {
    // 1. Confirm with the user
    if (window.confirm(`Are you sure you want to delete ${name}?`)) {
        try {
            const res = await fetch(`${AppConfig.apiUrl}/suppliers/${id}`, {
                method: "DELETE",
                headers: {
                    "Accept": "application/json",
                    "Authorization": `Bearer ${getToken()}`
                }
            });

            if (res.ok) {
                // 2. Update the UI state locally so the row disappears immediately
                setSuppliers(suppliers.filter(supplier => supplier.id !== id));
                alert("Supplier deleted successfully!");
            } else {
                const data = await res.json();
                alert(data.message || "Delete failed.");
            }
        } catch (error) {
            console.error("Delete error:", error);
            alert("An error occurred while deleting.");
        }
    }
};

    const fetchSearchSuppliers = async () => {
        try {
            const res = await fetch(`${AppConfig.apiUrl}/suppliers/search?q=${searchKeyword}`, {
                method: "GET",
                headers: {
                    "Accept": "application/json",
                    "Authorization": `Bearer ${getToken()}`
                }
            });

            const data = await res.json();
            if (res.ok) {
                setSuppliers(data.suppliers || []);
                setLastPage(1);
            }
        } catch (err) {
            console.error('Error:', err.message);
        }
    };

    const handleSearch = (e) => {
        setSearchKeyword(e.target.value);
        setPage(1);
    }
    

    return (
        <>
            <NavLink className="btn btn-primary mb-2" to="/supplier/create">New Supplier</NavLink>
            <Card title="Manage Supplier">
                <div className="row mb-3">
                    <div className="col-3 offset-9">
                        <Search name="search" placeholder="Search..." onChange={handleSearch} />
                    </div>
                </div>
                <table className="table table-hover align-middle">
                    <thead>
                        <tr>
                            <th>Id</th>
                            <th>Photo</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Mobile</th>
                            <th className="text-center">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {suppliers.map(supplier => (
                            <tr key={supplier.id}>
                                <td>{supplier.id}</td>
                                <td>
                                    <img 
                                        /* Path matches our new storage logic */
                                        src={`${AppConfig.baseUrl}/img/suppliers/${supplier.photo}`} 
                                        width="50" 
                                        height="50"
                                        className="rounded border"
                                        style={{objectFit: 'cover'}}
                                        onError={(e) => e.target.src = "https://placehold.co/50x50?text=No+Img"}
                                        alt={supplier.name}
                                    />
                                </td>
                                <td><strong>{supplier.name}</strong></td>
                                <td>{supplier.email}</td>
                                <td>{supplier.mobile}</td>
                                <td className="text-center">
                                    <div className="btn-group">
                                        <button onClick={() => navigate('/supplier/detail', { state: supplier })} className="btn btn-sm btn-outline-success">View</button>
                                        <button onClick={() => navigate("/supplier/edit", { state: supplier })} className="btn btn-sm btn-outline-primary">Edit</button>
                                        <button onClick={() => handleDelete(supplier.id, supplier.name)} className="btn btn-sm btn-outline-danger"title="Delete">delete</button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <Pagination page={page} lastPage={lastPage} onPageChange={(p) => setPage(p)} />
            </Card>
        </>
    )
}

export default Suppliers;