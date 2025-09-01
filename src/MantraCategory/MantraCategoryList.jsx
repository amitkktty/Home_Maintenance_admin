import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { BaseUrl } from '../BaseUrl';
import { ToastContainer } from 'react-toastify';
// import Nav from '../assets/Nav';
import './MantraCategoryList.css';

function MantraCategoryList() {
  const [categories, setCategories] = useState([]);
//   const [categoriesList, setcategoriesList] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get(`${BaseUrl}/getAllMantrasCategory`);

        if (response.status === 200) {
          setCategories(response.data.data);
        } else {
          console.error('Failed to fetch categories');
          // Handle failure, e.g., show an error message
        }
      } catch (error) {
        console.error('Error fetching categories:', error);
        // Handle error, e.g., show an error message
      }
    };

    fetchCategories();
  }, []);

  
  const handleEdits = (MantraCategory) => {
    if (MantraCategory) {
      console.warn(MantraCategory, 'Invalid mantras_id. Cannot delete mantra.');
      window.location.href = `/mantraCategoryUpdate/${MantraCategory}`;
      return;
    }
  };

  const handleDelete = async (MantraCategory) => {
    try {
      const response = await axios.delete(`${BaseUrl}/deleteMantraByCategoryId/${MantraCategory}`);
      if (response.status === 200 || response.status === 201 ) {
        toast.success('Physical Pooja deleted successfully');
        setCategories((prevMantraList) =>
        prevMantraList.filter((category) => category.category_id !== MantraCategory)
        );
      } else {
        console.error('Failed to delete Physical Pooja');
      }
    } catch (error) {
      console.error('Error deleting Physical Pooja:', error);
      toast.error('Failed to delete Physical Pooja. Check your network connection.');
    }
  };



  return (
    <div>
      <ToastContainer />
      {/* <Nav /> */}
      <h2>Mantra Category List</h2>
      <div className="physical-pooja-container">
        {categories.map((category) => (
          <div key={category.category_id} className="physical-pooja-item">
            <div className="physical-pooja-card">
              <h3>{category.category_name}</h3>
              <p className="physical-pooja-details">{category.details}</p>
              <img className="physical-pooja-image" src={category.image} alt={`Category ${category.category_id}`} />
           
            <div className="physical-pooja-buttons">
            <button onClick={() => handleEdits(category.category_id)}>
                  Edit
                </button>
              <button onClick={() => handleDelete(category.category_id)}>
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
          {categories.length === 0 && <p>No virtual poojas available</p>}
      </div>
    </div>
  );
}

export default MantraCategoryList;
