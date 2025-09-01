// AddSupplier.js
import React, { useState } from 'react';
import './AddSupplier.css';
import { ToastContainer, toast } from 'react-toastify';
import axios from 'axios';
import { BaseUrl } from '../BaseUrl';

const AddSupplier = () => {
  const [supplierName, setSupplierName] = useState('');
  const [supplierEmail, setSupplierEmail] = useState('');
  const [supplierMobileNumber, setSupplierMobileNumber] = useState('');
  const [supplierAddress, setSupplierAddress] = useState('');
  const [supplierState, setSupplierState] = useState('');
  const [supplierPINCode, setSupplierPINCode] = useState('');
  const [supplierImage, setSupplierImage] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("supplier_name", supplierName);
    formData.append("supplier_email", supplierEmail);
    formData.append("supplier_Mobile", supplierMobileNumber);
    formData.append("supplierAddress", supplierAddress);
    formData.append("supplierState", supplierState);
    formData.append("supplierPinCode", supplierPINCode);
    formData.append("image", supplierImage);

    axios.post(`${BaseUrl}/addSuppliers`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    })
      .then((response) => {
        if (response.status === 200 || response.status === 201) {
          toast.success('Supplier added successfully');
        }
      })
      .catch((error) => {
        console.error('Error adding supplier:', error);
        toast.error('Failed to add supplier. Check your network connection.');
      });
  };
  
  const handleSupplier = () => {
    window.location.href = '/showSupplier';
  };

  return (
    <div className="add-supplier">
      <ToastContainer />
      <h2>ADD SUPPLIER</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label className="text-gray-400">Supplier Name</label>
          <input
            type="text"
            value={supplierName}
            onChange={(e) => setSupplierName(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="text-gray-400">Supplier Email</label>
          <input
            type="email"
            value={supplierEmail}
            onChange={(e) => setSupplierEmail(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="text-gray-400">Supplier Mobile Number</label>
          <input
            type="tel"
            value={supplierMobileNumber}
            onChange={(e) => setSupplierMobileNumber(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="text-gray-400">Supplier Address</label>
          <input
            type="text"
            value={supplierAddress}
            onChange={(e) => setSupplierAddress(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="text-gray-400">Supplier State</label>
          <input
            type="text"
            value={supplierState}
            onChange={(e) => setSupplierState(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="text-gray-400">Supplier PIN Code</label>
          <input
            type="text"
            value={supplierPINCode}
            onChange={(e) => setSupplierPINCode(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="text-gray-400">Supplier Image</label>
          <input type="file" onChange={(e) => setSupplierImage(e.target.files[0])} />
        </div>

        <div className="button-container">
          <button type="submit">Add Supplier</button>
          <button type="button" onClick={handleSupplier}>
            Show Supplier
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddSupplier;
