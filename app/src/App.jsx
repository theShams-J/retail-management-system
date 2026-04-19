import React from 'react'
import './index.css'
import Dashboard from './pages/Dashboard'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import MainLayout from './layout/MainLayout'
import NoPage from './pages/NoPage'
import Test from './pages/Test'

import OrderMaster from './pages/Sales/OrderMaster'
import CreateOrder from './pages/Sales/CreateOrder'
import ManageOrder from './pages/Sales/ManageOrder'

import PurchaseMaster from './pages/Purchase/PurchaseMaster'
import CreatePurchase from './pages/Purchase/CreatePurchase'
import ManagePurchase from './pages/Purchase/ManagePurchase'
import DetailPurchase from './pages/Purchase/DetailPurchase'

import StockMaster from './pages/Stock/StockMaster'
import CreateStock from './pages/Stock/CreateStock'
import ManageStock from './pages/Stock/ManageStock'

import AccountsMaster from './pages/Accounts/AccountsMaster'
import CreateMR from './pages/Accounts/CreateMR'
import DetailMR from './pages/Accounts/DetailMR'
import ManageMR from './pages/Accounts/ManageMR'
import ManageInvoice from './pages/Accounts/ManageInvoice'
import CreateInvoice from './pages/Accounts/CreateInvoice'


import About from './pages/Public/About'
import ProductMaster from './pages/Inventory/ProductMaster'
import CreateProduct from './pages/Inventory/CreateProduct'
import DetailProduct from './pages/Inventory/DetailProduct'
import EditProduct from './pages/Inventory/EditProduct'
import Login from './pages/Login'
import Logout from './pages/Logout'
import Order from './layout/Order'
import PrivateRoute from './PrivateRoute';
import ManageProduct from './pages/Inventory/ManageProduct'
import DeleteProduct from './pages/Inventory/DeleteProduct'
import CategoryMaster from './pages/Category/CategoryMaster'
import ManageCategory from './pages/Category/ManageCategory'
import CreateCategory from './pages/Category/CreateCategory'
import EditCategory from './pages/Category/EditCategory';

import CustomerMaster from './pages/Customer/CustomerMaster'
import CreateCustomer from './pages/Customer/CreateCustomer'
import ManageCustomer from './pages/Customer/ManageCustomer'
import EditCustomer from './pages/Customer/EditCustomer'

import SupplierMaster from './pages/Supplier/SupplierMaster'
import DetailSupplier from './pages/Supplier/DetailSupplier'
import CreateSupplier from './pages/Supplier/CreateSupplier'
import ManageSupplier from './pages/Supplier/ManageSupplier'

import UserMaster from './pages/System/UserMaster'
import CreateUser from './pages/System/CreateUser'
import DetailUser from './pages/System/DetailUser'
import ManageUser from './pages/System/ManageUser'
import CompanyMaster from './pages/Company/CompanyMaster'
import ManageCompany from './pages/Company/ManageCompany'
import CreateCompany from './pages/Company/CreateCompany'
import EditCompany from './pages/Company/EditCompany'
import DetailCompany from './pages/Company/DetailCompany'
import DeleteCompany from './pages/Company/DeleteCompany'
import DetailOrder from './pages/Sales/DetailOrder'
import DetailCustomer from './pages/Customer/DetailCustomer'
import EditSupplier from './pages/Supplier/EditSupplier'

import EditUser from './pages/System/EditUser'


const App = () => {


   return (

      <BrowserRouter  >  {/* basename="/projects/react/app" - uncomment when deploying */}
         <Routes>

            {/* Public */}
            <Route path='/' element={<Login />} />
            <Route path="logout" element={<Logout />} />
            <Route path="*" element={<NoPage />} />

            {/* Dashboard */}
            <Route path="/home" element={<PrivateRoute><MainLayout /></PrivateRoute>}>
               <Route index element={<Dashboard />} />
            </Route>

            {/* Product */}
            <Route path='/product' element={<PrivateRoute><ProductMaster /></PrivateRoute>}>
               <Route path='' element={<ManageProduct />} />
               <Route path='create' element={<CreateProduct />} />
               <Route path='detail' element={<DetailProduct />} />
               <Route path='edit' element={<EditProduct />} />
               <Route path='delete' element={<DeleteProduct />} />
            </Route>

            {/* Sale */}
            <Route path="/order" element={<PrivateRoute><OrderMaster /></PrivateRoute>}>
               <Route path="manage" element={<ManageOrder />} />
               <Route path="detail" element={<DetailOrder />} />
               <Route path="create" element={<CreateOrder desc="Description" />} />
            </Route>

            {/* Purchase */}
            <Route path="/purchase" element={<PrivateRoute><PurchaseMaster /></PrivateRoute>}>
               <Route path="manage" element={<ManagePurchase />} />
               <Route path="detail" element={<DetailPurchase />} />
               <Route path="create" element={<CreatePurchase desc="Description" />} />
            </Route>

            {/* Stock */}
            <Route path="/stock" element={<PrivateRoute><StockMaster /></PrivateRoute>}>
               <Route path="manage" element={<ManageStock />} />
               <Route path="create" element={<CreateStock desc="Description" />} />
            </Route>

            {/* Accounts */}
            <Route path="/accounts" element={<PrivateRoute><AccountsMaster /></PrivateRoute>}>
               <Route path="manage-mr" element={<ManageMR />} />
               <Route path="detail-mr" element={<DetailMR />} />
               <Route path="create-mr" element={<CreateMR desc="Description" />} />
               <Route path="manage-invoice" element={<ManageInvoice />} />
               <Route path="create-invoice" element={<CreateInvoice desc="Description" />} />
            </Route>

            {/* Category */}
            <Route path="/category" element={<PrivateRoute><CategoryMaster /></PrivateRoute>}>
               <Route path="manage" element={<ManageCategory />} />
               <Route path='edit' element={<EditCategory />} />
               <Route path="create" element={<CreateCategory desc="Description" />} />
            </Route>

            {/* Customer */}
            <Route path="/customer" element={<PrivateRoute><CustomerMaster /></PrivateRoute>}>
               <Route path="manage" element={<ManageCustomer />} />
               <Route path="detail" element={<DetailCustomer />} />
               <Route path="edit" element={<EditCustomer />} />
               <Route path="create" element={<CreateCustomer desc="Description" />} />
            </Route>

            {/* Supplier */}
            <Route path="/supplier" element={<PrivateRoute><SupplierMaster /></PrivateRoute>}>
               <Route path="manage" element={<ManageSupplier />} />
               <Route path="edit" element={<EditSupplier />} />
               <Route path="detail" element={<DetailSupplier />} />
               <Route path="create" element={<CreateSupplier desc="Description" />} />
            </Route>

            {/* System */}
            <Route path="/user" element={<PrivateRoute><UserMaster /></PrivateRoute>}>
               <Route path="manage" element={<ManageUser />} />
               <Route path="detail" element={<DetailUser />} />
               <Route path="edit" element={<EditUser />} />
               <Route path="create" element={<CreateUser />} />
               <Route path="create" element={<CreateUser desc="Description" />} />
            </Route>

            {/* Company */}
            <Route path="/company" element={<PrivateRoute><CompanyMaster /></PrivateRoute>}>
               <Route path="manage" element={<ManageCompany />} />
               <Route path="edit" element={<EditCompany />} />
               <Route path="detail" element={<DetailCompany />} />
               <Route path="delete" element={<DeleteCompany />} />
               <Route path="create" element={<CreateCompany desc="Description" />} />
            </Route>

         </Routes>
      </BrowserRouter>
   )
}

export default App