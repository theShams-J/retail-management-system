import React, { useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import Card from "../../components/Card";
import AppConfig from '../../config/AppConfig';

function DeleteCompany(){

    const location = useLocation();
    const navigate = useNavigate();
    const company = location.state;

    // const [form, setForm] = useState({
    //     id: company?.id || '',
    //     name: company?.name || ''
    //   });

    const deleteCompany = async (id) => {
      try {
        const res = await fetch(`${AppConfig.apiUrl}/company/delete`,{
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
      deleteCompany(id);
      navigate('/company');
    }    
   }

    
    return(
        <>
        <Card title="Company Details">
         <NavLink className="btn btn-success" to="/company/manage">Back</NavLink>
       
        <div>
            ID: {company.id}
        </div>
        <div>
            Name: {company.name}
        </div>
        <div>
            <img src={`${AppConfig.baseUrl}/img/${company.logo}`} width="300" />
        </div>
         <button className="btn btn-danger" onClick={() => handleDelete(company.id)}>Delete</button>
        </Card>
        </>
    )
};

export default DeleteCompany;