import React, { useState } from "react";
import axios from "axios";
import { BaseUrl } from "../BaseUrl";
import "./AddMantraCategory.css"; // Import the CSS file
import { ToastContainer } from "react-toastify";
// import Nav from '../assets/Nav';

function AddMantraCategory() {
  const [categoryName, setCategoryName] = useState("");
  const [details, setDetails] = useState("");
  const [image, setImage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("category_name", categoryName);
    formData.append("details", details);
    formData.append("image", image);

    try {
      const response = await axios.post(
        `${BaseUrl}/addmantrasCategory`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data"
          }
        }
      );

      if (response.status === 200 || response.status === 201) {
        console.log("Category added successfully");
        // Handle success, e.g., show a success message or redirect
      } else {
        console.error("Failed to add category");
        // Handle failure, e.g., show an error message
      }
    } catch (error) {
      console.error("Error adding category:", error);
      // Handle error, e.g., show an error message
    }
  };

  const handleShowProduct = () => {
    window.location.href = "/mantraCategoryList";
  };

  return (
    <div>
      <ToastContainer />
      {/* <Nav /> */}
      <div className="add-mantra-category-container">
        <h2>Add Mantra Category</h2>
        <form className="add-mantra-category-form" onSubmit={handleSubmit}>
          <div>
            <label className='text-gray-400'>Category Name</label>
            <input
              type="text"
              value={categoryName}
              onChange={(e) => setCategoryName(e.target.value)}
            />
          </div>
          <div>
            <label className='text-gray-400'>Details</label>
            <textarea
              value={details}
              onChange={(e) => setDetails(e.target.value)}
            />
          </div>
          <div>
            <label className='text-gray-400'>Image</label>
            <input type="file" onChange={(e) => setImage(e.target.files[0])} />
          </div>

          <button type="submit">Submit</button>
          <button type="button" onClick={handleShowProduct}>
            Show Mantra Category
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddMantraCategory;
