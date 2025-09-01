import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
// import Nav from '../assets/Nav';
import './showSupplier.css';
import { BaseUrl } from '../BaseUrl';

function ShowSupplier() {
  const [suppliers, setSuppliers] = useState([]);

  useEffect(() => {
    const fetchSuppliers = async () => {
      try {
        const response = await axios.get(`${BaseUrl}/getAllSupplier`);
        if (response.status === 200 || response.status === 201) {
          setSuppliers(response.data.data);
        } else {
          console.error('Failed to fetch suppliers');
        }
      } catch (error) {
        console.error('Error fetching suppliers:', error);
      }
    };

    fetchSuppliers();
  }, []);

  const handleDelete = async (supplierId) => {
    try {
      const response = await axios.delete(`${BaseUrl}/deleteSupplier/${supplierId}`);
      if (response.status === 200) {
        toast.success('Supplier deleted successfully');
        setSuppliers((prevSuppliers) =>
          prevSuppliers.filter((supplier) => supplier.supplier_id !== supplierId)
        );
      } else {
        console.error('Failed to delete supplier');
      }
    } catch (error) {
      console.error('Error deleting supplier:', error);
      toast.error('Failed to delete supplier. Check your network connection.');
    }
  };

  const handleEdit = (supplierId) => {
    window.location.href = `/editSupplier/${supplierId}`;
  };

  return (
    <div className="show-supplier">
      <ToastContainer />
      {/* <Nav /> */}
      <h2>All Suppliers</h2>
      <ul>
        {suppliers.map((supplier) => (
          <li key={supplier.supplier_id}>
            <div className="supplier-details">
              <p>Name: {supplier.supplier_name}</p>
              <p>Email: {supplier.supplier_email}</p>
              <p>Mobile: {supplier.supplier_Mobile}</p>
              <p>Address: {supplier.supplierAddress}</p>
              <p>State: {supplier.supplierState}</p>
              <p>Pin Code: {supplier.supplierPinCode}</p>
              <p>Image: {supplier.supplier_image}</p>
            </div>
            <div className="action-buttons">
              <button onClick={() => handleEdit(supplier.supplier_id)}>Edit</button>
              <button onClick={() => handleDelete(supplier.supplier_id)}>Delete</button>
            </div>
            <hr />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ShowSupplier;

