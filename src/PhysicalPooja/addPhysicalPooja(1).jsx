import React, { useState } from 'react';
import axios from 'axios';
// import Nav from '../assets/Nav';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { BaseUrl } from '../BaseUrl';
import './AddPhysicalPooja.css';

function AddPhysicalPooja() {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [image, setImage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('name', name);
    formData.append('price', price);
    formData.append('image', image);

    try {
      const response = await axios.post(`${BaseUrl}/addPhysicalPooja`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (response.status === 200 || response.status === 201) {
        toast.success('Physical Pooja added successfully');
        setName('');
        setPrice('');
        setImage(null);
      } else {
        console.error('Failed to add Physical Pooja');
        toast.error('Oops! Something went wrong');
      }
    } catch (error) {
      console.error('Error adding Physical Pooja:', error);
      if (error.response) {
        toast.error(`Error: ${error.response.data.message}`);
      } else if (error.request) {
        toast.error('Error: No response received from the server');
      } else {
        toast.error('Oops! Something went wrong');
      }
    }
  };

  const handleShowPhysical = () => {
    window.location.href = '/showPhysicalPooja';
  };


  return (
    <div className="add-supplier">
      <ToastContainer />
      {/* <Nav /> */}
      <h2>In Person Pooja</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label className='text-gray-400'>Name</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
        </div>
        <div>
          <label className='text-gray-400'>Price</label>
          <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} required />
        </div>
        <div>
          <label className='text-gray-400'>Image</label>
          <input type="file" onChange={(e) => setImage(e.target.files[0])} required />
        </div>
        <div>
          <button type="submit">Add ImPerson Pooja</button>
          <button type="button" onClick={handleShowPhysical}>
            Show InPerson Pooja
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddPhysicalPooja;
