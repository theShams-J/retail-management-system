import React, { useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import Card from "../../components/Card";
import AppConfig from '../../config/AppConfig';

function DetailCustomer() {

    const location = useLocation();
    const navigate = useNavigate();
    const customer = location.state;

    // const [form, setForm] = useState({
    //     id: product?.id || '',
    //     name: product?.name || ''
    //   });

    const deleteCustomer = async (id) => {
        try {
            const res = await fetch(`${AppConfig.apiUrl}/customer/delete`, {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify({ id: id })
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

    const handleDelete = (id) => {
        if (confirm("Are you sure?")) {
            deleteCustomer(id);
            navigate('/customer/manage');
        }
    }


    return (
        <>
            <Card title="Customer Details">
                <NavLink className="btn btn-success" to="/customer/manage">Back</NavLink>

                <div>
                    ID: {customer.id}
                </div>
                <div>
                    Name: {customer.name}
                </div>
                <div>
                    Mobile: {customer.mobile}
                </div>
                <div>
                    Email: {customer.email}
                </div>
                <div>
                    City: {customer.city}
                </div>
                <div>
                    Address: {customer.address}
                </div>
                <div>
                    Post Code: {customer.postcode}
                </div>
                <div>
                    <img src={`${AppConfig.baseUrl}/img/customers/${customer.photo}`} width="300" />
                </div>
                <button className="btn btn-danger" onClick={() => handleDelete(customer.id)}>Delete</button>
            </Card>
        </>
    )
};

export default DetailCustomer;