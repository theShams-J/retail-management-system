import { useState, useEffect } from "react";
import { NavLink, useNavigate } from 'react-router-dom';
import AppConfig from '../../config/AppConfig';
import Cookie from '../../utils/cookie';
import Card from "../../components/Card";
import Pagination from "../../components/Pagination";
import Search from "../../components/Search";

function ManageCustomer() {
  const [customers, setCustomers] = useState([]);
  const navigate = useNavigate();

  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(5);
  const [lastPage, setLastPage] = useState(1);
  const [searchKeyword, setSearchKeyword] = useState("");

  // FIX: Removed 'customers' from dependency array to prevent infinite loop
  useEffect(() => {
    if (searchKeyword.trim()) {
      fetchSearchCustomers();
    } else {
      fetchCustomers();
    }
  }, [page, searchKeyword, perPage]); 

  const getToken = () => localStorage.getItem('token') || Cookie.get("token");

  const fetchCustomers = async () => {
    try {
        // 1. Change to plural 'customers'
        // 2. Change 'pagination' to 'paginate'
        // 3. Use GET method and pass page/perpage in the URL
        const res = await fetch(`${AppConfig.apiUrl}/customers/paginate?page=${page}&perpage=${perPage}`, {
            method: "GET", // Matches Laravel Controller
            headers: {
                "Accept": "application/json",
                "Authorization": `Bearer ${getToken()}`
            }
        });

        if (!res.ok) throw new Error('Failed to fetch customers');

        const data = await res.json();
        // Laravel's paginate returns 'customers' and 'total_records' based on your controller
        setCustomers(data.customers || []);
        setLastPage(Math.ceil(data.total_records / perPage) || 1);

    } catch (err) {
        console.error('Error:', err.message);
    }
};

  const fetchSearchCustomers = async () => {
    try {
      const res = await fetch(`${AppConfig.apiUrl}/customers/search`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
          "Authorization": `Bearer ${getToken()}`
        },
        body: JSON.stringify({ "name": searchKeyword })
      });

      const data = await res.json();
      if (res.ok) {
        setCustomers(data.customers || []);
        setLastPage(1); // Search usually returns a single list without pagination
      }
    } catch (err) {
      console.error('Error:', err.message);
    }
  };

  const handleSearch = (e) => {
    setSearchKeyword(e.target.value);
    setPage(1); 
  };

  // Logic for direct deletion (instead of navigating to a delete page)
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this customer?")) return;
    try {
      const res = await fetch(`${AppConfig.apiUrl}/customers/${id}`, {
        method: "DELETE",
        headers: { "Authorization": `Bearer ${getToken()}` }
      });
      if (res.ok) setCustomers(customers.filter(c => c.id !== id));
    } catch (err) { console.error(err); }
  };

  return (
    <>
      <NavLink className="btn btn-primary mb-2" to="/customer/create">New Customer</NavLink>
      <Card title="Manage Customer">
        <div className="row mb-3">
          <div className="col-md-4 offset-md-8">
            <Search name="search" placeholder="Search by name..." onChange={handleSearch} />
          </div>
        </div>
        <table className="table table-hover align-middle">
          <thead className="table-light">
            <tr>
              <th>Id</th>
              <th>Photo</th>
              <th>Name</th>
              <th>Address</th>
              <th>Email</th>
              <th className="text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {customers.map(customer => (
              <tr key={customer.id}>
                <td>{customer.id}</td>
                <td>
                  <img 
                      /* This builds: http://localhost/.../public/img/customers/john-doe-123.jpg */
                      src={`${AppConfig.baseUrl}/img/customers/${customer.photo}`} 
                      width="60" 
                      height="60"
                      className="rounded border"
                      style={{ objectFit: 'cover' }}
                      onError={(e) => {
                        e.target.onerror = null; 
                        e.target.src = 'https://placehold.co/60x60?text=Error';
                      }}
                    />
                </td>
                <td><strong>{customer.name}</strong></td>
                <td>{customer.address}</td>
                <td>{customer.email}</td>
                <td className="text-center">
                  <div className="btn-group">
                    <button onClick={() => navigate('/customer/detail', { state: customer })} className="btn btn-sm btn-outline-success">View</button>
                    <button onClick={() => navigate("/customer/edit", { state: customer })} className="btn btn-sm btn-outline-primary">Edit</button>
                    <button onClick={() => handleDelete(customer.id)} className="btn btn-sm btn-outline-danger">Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {customers.length === 0 && <div className="text-center p-4">No customers found.</div>}
        <Pagination page={page} lastPage={lastPage} onPageChange={(p) => setPage(p)} />
      </Card>
    </>
  );
}

export default ManageCustomer;