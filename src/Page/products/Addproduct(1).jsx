import React, { useState, useEffect } from "react";
import axios from "axios";
import { BaseUrl } from "../../BaseUrl";
import "./AddProduct.css";
// import Nav from '../../assets/Nav';
import { ToastContainer, toast } from "react-toastify";

function AddProduct() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [unit_id, setUnitId] = useState("");
  const [unitValue, setUnitValue] = useState("");
  const [category_id, setCategoryId] = useState("");
  const [productCode, setProductCode] = useState("");
  const [purchasePrice, setPurchasePrice] = useState("");
  const [discountType, setDiscountType] = useState("");
  const [discount, setDiscount] = useState("");
  const [supplier_id, setSupplierId] = useState("");
  const [image, setImage] = useState(null);
  const [suppliers, setSuppliers] = useState([]);
  const [units, setUnits] = useState([]);
  const [categories, setCategories] = useState([]);
 
  useEffect(() => {
    const fetchDropdownData = async () => {
      try {
        const suppliersData = await axios.get(`${BaseUrl}/getAllSupplier`);
        const unitResponse = await axios.get(`${BaseUrl}/getAllUnit`);
        const categoryResponse = await axios.get(`${BaseUrl}/getAllCategories`);
        setSuppliers(suppliersData.data.data);
        setUnits(unitResponse.data.data);
        setCategories(categoryResponse.data.data);
      } catch (error) {
        console.error("Error fetching dropdown data:", error);
      }
    };

    fetchDropdownData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formDataObject = new FormData();
    formDataObject.append("name", name);
    formDataObject.append("price", price);
    formDataObject.append("quantity", quantity);
    formDataObject.append("unit_id", unit_id);
    formDataObject.append("unitValue", unitValue);
    formDataObject.append("category_id", category_id);
    formDataObject.append("productCode", productCode);
    formDataObject.append("purchasePrice", purchasePrice);
    formDataObject.append("discountType", discountType);
    formDataObject.append("discount", discount);
    formDataObject.append("supplier_id", supplier_id);
    formDataObject.append("image", image);

    try {
      const response = await axios.post(
        `${BaseUrl}/addNewProduct`,
        formDataObject,
        {
          headers: {
            "Content-Type": "multipart/form-data"
          }
        }
      );

      if (response.status === 200 || response.status === 201) {
        setImage(null);
        toast.success("Product added successfully");
      } else {
        console.error("Failed to add product");
        toast.error("Oops! Something went wrong");
      }
    } catch (error) {
      console.error("Error adding product:", error);
      toast.error("Oops! Something went wrong");
    }
  };

  const handleShowProduct = () => {
    window.location.href = "/showProduct";
  };

  return (
    <div>
      <ToastContainer />
      <div className="add-product-container max-h-[42rem] overflow-auto">
        <h2>Add Product</h2>
        <form onSubmit={handleSubmit}>
          <div>
            <label className="text-gray-400">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div>
            <label className="text-gray-400">Price</label>
            <input
              type="text"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />
          </div>
          <div>
            <label className="text-gray-400">Quantity</label>
            <input
              type="text"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
            />
          </div>
          <div>
            <select value={unit_id} onChange={(e) => setUnitId(e.target.value)}>
              <option value="">Select Unit</option>
              {units.map((unit) => (
                <option key={unit.unit_id} value={unit.unit_id}>
                  {unit.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-gray-400">Unit Value</label>
            <input
              type="text"
              value={unitValue}
              onChange={(e) => setUnitValue(e.target.value)}
            />
          </div>
          <div>
            <select
              value={category_id}
              onChange={(e) => setCategoryId(e.target.value)}
            >
              <option value="">Select Category</option>
              {categories.map((category) => (
                <option key={category.category_id} value={category.category_id}>
                  {category.category_name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-gray-400">Product Code</label>
            <input
              type="text"
              value={productCode}
              onChange={(e) => setProductCode(e.target.value)}
            />
          </div>
          <div>
            <label className="text-gray-400">Purchase Price</label>
            <input
              type="text"
              value={purchasePrice}
              onChange={(e) => setPurchasePrice(e.target.value)}
            />
          </div>
          <div>
            <label className="text-gray-400">Discount Type(%)</label>
            <input
              type="text"
              value={discountType}
              onChange={(e) => setDiscountType(e.target.value)}
            />
          </div>
          <div>
            <label className="text-gray-400">Discount</label>
            <input
              type="text"
              value={discount}
              onChange={(e) => setDiscount(e.target.value)}
            />
          </div>
          <div>
            <select
              value={supplier_id}
              onChange={(e) => setSupplierId(e.target.value)}
            >
              <option value="">Select Supplier</option>
              {suppliers.map((suppliersData) => (
                <option
                  key={suppliersData.supplier_id}
                  value={suppliersData.supplier_id}
                >
                  {suppliersData.supplier_name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-gray-400">Image</label>
            <input type="file" onChange={(e) => setImage(e.target.files[0])} />
          </div>
          <button type="submit">Submit</button>
          <button type="button" onClick={handleShowProduct}>
            Show Product
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddProduct;
