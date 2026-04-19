import React from 'react'
import { NavLink } from 'react-router-dom'
import AppConfig from '../config/AppConfig';

const Sidebar = () => {
  return (
    <>
      <nav className="navbar navbar-light navbar-vertical navbar-expand-xl">
        <div className="d-flex align-items-center">
          <div className="toggle-icon-wrapper">
            <button className="btn navbar-toggler-humburger-icon navbar-vertical-toggle" data-bs-toggle="tooltip" data-bs-placement="left" title="Toggle Navigation">
              <span className="navbar-toggle-icon"><span className="toggle-line" /></span>
            </button>
          </div>
          <a className="navbar-brand" href="index.html">
            <div className="d-flex align-items-center py-3">
              <img className="me-2" src={`${AppConfig.fileUrl}/img/${AppConfig.logo}`} width={40} />
              <span className="font-sans-serif text-success">{AppConfig.appName}</span>
            </div>
          </a>
        </div>

        <div className="collapse navbar-collapse" id="navbarVerticalCollapse">
          <div className="navbar-vertical-content scrollbar">
            <ul className="navbar-nav flex-column mb-3" id="navbarVerticalNav">

              {/* Dashboard — direct link, no dropdown */}
              <li className="nav-item">
                <NavLink className="nav-link" to="/home">
                  <div className="d-flex align-items-center">
                    <span className="nav-link-icon"><span className="fas fa-tachometer-alt" /></span>
                    <span className="nav-link-text ps-1">Dashboard</span>
                  </div>
                </NavLink>
              </li>

              {/* Sales */}
              <li className="nav-item">
                <a className="nav-link dropdown-indicator" href="#sales" role="button" data-bs-toggle="collapse" aria-expanded="false" aria-controls="sales">
                  <div className="d-flex align-items-center">
                    <span className="nav-link-icon"><span className="fas fa-shopping-cart" /></span>
                    <span className="nav-link-text ps-1">Sales</span>
                  </div>
                </a>
                <ul className="nav collapse" id="sales">
                  <li className="nav-item">
                    <NavLink className="nav-link" to="/order/create">
                      <div className="d-flex align-items-center"><span className="nav-link-text ps-1">Create Order</span></div>
                    </NavLink>
                  </li>
                  <li className="nav-item">
                    <NavLink className="nav-link" to="/order/manage">
                      <div className="d-flex align-items-center"><span className="nav-link-text ps-1">Manage Orders</span></div>
                    </NavLink>
                  </li>
                </ul>
              </li>

              {/* Purchase */}
              <li className="nav-item">
                <a className="nav-link dropdown-indicator" href="#purchase" role="button" data-bs-toggle="collapse" aria-expanded="false" aria-controls="purchase">
                  <div className="d-flex align-items-center">
                    <span className="nav-link-icon"><span className="fas fa-file-invoice" /></span>
                    <span className="nav-link-text ps-1">Purchase</span>
                  </div>
                </a>
                <ul className="nav collapse" id="purchase">
                  <li className="nav-item">
                    <NavLink className="nav-link" to="/purchase/create">
                      <div className="d-flex align-items-center"><span className="nav-link-text ps-1">Create Purchase</span></div>
                    </NavLink>
                  </li>
                  <li className="nav-item">
                    <NavLink className="nav-link" to="/purchase/manage">
                      <div className="d-flex align-items-center"><span className="nav-link-text ps-1">Manage Purchases</span></div>
                    </NavLink>
                  </li>
                </ul>
              </li>

              {/* Stock */}
              <li className="nav-item">
                <a className="nav-link dropdown-indicator" href="#stock" role="button" data-bs-toggle="collapse" aria-expanded="false" aria-controls="stock">
                  <div className="d-flex align-items-center">
                    <span className="nav-link-icon"><span className="fas fa-boxes" /></span>
                    <span className="nav-link-text ps-1">Stock</span>
                  </div>
                </a>
                <ul className="nav collapse" id="stock">
                  <li className="nav-item">
                    <NavLink className="nav-link" to="/stock/create">
                      <div className="d-flex align-items-center"><span className="nav-link-text ps-1">Create Stock</span></div>
                    </NavLink>
                  </li>
                  <li className="nav-item">
                    <NavLink className="nav-link" to="/stock/manage">
                      <div className="d-flex align-items-center"><span className="nav-link-text ps-1">Manage Stock</span></div>
                    </NavLink>
                  </li>
                </ul>
              </li>

              {/* Inventory */}
              <li className="nav-item">
                <a className="nav-link dropdown-indicator" href="#inventory" role="button" data-bs-toggle="collapse" aria-expanded="false" aria-controls="inventory">
                  <div className="d-flex align-items-center">
                    <span className="nav-link-icon"><span className="fas fa-warehouse" /></span>
                    <span className="nav-link-text ps-1">Inventory</span>
                  </div>
                </a>
                <ul className="nav collapse" id="inventory">
                  <li className="nav-item">
                    <NavLink className="nav-link" to="/product/create">
                      <div className="d-flex align-items-center"><span className="nav-link-text ps-1">Create Product</span></div>
                    </NavLink>
                  </li>
                  <li className="nav-item">
                    <NavLink className="nav-link" to="/product">
                      <div className="d-flex align-items-center"><span className="nav-link-text ps-1">Manage Products</span></div>
                    </NavLink>
                  </li>
                  <li className="nav-item">
                    <NavLink className="nav-link" to="/category/create">
                      <div className="d-flex align-items-center"><span className="nav-link-text ps-1">Create Category</span></div>
                    </NavLink>
                  </li>
                  <li className="nav-item">
                    <NavLink className="nav-link" to="/category/manage">
                      <div className="d-flex align-items-center"><span className="nav-link-text ps-1">Manage Categories</span></div>
                    </NavLink>
                  </li>
                </ul>
              </li>

              {/* Accounts */}
              <li className="nav-item">
                <a className="nav-link dropdown-indicator" href="#accounts" role="button" data-bs-toggle="collapse" aria-expanded="false" aria-controls="accounts">
                  <div className="d-flex align-items-center">
                    <span className="nav-link-icon"><span className="fas fa-wallet" /></span>
                    <span className="nav-link-text ps-1">Accounts</span>
                  </div>
                </a>
                <ul className="nav collapse" id="accounts">
                  <li className="nav-item">
                    <NavLink className="nav-link" to="/accounts/create-mr">
                      <div className="d-flex align-items-center"><span className="nav-link-text ps-1">Create MR</span></div>
                    </NavLink>
                  </li>
                  <li className="nav-item">
                    <NavLink className="nav-link" to="/accounts/manage-mr">
                      <div className="d-flex align-items-center"><span className="nav-link-text ps-1">Manage MR</span></div>
                    </NavLink>
                  </li>
                  {/* <li className="nav-item">
                    <NavLink className="nav-link" to="/accounts/create-invoice">
                      <div className="d-flex align-items-center"><span className="nav-link-text ps-1">Create Invoice</span></div>
                    </NavLink>
                  </li>
                  <li className="nav-item">
                    <NavLink className="nav-link" to="/accounts/manage-invoice">
                      <div className="d-flex align-items-center"><span className="nav-link-text ps-1">Manage Invoice</span></div>
                    </NavLink>
                  </li> */}
                </ul>
              </li>

              {/* Customer */}
              <li className="nav-item">
                <a className="nav-link dropdown-indicator" href="#customer" role="button" data-bs-toggle="collapse" aria-expanded="false" aria-controls="customer">
                  <div className="d-flex align-items-center">
                    <span className="nav-link-icon"><span className="fas fa-users" /></span>
                    <span className="nav-link-text ps-1">Customer</span>
                  </div>
                </a>
                <ul className="nav collapse" id="customer">
                  <li className="nav-item">
                    <NavLink className="nav-link" to="/customer/create">
                      <div className="d-flex align-items-center"><span className="nav-link-text ps-1">Create</span></div>
                    </NavLink>
                  </li>
                  <li className="nav-item">
                    <NavLink className="nav-link" to="/customer/manage">
                      <div className="d-flex align-items-center"><span className="nav-link-text ps-1">Manage</span></div>
                    </NavLink>
                  </li>
                </ul>
              </li>

              {/* Supplier */}
              <li className="nav-item">
                <a className="nav-link dropdown-indicator" href="#supplier" role="button" data-bs-toggle="collapse" aria-expanded="false" aria-controls="supplier">
                  <div className="d-flex align-items-center">
                    <span className="nav-link-icon"><span className="fas fa-truck" /></span>
                    <span className="nav-link-text ps-1">Supplier</span>
                  </div>
                </a>
                <ul className="nav collapse" id="supplier">
                  <li className="nav-item">
                    <NavLink className="nav-link" to="/supplier/create">
                      <div className="d-flex align-items-center"><span className="nav-link-text ps-1">Create</span></div>
                    </NavLink>
                  </li>
                  <li className="nav-item">
                    <NavLink className="nav-link" to="/supplier/manage">
                      <div className="d-flex align-items-center"><span className="nav-link-text ps-1">Manage</span></div>
                    </NavLink>
                  </li>
                </ul>
              </li>

              {/* System */}
              <li className="nav-item">
                <a className="nav-link dropdown-indicator" href="#system" role="button" data-bs-toggle="collapse" aria-expanded="false" aria-controls="system">
                  <div className="d-flex align-items-center">
                    <span className="nav-link-icon"><span className="fas fa-cogs" /></span>
                    <span className="nav-link-text ps-1">System</span>
                  </div>
                </a>
                <ul className="nav collapse" id="system">
                  <li className="nav-item">
                    <NavLink className="nav-link" to="/user/create">
                      <div className="d-flex align-items-center"><span className="nav-link-text ps-1">Create User</span></div>
                    </NavLink>
                  </li>
                  <li className="nav-item">
                    <NavLink className="nav-link" to="/user/manage">
                      <div className="d-flex align-items-center"><span className="nav-link-text ps-1">Manage Users</span></div>
                    </NavLink>
                  </li>
                </ul>
              </li>

              {/* Company */}
              <li className="nav-item">
                <a className="nav-link dropdown-indicator" href="#company" role="button" data-bs-toggle="collapse" aria-expanded="false" aria-controls="company">
                  <div className="d-flex align-items-center">
                    <span className="nav-link-icon"><span className="fas fa-building" /></span>
                    <span className="nav-link-text ps-1">Company</span>
                  </div>
                </a>
                <ul className="nav collapse" id="company">
                  <li className="nav-item">
                    <NavLink className="nav-link" to="/company/create">
                      <div className="d-flex align-items-center"><span className="nav-link-text ps-1">Create</span></div>
                    </NavLink>
                  </li>
                  <li className="nav-item">
                    <NavLink className="nav-link" to="/company/manage">
                      <div className="d-flex align-items-center"><span className="nav-link-text ps-1">Manage</span></div>
                    </NavLink>
                  </li>
                </ul>
              </li>

            </ul>
          </div>
        </div>
      </nav>
    </>
  )
}

export default Sidebar