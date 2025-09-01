import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { BaseUrl } from '../../BaseUrl';
import './AddProduct.css';
// import Nav from '../../assets/Nav';
import { useParams } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';

function AddProduct() {
    const { id } = useParams();
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [quantity, setQuantity] = useState('');
  const [unit_id, setUnitId] = useState('');
  const [unitValue, setUnitValue] = useState('');
  const [category_id, setCategoryId] = useState('');
  const [productCode, setProductCode] = useState('');
  const [purchasePrice, setPurchasePrice] = useState('');
  const [discountType, setDiscountType] = useState('');
  const [discount, setDiscount] = useState('');
  const [supplier_id, setSupplierId] = useState('');
  const [suppliers, setSuppliers] = useState([]);
  const [units, setUnits] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const suppliersData = await axios.get(`${BaseUrl}/getAllSupplier`);
        const unitResponse = await axios.get(`${BaseUrl}/getAllUnit`);
        const categoryResponse = await axios.get(`${BaseUrl}/getAllCategories`);
        setSuppliers(suppliersData.data.data);
        setUnits(unitResponse.data.data);
        setCategories(categoryResponse.data.data);
        const response = await axios.get(`${BaseUrl}/getnewProductDetails/${id}`);
        if (response.status === 200) {
          const productData = response.data.data;
          setName(productData.name);
          setPrice(productData.price);
          setQuantity(productData.quantity);
          setUnitId(productData.unit_id);
          setUnitValue(productData.unitValue);
          setCategoryId(productData.category_id);
          setProductCode(productData.productCode);
          setPurchasePrice(productData.purchasePrice);
          setDiscountType(productData.discountType);
          setDiscount(productData.discount);
          setSupplierId(productData.supplier_id);
        } else {
          console.error('Failed to fetch Product details');

        }
      } catch (error) {
        console.error('Error fetching Product details:', error);
      }
    };

    fetchData();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formDataObject = new FormData();
    formDataObject.append('name', name);
    formDataObject.append('price', price);
    formDataObject.append('quantity', quantity);
    formDataObject.append('unit_id', unit_id);
    formDataObject.append('unitValue', unitValue);
    formDataObject.append('category_id', category_id);
    formDataObject.append('productCode', productCode);
    formDataObject.append('purchasePrice', purchasePrice);
    formDataObject.append('discountType', discountType);
    formDataObject.append('discount', discount);
    formDataObject.append('supplier_id', supplier_id);

    try {
        const response = await axios.put(`${BaseUrl}/updateProductDetails/${id}`, formDataObject);
  
        if (response.status === 200 || response.status === 201) {
          toast.success('Product updated successfully');
          window.location.href='/showProduct';
        } else {
          console.error('Failed to update product');
          toast.error('Oops! Something went wrong');
        }
      } catch (error) {
        console.error('Error updating product:', error);
        toast.error('Oops! Something went wrong');
      }
    };
  
  return (
    <div>
      <ToastContainer />
      {/* <Nav /> */}
      <div className="add-product-container">
        <h2>Edit Product</h2>
        <form onSubmit={handleSubmit}>
          <div>
            <label>Name</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div>
            <label>Price</label>
            <input type="text" value={price} onChange={(e) => setPrice(e.target.value)} />
          </div>
          <div>
            <label>Quantity</label>
            <input type="text" value={quantity} onChange={(e) => setQuantity(e.target.value)} />
          </div>
          <div>
            <select value={unit_id} onChange={(e) => setUnitId(e.target.value)}>
              <option value="">Select Unit</option>
              {units.map((unit) => (
                <option key={unit.unit_id} value={unit.unit_id}>
                  {unit.unit_id}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label>Unit Value(kg)</label>
            <input type="text" value={unitValue} onChange={(e) => setUnitValue(e.target.value)} />
          </div>
          <div>
            <select value={category_id} onChange={(e) => setCategoryId(e.target.value)}>
              <option value="">Select Category</option>
              {categories.map((category) => (
                <option key={category.category_id} value={category.category_id}>
                {category.category_id}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label>Product Code</label>
            <input type="text" value={productCode} onChange={(e) => setProductCode(e.target.value)} />
          </div>
          <div>
            <label>Purchase Price</label>
            <input type="text" value={purchasePrice} onChange={(e) => setPurchasePrice(e.target.value)} />
          </div>
          <div>
            <label>Discount Type(%)</label>
            <input type="text" value={discountType} onChange={(e) => setDiscountType(e.target.value)} />
          </div>
          <div>
            <label>Discount</label>
            <input type="text" value={discount} onChange={(e) => setDiscount(e.target.value)} />
          </div>
          <div>
            <select value={supplier_id} onChange={(e) => setSupplierId(e.target.value)}>
              <option value="">Select Supplier</option>
              {suppliers.map((suppliersData) => (
                <option key={suppliersData.supplier_id} value={suppliersData.supplier_id}>{suppliersData.supplier_id}
                </option>
              ))}
            </select>
          </div>
          <button type="submit">Update Product</button>
        </form>
      </div>
    </div>
  );
}

export default AddProduct;

