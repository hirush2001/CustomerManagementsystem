import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api';

export default function CustomerList() {
    const [customers, setCustomers] = useState([]);
    const [file, setFile] = useState(null);
    const [showBulkUpload, setShowBulkUpload] = useState(false);

    useEffect(() => {
        fetchCustomers();
    }, []);

    const fetchCustomers = () => {
        api.get('/api/customers')
             .then(res => {
                 console.log('API Response:', res.data);
                 const d = res.data;
                 if (Array.isArray(d)) {
                     setCustomers(d);
                     return;
                 }
                 if (d && Array.isArray(d.data)) {
                     setCustomers(d.data);
                     return;
                 }
                 if (d && Array.isArray(d.content)) {
                     setCustomers(d.content);
                     return;
                 }
                 if (d && Array.isArray(d.customers)) {
                     setCustomers(d.customers);
                     return;
                 }
                 if (typeof d === 'string') {
                     try {
                         const parsed = JSON.parse(d);
                         if (Array.isArray(parsed)) { setCustomers(parsed); return; }
                         if (Array.isArray(parsed.data)) { setCustomers(parsed.data); return; }
                     } catch (e) { /* ignore */ }
                 }
                 console.warn('Could not find customer array in response, falling back to empty list');
                 setCustomers([]);
             })
             .catch(console.error);
    };

    const getFamilyNames = (customer) => {
        if (!customer?.familyMemberIds || !Array.isArray(customer.familyMemberIds) || customers.length === 0) return '';
        const names = customer.familyMemberIds
            .map(id => customers.find(c => c.id === id))
            .filter(Boolean)
            .map(c => c.name);
        return names.join(', ');
    };

    const handleFileUpload = () => {
        if (!file) {
            alert('Please select a file');
            return;
        }
        const formData = new FormData();
        formData.append('file', file);
        api.post('/api/customers/bulk', formData)
             .then(res => {
                 alert(res.data);
                 setFile(null);
                 setShowBulkUpload(false);
                 setTimeout(fetchCustomers, 2000);
             })
             .catch(console.error);
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this customer?')) {
            api.delete('/api/customers/' + id)
                 .then(() => {
                     alert('Customer deleted successfully');
                     fetchCustomers();
                 })
                 .catch(console.error);
        }
    };

    return (
        <div className="bg-white shadow overflow-hidden sm:rounded-md p-6">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold">Customers</h2>
                <div className="flex space-x-2">
                    <button onClick={() => setShowBulkUpload(!showBulkUpload)} className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">Bulk Upload</button>
                    <Link to="/add" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">Add New</Link>
                </div>
            </div>

            {showBulkUpload && (
                <div className="bg-gray-50 border rounded-md p-4 mb-4">
                    <h3 className="font-semibold mb-3">Bulk Upload Customers (Excel)</h3>
                    <p className="text-sm text-gray-600 mb-3">Excel columns: Name, Date of Birth (YYYY-MM-DD), NIC</p>
                    <div className="flex gap-2">
                        <input type="file" accept=".xlsx,.xls" onChange={(e) => setFile(e.target.files[0])} className="border p-2 rounded flex-1" />
                        <button onClick={handleFileUpload} className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">Upload</button>
                        <button onClick={() => setShowBulkUpload(false)} className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500">Cancel</button>
                    </div>
                </div>
            )}

            <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                    <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">NIC</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">DOB</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Mobile</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                    {Array.isArray(customers) && customers.map(c => (
                        <tr key={c.id}>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                <div className="font-medium">{c.name}</div>
                                {c.familyMemberIds && c.familyMemberIds.length > 0 && (
                                    <div className="text-xs text-gray-500">Family: {getFamilyNames(c) || c.familyMemberIds.join(', ')}</div>
                                )}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{c.nic}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{c.dob}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{c.mobileNumbers?.length || 0}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                                <Link to={'/view/' + c.id} className="text-green-600 hover:text-green-900">View</Link>
                                <Link to={'/edit/' + c.id} className="text-indigo-600 hover:text-indigo-900">Edit</Link>
                                <button onClick={() => handleDelete(c.id)} className="text-red-600 hover:text-red-900">Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}