import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api } from '../api';

export default function CustomerForm() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        dob: '',
        nic: '',
        mobileNumbers: [],
        addresses: [],
        familyMemberIds: []
    });
    const [customers, setCustomers] = useState([]);
    const [newMobileNumber, setNewMobileNumber] = useState('');
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});

    useEffect(() => {
        setLoading(true);

        // Fetch customers for family members
        api.get('/api/customers')
            .then(res => {
                setCustomers(Array.isArray(res.data) ? res.data : []);
            })
            .catch(console.error)
            .finally(() => setLoading(false));

        // Fetch existing customer if editing
        if (id) {
            api.get('/api/customers/' + id)
                .then(res => {
                    setFormData(res.data);
                })
                .catch(console.error);
        }
    }, [id]);


    const updateAddress = (index, field, value) => {
        const updatedAddresses = [...formData.addresses];
        updatedAddresses[index] = { ...updatedAddresses[index], [field]: value };
        setFormData({ ...formData, addresses: updatedAddresses });
    };

    const addMobileNumber = () => {
        if (!newMobileNumber.trim()) {
            setErrors({ ...errors, mobileNumber: 'Please enter a mobile number' });
            return;
        }
        setFormData({ ...formData, mobileNumbers: [...formData.mobileNumbers, newMobileNumber] });
        setNewMobileNumber('');
        setErrors({ ...errors, mobileNumber: '' });
    };

    const removeMobileNumber = (index) => {
        setFormData({ ...formData, mobileNumbers: formData.mobileNumbers.filter((_, i) => i !== index) });
    };

    const addAddress = () => {
        setFormData({ ...formData, addresses: [...formData.addresses, { addressLine1: '', addressLine2: '', city: '', country: '' }] });
    };

    const removeAddress = (index) => {
        setFormData({ ...formData, addresses: formData.addresses.filter((_, i) => i !== index) });
    };

    const toggleFamilyMember = (customerId) => {
        const updated = formData.familyMemberIds.includes(customerId)
            ? formData.familyMemberIds.filter(fid => fid !== customerId)
            : [...formData.familyMemberIds, customerId];
        setFormData({ ...formData, familyMemberIds: updated });
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = 'Name is required';
        }
        if (!formData.nic.trim()) {
            newErrors.nic = 'NIC is required';
        }
        if (!formData.dob) {
            newErrors.dob = 'Date of Birth is required';
        }

        // Validate addresses
        formData.addresses.forEach((addr, idx) => {
            if (!addr.addressLine1.trim()) {
                newErrors[`address${idx}Line1`] = 'Address Line 1 is required';
            }
            if (!addr.country.trim()) {
                newErrors[`address${idx}Country`] = 'Country is required';
            }
            if (!addr.city.trim()) {
                newErrors[`address${idx}City`] = 'City is required';
            }
        });

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!validateForm()) {
            alert('Please fix the errors in the form');
            return;
        }

        const request = id ? api.put('/api/customers/' + id, formData)
            : api.post('/api/customers', formData);

        request.then(() => {
            alert('Customer saved successfully');
            navigate('/');
        }).catch(err => {
            const errorMsg = err.response?.data?.message || err.message || 'Error saving customer';
            alert('Error: ' + errorMsg);
            console.error(err);
        });
    };

    if (loading) return <div className="p-6 text-center">Loading...</div>;

    return (
        <div className="bg-white p-6 shadow sm:rounded-md max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold mb-6">{id ? 'Edit' : 'Add'} Customer</h2>
            <form onSubmit={handleSubmit} className="space-y-6">

                {/* Basic Information */}
                <div className="border-b pb-6">
                    <h3 className="text-lg font-semibold mb-4">Basic Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Name * {errors.name && <span className="text-red-500 text-xs">({errors.name})</span>}</label>
                            <input
                                type="text"
                                required
                                value={formData.name}
                                onChange={e => setFormData({ ...formData, name: e.target.value })}
                                className={`mt-1 block w-full border rounded-md shadow-sm border p-2 focus:border-blue-500 focus:ring-blue-500 ${errors.name ? 'border-red-500' : 'border-gray-300'}`}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">NIC (Unique) * {errors.nic && <span className="text-red-500 text-xs">({errors.nic})</span>}</label>
                            <input
                                type="text"
                                required
                                value={formData.nic}
                                onChange={e => setFormData({ ...formData, nic: e.target.value })}
                                className={`mt-1 block w-full border rounded-md shadow-sm border p-2 focus:border-blue-500 focus:ring-blue-500 ${errors.nic ? 'border-red-500' : 'border-gray-300'}`}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Date of Birth * {errors.dob && <span className="text-red-500 text-xs">({errors.dob})</span>}</label>
                            <input
                                type="date"
                                required
                                value={formData.dob}
                                onChange={e => setFormData({ ...formData, dob: e.target.value })}
                                className={`mt-1 block w-full border rounded-md shadow-sm border p-2 focus:border-blue-500 focus:ring-blue-500 ${errors.dob ? 'border-red-500' : 'border-gray-300'}`}
                            />
                        </div>
                    </div>
                </div>

                {/* Mobile Numbers */}
                <div className="border-b pb-6">
                    <h3 className="text-lg font-semibold mb-4">Mobile Numbers (Optional)</h3>
                    <div className="space-y-2">
                        {formData.mobileNumbers.map((mobile, index) => (
                            <div key={index} className="flex gap-2">
                                <input
                                    type="text"
                                    value={mobile}
                                    disabled
                                    className="flex-1 border-gray-300 rounded-md shadow-sm border p-2 bg-gray-50"
                                />
                                <button
                                    type="button"
                                    onClick={() => removeMobileNumber(index)}
                                    className="bg-red-500 text-white px-3 py-2 rounded-md hover:bg-red-600"
                                >
                                    Remove
                                </button>
                            </div>
                        ))}
                        <div className="flex gap-2">
                            <input
                                type="tel"
                                value={newMobileNumber}
                                onChange={e => setNewMobileNumber(e.target.value)}
                                placeholder="Enter mobile number"
                                className="flex-1 border-gray-300 rounded-md shadow-sm border p-2 focus:border-blue-500 focus:ring-blue-500"
                            />
                            <button
                                type="button"
                                onClick={addMobileNumber}
                                className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 whitespace-nowrap"
                            >
                                Add
                            </button>
                        </div>
                        {errors.mobileNumber && <p className="text-red-500 text-sm">{errors.mobileNumber}</p>}
                    </div>
                </div>

                {/* Addresses */}
                <div className="border-b pb-6">
                    <h3 className="text-lg font-semibold mb-4">Addresses (Optional)</h3>
                    <div className="space-y-4">
                        {formData.addresses.map((address, index) => (
                            <div key={index} className="border rounded-md p-4 bg-gray-50">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Address Line 1 * {errors[`address${index}Line1`] && <span className="text-red-500 text-xs">({errors[`address${index}Line1`]})</span>}</label>
                                        <input
                                            type="text"
                                            required
                                            value={address.addressLine1}
                                            onChange={e => updateAddress(index, 'addressLine1', e.target.value)}
                                            className={`mt-1 block w-full border rounded-md shadow-sm border p-2 focus:border-blue-500 focus:ring-blue-500 ${errors[`address${index}Line1`] ? 'border-red-500' : 'border-gray-300'}`}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Address Line 2</label>
                                        <input
                                            type="text"
                                            value={address.addressLine2 || ''}
                                            onChange={e => updateAddress(index, 'addressLine2', e.target.value)}
                                            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm border p-2 focus:border-blue-500 focus:ring-blue-500"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Country * {errors[`address${index}Country`] && <span className="text-red-500 text-xs">({errors[`address${index}Country`]})</span>}</label>
                                        <input
                                            type="text"
                                            value={address.country || ''}
                                            onChange={e => updateAddress(index, 'country', e.target.value)}
                                            placeholder="e.g., Sri Lanka, India, USA"
                                            className={`mt-1 block w-full border rounded-md shadow-sm border p-2 focus:border-blue-500 focus:ring-blue-500 ${errors[`address${index}Country`] ? 'border-red-500' : 'border-gray-300'}`}
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">City * {errors[`address${index}City`] && <span className="text-red-500 text-xs">({errors[`address${index}City`]})</span>}</label>
                                        <input
                                            type="text"
                                            value={address.city || ''}
                                            onChange={e => updateAddress(index, 'city', e.target.value)}
                                            placeholder="e.g., Colombo, Mumbai, New York"
                                            className={`mt-1 block w-full border rounded-md shadow-sm border p-2 focus:border-blue-500 focus:ring-blue-500 ${errors[`address${index}City`] ? 'border-red-500' : 'border-gray-300'}`}
                                            required
                                        />
                                    </div>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => removeAddress(index)}
                                    className="bg-red-500 text-white px-3 py-2 rounded-md hover:bg-red-600"
                                >
                                    Remove Address
                                </button>
                            </div>
                        ))}
                        <button
                            type="button"
                            onClick={addAddress}
                            className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
                        >
                            Add Address
                        </button>
                    </div>
                </div>

                {/* Family Members */}
                <div className="border-b pb-6">
                    <h3 className="text-lg font-semibold mb-4">Family Members (Optional)</h3>
                    <div className="space-y-2 max-h-48 overflow-y-auto border rounded p-3 bg-gray-50">
                        {(!Array.isArray(customers) || customers.length === 0) ? (
                            <p className="text-gray-500 text-sm">No other customers available</p>
                        ) : (
                            customers
                                .filter(c => !id || c.id !== parseInt(id))
                                .map(customer => (
                                    <label key={customer.id} className="flex items-center cursor-pointer hover:bg-gray-100 p-2 rounded">
                                        <input
                                            type="checkbox"
                                            checked={formData.familyMemberIds.includes(customer.id)}
                                            onChange={() => toggleFamilyMember(customer.id)}
                                            className="rounded border-gray-300 cursor-pointer"
                                        />
                                        <span className="ml-2 text-sm text-gray-700">{customer.name} (NIC: {customer.nic})</span>
                                    </label>
                                ))
                        )}
                    </div>
                </div>

                {/* Submit Button */}
                <div className="flex gap-2">
                    <button
                        type="submit"
                        className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 font-medium"
                    >
                        {id ? 'Update Customer' : 'Save Customer'}
                    </button>
                    <button
                        type="button"
                        onClick={() => navigate('/')}
                        className="bg-gray-400 text-white px-4 py-2 rounded-md hover:bg-gray-500 font-medium"
                    >
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
}
