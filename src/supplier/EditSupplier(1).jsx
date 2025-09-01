import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../mantras/mantra.css';
import { useParams } from 'react-router-dom';
import { BaseUrl } from '../BaseUrl';
import { toast } from 'react-toastify';

function EditSupplier() {
  const { supplierId } = useParams();
  const [formData, setFormData] = useState({
    supplier_name: '',
    supplier_email: '',
    supplier_Mobile: '',
    supplierAddress: '',
    supplierState: '',
    supplierPinCode: '',
    image: null,
  });

  useEffect(() => {
    const fetchSupplierDetails = async () => {
      try {
        const response = await axios.get(`${BaseUrl}/getSupplier/${supplierId}`);
        const supplierDetails = response.data.data;

        setFormData({
          supplier_name: supplierDetails.supplier_name,
          supplier_email: supplierDetails.supplier_email,
          supplier_Mobile: supplierDetails.supplier_Mobile,
          supplierAddress: supplierDetails.supplierAddress,
          supplierState: supplierDetails.supplierState,
          supplierPinCode: supplierDetails.supplierPinCode,
          image: supplierDetails.supplier_image, 
        });
      } catch (error) {
        console.error('Error fetching supplier details', error);
      }
    };

    fetchSupplierDetails();
  }, [supplierId]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formDataObject = new FormData();
    Object.entries(formData).forEach(([key, value]) => {
      formDataObject.append(key, value);
    });

    try {
      const response = await axios.patch(`${BaseUrl}/updateSupplier/${supplierId}`, formDataObject, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (response.status === 200 || response.status === 201) {
        toast.success(response.message);
        window.location.href = `/showSupplier`;
      } else {
        console.error('Failed to update supplier');
      }
    } catch (error) {
      console.error('Error updating supplier:', error);
    }
  };

  return (
    <div className="add-supplier">
      <h2>Edit Supplier</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Supplier Name</label>
          <input
            type="text"
            value={formData.supplier_name}
            onChange={(e) => setFormData({ ...formData, supplier_name: e.target.value })}
          />
        </div>
        <div>
          <label>Supplier Email</label>
          <input
            type="text"
            value={formData.supplier_email}
            onChange={(e) => setFormData({ ...formData, supplier_email: e.target.value })}
          />
        </div>
        <div>
          <label>Supplier Mobile</label>
          <input
            type="text"
            value={formData.supplier_Mobile}
            onChange={(e) => setFormData({ ...formData, supplier_Mobile: e.target.value })}
          />
        </div>
        <div>
          <label>Supplier Address</label>
          <input
            type="text"
            value={formData.supplierAddress}
            onChange={(e) => setFormData({ ...formData, supplierAddress: e.target.value })}
          />
        </div>
        <div>
          <label>Supplier State</label>
          <input
            type="text"
            value={formData.supplierState}
            onChange={(e) => setFormData({ ...formData, supplierState: e.target.value })}
          />
        </div>
        <div>
          <label>Supplier Pin Code</label>
          <input
            type="text"
            value={formData.supplierPinCode}
            onChange={(e) => setFormData({ ...formData, supplierPinCode: e.target.value })}
          />
        </div>
        <div>
          <label>Image</label>
          <input
            type="file"
            onChange={(e) => setFormData({ ...formData, image: e.target.files[0] })}
          />
        </div>
        <button type="submit">Update Supplier</button>
      </form>
    </div>
  );
}

export default EditSupplier;
