import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { api } from '../api';

export default function CustomerDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [customer, setCustomer] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/api/customers/' + id)
            .then(res => {
                setCustomer(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                alert('Failed to fetch customer details');
                setLoading(false);
            });
    }, [id]);

    if (loading) return <div className="p-6 text-center">Loading...</div>;
    if (!customer) return <div className="p-6 text-center">Customer not found.</div>;

    return (
        <div className="bg-white shadow overflow-hidden sm:rounded-lg max-w-4xl mx-auto p-6">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h3 className="text-2xl leading-6 font-bold text-gray-900">Customer Details</h3>
                    <p className="mt-1 max-w-2xl text-sm text-gray-500">Personal information and contacts.</p>
                </div>
                <div className="flex space-x-3">
                    <Link to={`/edit/${id}`} className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700">Edit</Link>
                    <button onClick={() => navigate(-1)} className="bg-gray-200 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-300">Back</button>
                </div>
            </div>
            
            <div className="border-t border-gray-200 py-5">
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-6">
                    <div className="sm:col-span-1">
                        <dt className="text-sm font-medium text-gray-500">Full Name</dt>
                        <dd className="mt-1 text-sm text-gray-900">{customer.name}</dd>
                    </div>
                    <div className="sm:col-span-1">
                        <dt className="text-sm font-medium text-gray-500">NIC Number</dt>
                        <dd className="mt-1 text-sm text-gray-900">{customer.nic}</dd>
                    </div>
                    <div className="sm:col-span-1">
                        <dt className="text-sm font-medium text-gray-500">Date of Birth</dt>
                        <dd className="mt-1 text-sm text-gray-900">{customer.dob}</dd>
                    </div>
                    
                    <div className="sm:col-span-2">
                        <dt className="text-sm font-medium text-gray-500">Mobile Numbers</dt>
                        <dd className="mt-1 text-sm text-gray-900">
                            {customer.mobileNumbers && customer.mobileNumbers.length > 0 ? (
                                <ul className="list-disc pl-5">
                                    {customer.mobileNumbers.map((num, idx) => (
                                        <li key={idx}>{num}</li>
                                    ))}
                                </ul>
                            ) : (
                                <span className="text-gray-400">No mobile numbers provided</span>
                            )}
                        </dd>
                    </div>

                    <div className="sm:col-span-2">
                        <dt className="text-sm font-medium text-gray-500 mb-2">Addresses</dt>
                        <dd className="text-sm text-gray-900">
                            {customer.addresses && customer.addresses.length > 0 ? (
                                <div className="space-y-4">
                                    {customer.addresses.map((addr, idx) => (
                                        <div key={idx} className="bg-gray-50 p-4 rounded-md border">
                                            <p className="font-semibold text-gray-700 mb-1">Address {idx + 1}</p>
                                            <p>{addr.addressLine1}</p>
                                            {addr.addressLine2 && <p>{addr.addressLine2}</p>}
                                            <p>{addr.city}, {addr.country}</p>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <span className="text-gray-400">No addresses provided</span>
                            )}
                        </dd>
                    </div>
                    
                    <div className="sm:col-span-2">
                        <dt className="text-sm font-medium text-gray-500">Family Member IDs</dt>
                        <dd className="mt-1 text-sm text-gray-900">
                            {customer.familyMemberIds && customer.familyMemberIds.length > 0 
                                ? customer.familyMemberIds.join(', ')
                                : <span className="text-gray-400">None</span>
                            }
                        </dd>
                    </div>
                </dl>
            </div>
        </div>
    );
}
