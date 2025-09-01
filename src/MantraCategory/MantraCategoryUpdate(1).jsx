import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { BaseUrl } from '../BaseUrl';
import './MantraCategoryUpdate.css'; // Import the CSS file
import { ToastContainer } from 'react-toastify';
// import Nav from '../assets/Nav';

function MantraCategoryUpdate() {
  const { MantraCategory } = useParams();
  const [categoryName, setCategoryName] = useState('');

  useEffect(() => {
    const fetchCategoryById = async () => {
      try {
        const response = await axios.get(`${BaseUrl}/getMantraCategoryById/${MantraCategory}`);

        if (response.status === 200) {
          setCategoryName(response.data.category_name);
        } else {
          console.error('Failed to fetch category');
        }
      } catch (error) {
        console.error('Error fetching category:', error);
      }
    };

    fetchCategoryById();
  }, [MantraCategory]);

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.patch(
        `${BaseUrl}/updateMantraCategoryById/${MantraCategory}`,
        {
          category_name: categoryName,
        }
      );

      if (response.status === 200) {
        console.log('Category updated successfully');
      } else {
        console.error('Failed to update category');
      }
    } catch (error) {
      console.error('Error updating category:', error);
    }
  };

  return (
    <div>
    <ToastContainer />
    {/* <Nav /> */}
    <div className="mantra-category-update-container">
      <h2>Update Mantra Category</h2>
      <form className="mantra-category-update-form" onSubmit={handleUpdate}>
        <div>
          <label>New Category Name</label>
          <input
            type="text"
            value={categoryName}
            onChange={(e) => setCategoryName(e.target.value)}
          />
        </div>
        <button type="submit">Update Category</button>
      </form>
    </div>
    </div>
  );
}

export default MantraCategoryUpdate;
