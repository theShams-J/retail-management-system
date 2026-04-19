import React, { useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import Card from "../../components/Card";
import AppConfig from '../../config/AppConfig';

function DeleteProduct(){

    const location = useLocation();
    const navigate = useNavigate();
    const product = location.state;

    // const [form, setForm] = useState({
    //     id: product?.id || '',
    //     name: product?.name || ''
    //   });

    const deleteProduct = async (id) => {
      try {
        const res = await fetch(`${AppConfig.apiUrl}/product/delete`,{
          method:"DELETE",
          headers:{
             "Content-Type":"application/json",
             "Accept":"application/json"
          },
          body:JSON.stringify({id:id})
        });

        if (!res.ok) {
          throw new Error('Failed to fetch users');
        }
        const data = await res.json();
        console.log(data);

      } catch (err) {
        console.error('Error:', err.message);
      }
  };

   const handleDelete=(id)=>{
    if(confirm("Are you sure?")){
      deleteProduct(id);
      navigate('/product');
    }    
   }

    
    return(
        <>
        <Card title="Product Details">
         <NavLink className="btn btn-success" to="/product">Back</NavLink>
       
        <div>
            ID: {product.id}
        </div>
        <div>
            Name: {product.name}
        </div>
        <div>
            <img src={`${AppConfig.baseUrl}/img/${product.photo}`} width="300" />
        </div>
         <button className="btn btn-danger" onClick={() => handleDelete(product.id)}>Delete</button>
        </Card>
        </>
    )
};

export default DeleteProduct;