import React, { useState, useEffect } from 'react';
import axios from 'axios'; 
// import Nav from '../../assets/Nav';
import { ToastContainer, toast } from 'react-toastify';
import { BaseUrl } from '../../BaseUrl';

function ShowProduct() {
  const [showProductList, setshowProductList] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(`${BaseUrl}/getAllProductDetails`);
        console.log(response,'resp');
        if (response.status === 200 || response.status === 201) {
          setshowProductList(response.data.data);
        } else {
          console.error('Failed to fetch product data');
        }
      } catch (error) {
        console.error('Error fetching product data:', error);
      }
    };

    fetchData();
  }, []);

  const handleEdit = (id) => {
    if (!id) {
      console.warn('Invalid product ID. Cannot edit product.');
      return;
    }
    window.location.href = `/updateProduct/${id}`;
  };

  const handleDelete = async (id) => {
    try {
      const response = await axios.delete(`${BaseUrl}/deleteMainProduct/${id}`);

      if (response.status >= 200 && response.status < 300) {
        toast.success('Product deleted successfully');

        setshowProductList((prevProductList) =>
          prevProductList.filter((product) => product.id !== id)
        );
      } else {
        console.error('Failed to delete product');
        toast.error('Failed to delete product. Check your network connection.');
      }
    } catch (error) {
      console.error('Error deleting product:', error);
      toast.error('Failed to delete product. Check your network connection.');
    }
  };

  return (
    <div>
    <ToastContainer />
      {/* <Nav /> */}
    <div className="physical-pooja-container">
      {showProductList.map((product) => (
        <div key={product.id} className="physical-pooja-item">
          <div className="physical-pooja-card">
            <h3>{product.name}</h3>
            <div className="physical-pooja-details">
              <p>Price: {product.price}</p>
              <p>Quantity: {product.quantity}</p>
              <p>Unit Value: {product.unitValue}</p>
              <p>Product Code: {product.productCode}</p>
              <p>Purchase Price: {product.purchasePrice}</p>
              <p>Discount Type: {product.discountType}</p>
              <p>Discount: {product.discount}</p>
              <p>Supplier Name: {product.supplierName}</p>
              <p>Unit Name: {product.unitName}</p>
            </div>
            <img src={product.image} alt={product.name} className="physical-pooja-image" />
            <div className="physical-pooja-buttons">
              <button onClick={() => handleEdit(product.id)}>
                Edit
              </button>
              <button onClick={() => handleDelete(product.id)}>
                Delete
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
    </div>
  );
}

export default ShowProduct;
