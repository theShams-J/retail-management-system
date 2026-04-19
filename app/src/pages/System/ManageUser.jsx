import { useState, useEffect } from "react";
import { NavLink, useNavigate } from 'react-router-dom';
import AppConfig from '../../config/AppConfig';
import Cookie from '../../utils/cookie';
import Card from "../../components/Card";
import Pagination from "../../components/Pagination";
import Search from "../../components/Search";

function Users() {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(5);
  const [lastPage, setLastPage] = useState(1);
  const [searchKeyword, setSearchKeyword] = useState("");

  // Optimized Token Retrieval
  const getToken = () => {
    return Cookie.get("token") || localStorage.getItem('token');
  };

  useEffect(() => {
    if (searchKeyword) {
      fetchSearchUsers();
    } else {
      fetchUsers();
    }
  }, [page, searchKeyword]);

  const fetchUsers = async () => {
    const token = getToken();

    if (!token) {
      console.error("Token missing, please login.");
      return;
    }

    try {
      const res = await fetch(`${AppConfig.apiUrl}/users/paginate?page=${page}&perpage=${perPage}`, {
        method: "GET",
        headers: {
          "Accept": "application/json",
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        }
      });

      if (res.status === 401) {
        alert("Session expired. Please login again.");
        navigate("/login");
        return;
      }

      if (!res.ok) throw new Error('Failed to fetch');

      const data = await res.json();

      // Mapping data based on your Laravel Controller response
      setUsers(data.users || []);
      setLastPage(Math.ceil(data.total_records / perPage));

    } catch (err) {
      console.error('Fetch Error:', err.message);
    }
  };

  const fetchSearchUsers = async () => {
    const token = getToken();
    try {
      const res = await fetch(`${AppConfig.apiUrl}/users/search?q=${searchKeyword}`, {
        method: "GET",
        headers: {
          "Accept": "application/json",
          "Authorization": `Bearer ${token}`
        }
      });

      if (!res.ok) throw new Error('Search failed');

      const data = await res.json();
      setUsers(data.users || []);
      setLastPage(1);
    } catch (err) {
      console.error('Search Error:', err.message);
    }
  };

  const handleSearch = (e) => {
    setSearchKeyword(e.target.value);
    setPage(1);
  };

  const handleDelete = async (id, name) => {
    if (window.confirm(`Are you sure you want to delete user: ${name}?`)) {
      try {
        const res = await fetch(`${AppConfig.apiUrl}/users/${id}`, {
          method: "DELETE",
          headers: {
            "Accept": "application/json",
            "Authorization": `Bearer ${getToken()}`
          }
        });

        if (res.ok) {
          // Update UI immediately
          setUsers(users.filter(user => user.id !== id));
        } else {
          alert("Delete failed.");
        }
      } catch (err) {
        console.error("Delete Error:", err);
      }
    }
  };

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <NavLink className="btn btn-success" to="/user/create">
          <i className="fa fa-plus"></i> New User
        </NavLink>
      </div>

      <Card title="Manage User">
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
                <th>Photo</th>
                <th>Name / Username</th>
                <th>Email</th>
                <th>Role</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users && users.length > 0 ? (
                users.map(user => (
                  <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>
                      <img
                        src={`${AppConfig.baseUrl}/img/users/${user.photo}`}
                        width="50" height="50" className="rounded-circle border"
                        style={{ objectFit: 'cover' }}
                        alt={user.name}
                        onError={(e) => e.target.src = "https://placehold.co/50x50?text=U"}
                      />
                    </td>
                    <td>
                      <div className="fw-bold">{user.full_name}</div>
                      <small className="text-muted">@{user.name}</small>
                    </td>
                    <td>{user.email}</td>
                    <td>
                      <span className={`badge ${user.role_id === 1 ? 'bg-danger' : 'bg-info'}`}>
                        {user.role?.name ?? 'Unknown'}
                      </span>
                    </td>
                    <td className="text-center">
                      <div className="btn-group">
                        <button onClick={() => navigate('/user/detail', { state: user })} className="btn btn-sm btn-outline-info" title="View">
                          <i className="fa fa-eye"></i>
                        </button>
                        <button onClick={() => navigate("/user/edit", { state: user })} className="btn btn-sm btn-outline-primary" title="Edit">
                          <i className="fa fa-edit"></i>
                        </button>
                        <button onClick={() => handleDelete(user.id, user.name)} className="btn btn-sm btn-outline-danger" title="Delete">
                          <i className="fa fa-trash"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan="6" className="text-center py-4">No users found.</td></tr>
              )}
            </tbody>
          </table>
        </div>

        <Pagination page={page} lastPage={lastPage} onPageChange={(p) => setPage(p)} />
      </Card>
    </>
  );
}

export default Users;