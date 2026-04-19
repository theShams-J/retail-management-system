import { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import AppConfig from "../../config/AppConfig";
import Cookie from "../../utils/cookie";
import Card from "../../components/Card";
import Pagination from "../../components/Pagination";
import Search from "../../components/Search";

function Products() {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(5);
  const [lastPage, setLastPage] = useState(1);
  const [searchKeyword, setSearchKeyword] = useState("");
  const navigate = useNavigate();

  // Base URL for Laravel Storage (usually http://localhost/.../storage)
  // Ensure this is defined in your AppConfig.js
  const storageUrl = AppConfig.baseStorageUrl || `${AppConfig.baseUrl}/storage`;

  useEffect(() => {
    if (searchKeyword.trim()) {
      fetchSearchProducts();
    } else {
      fetchProducts();
    }
  }, [page, searchKeyword, perPage]);

  const getToken = () => localStorage.getItem('token') || Cookie.get("token");

  const fetchProducts = async () => {
    try {
      const res = await fetch(`${AppConfig.apiUrl}/products?page=${page}&perpage=${perPage}`, {
        headers: {
          "Accept": "application/json",
          "Authorization": `Bearer ${getToken()}`
        },
      });
      const data = await res.json();
      setProducts(data.products || []);
      setLastPage(Math.ceil(data.total_records / perPage) || 1);
    } catch (err) {
      console.error("Error:", err.message);
    }
  };

  const fetchSearchProducts = async () => {
    try {
      const res = await fetch(`${AppConfig.apiUrl}/products/search?q=${searchKeyword}`, {
        headers: {
          "Accept": "application/json",
          "Authorization": `Bearer ${getToken()}`
        },
      });
      const data = await res.json();
      setProducts(data.products || []);
      setLastPage(1);
    } catch (err) {
      console.error("Error:", err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;

    try {
      const res = await fetch(`${AppConfig.apiUrl}/products/${id}`, {
        method: "DELETE",
        headers: {
          "Accept": "application/json",
          "Authorization": `Bearer ${getToken()}`
        },
      });
      if (res.ok) {
        setProducts(products.filter(p => p.id !== id));
      }
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  const handleSearch = (e) => {
    setSearchKeyword(e.target.value);
    setPage(1);
  };

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <NavLink className="btn btn-primary" to="/product/create">New Product</NavLink>
      </div>

      <Card title="Manage Products">
        <div className="row mb-3">
          <div className="col-md-4 offset-md-8">
            <Search
              name="search"
              placeholder="Search by name..."
              onChange={handleSearch}
            />
          </div>
        </div>

        <table className="table table-hover">
          <thead className="table-light">
            <tr>
              <th>ID</th>
              <th>Photo</th>
              <th>Name</th>
              <th>Price</th>
              <th className="text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {products.map((product) => (
              <tr key={product.id} className="align-middle">
                <td>{product.id}</td>
                <td>
                  {product.photo ? (
                    <img 
                      width="50" 
                      height="50"
                      style={{ objectFit: 'cover' }}
                      className="rounded border"
                      /* This builds: http://localhost/.../public/img/products/3.jpeg */
                      src={`${AppConfig.baseUrl}/${product.photo}`} 
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://placehold.co/50x50?text=No+File';
                      }}
                    />
                  ) : (
                    <div style={{ width: '50px', height: '50px', background: '#eee', borderRadius: '4px' }} />
                  )}
                </td>
                <td><strong>{product.name}</strong></td>
                <td>${Number(product.offer_price).toFixed(2)}</td>
                <td className="text-center">
                  <div className="btn-group">
                    <button
                      onClick={() => navigate("/product/edit", { state: product })}
                      className="btn btn-sm btn-outline-primary"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(product.id)}
                      className="btn btn-sm btn-outline-danger"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {products.length === 0 && (
          <div className="text-center p-5 text-muted">No products available.</div>
        )}

        <Pagination
          page={page}
          lastPage={lastPage}
          onPageChange={(p) => setPage(p)}
        />
      </Card>
    </>
  );
}

export default Products;