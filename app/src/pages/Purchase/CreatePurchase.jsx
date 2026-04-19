import React, { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import AppConfig from "../../config/AppConfig";
import InvoiceTemplate from "../../components/InvoiceTemplate";

const CreatePurchase = () => {
  const navigate = useNavigate();
  const [suppliers, setSuppliers] = useState([]);
  const [products, setProducts] = useState([]);
  const [selectedSupplier, setSelectedSupplier] = useState(null);
  const [cartItems, setCartItems] = useState([]);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedProductId, setSelectedProductId] = useState('');
  const [qty, setQty] = useState(1);
  const [price, setPrice] = useState('');
  const [discount, setDiscount] = useState(0);

  const taxPercent = 3;
  const subtotal    = cartItems.reduce((sum, item) => sum + item.subtotal, 0);
  const taxAmount   = (subtotal * (taxPercent / 100));
  const totalAmount = (subtotal + taxAmount) - Number(discount);

  const token   = localStorage.getItem('token');
  const headers = {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    'Authorization': `Bearer ${token}`
  };

  useEffect(() => {
    fetch(`${AppConfig.apiUrl}/suppliers`, { headers })
      .then(res => res.json())
      .then(data => { if (data && data.suppliers) setSuppliers(data.suppliers); })
      .catch(err => console.error("Fetch suppliers error:", err));

    fetch(`${AppConfig.apiUrl}/products`, { headers })
      .then(res => res.json())
      .then(data => setProducts(data.products || data))
      .catch(err => console.error("Fetch products error:", err));
  }, []);

  const handleProductChange = (productId) => {
    setSelectedProductId(productId);
    const prod = products.find(p => p.id == productId);
    if (prod) setPrice(prod.offer_price || prod.price || 0);
  };

  const addToCart = () => {
    const prod = products.find(p => p.id == selectedProductId);
    if (!prod || !qty || !price) return;
    setCartItems([...cartItems, {
      product_id:   selectedProductId,
      name:         prod.name,
      qty:          parseFloat(qty),
      price:        parseFloat(price),
      discount:     0,
      warehouse_id: 1,
      subtotal:     qty * price
    }]);
    setSelectedProductId('');
    setQty(1);
    setPrice('');
  };

  const removeItem = (index) => {
    setCartItems(cartItems.filter((_, i) => i !== index));
  };

  const handleSave = (shouldPrint) => {
    if (!selectedSupplier) { alert("Please select a supplier first!"); return; }
    if (cartItems.length === 0) { alert("Your cart is empty!"); return; }

    const payload = {
      supplier_id:      selectedSupplier.id,
      purchase_date:    date,
      delivery_date:    date,
      shipping_address: selectedSupplier.address || "N/A",
      purchase_total:   totalAmount,
      discount:         discount,
      vat:              taxAmount,
      remark:           "Generated from Web UI",
      products:         cartItems
    };

    fetch(`${AppConfig.apiUrl}/purchases`, {
      method: 'POST',
      headers,
      body: JSON.stringify(payload)
    })
      .then(res => res.json())
      .then(data => {
        if (data.status === "success") {
          alert("Purchase Saved Successfully!");
          if (shouldPrint) window.print();
          navigate("/purchase/manage");
        } else {
          alert("Error saving purchase: " + JSON.stringify(data));
        }
      })
      .catch(err => console.error("Save Error:", err));
  };

  return (
    <div className="py-4 bg-light min-vh-100">
      <div className="container" style={{ maxWidth: '100%' }}>
        <div className="card mb-3 shadow-sm border-0 border-start border-success border-4 no-print">
          <div className="card-body py-2 d-flex justify-content-between align-items-center">
            <h5 className="mb-0 text-dark fw-bold text-uppercase">Create Purchase</h5>
            <button className="btn btn-sm btn-outline-success rounded-pill" onClick={() => navigate(-1)}>Back</button>
          </div>
        </div>

        <InvoiceTemplate
          type="Purchase INVOICE"
          entityLabel="Supplier"
          entityData={selectedSupplier}
          entitiesList={suppliers}
          onEntityChange={(id) => setSelectedSupplier(suppliers.find(s => s.id == id))}
          invoiceNumber="INV-Auto"
          date={date}
          setDate={setDate}
          items={cartItems}
          onRemoveItem={removeItem}
          taxPercent={taxPercent}
          discount={discount}
          productsList={products}
          selectedProduct={selectedProductId}
          setSelectedProduct={handleProductChange}
          qty={qty} setQty={setQty}
          price={price} setPrice={setPrice}
          onAddItem={addToCart}
        />

        <div className="d-flex justify-content-center gap-3 mt-4 no-print pb-5">
          <button className="btn text-white px-5 rounded-pill shadow"
            style={{ backgroundColor: '#e96d2b', fontWeight: '600' }}
            onClick={() => handleSave(false)}>SAVE INVOICE</button>
          <button className="btn text-white px-5 rounded-pill shadow"
            style={{ backgroundColor: '#1d4d20', fontWeight: '600' }}
            onClick={() => handleSave(true)}>SAVE & PRINT</button>
        </div>
      </div>
    </div>
  );
};

export default CreatePurchase;