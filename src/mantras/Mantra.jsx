import React, { useState } from 'react';
import './mantra.css';
import { ToastContainer, toast } from 'react-toastify';
// import Nav from '../assets/Nav';
import axios from 'axios';
import { BaseUrl } from '../BaseUrl';

const MantraForm = () => {
  const [formData, setFormData] = useState({
    url: '',
    name: '',
    description: '',
    image: '',
    detail: '',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleArtWorkChange = (e) => {
    const artWorkFile = e.target.files[0];
    setFormData({
      ...formData,
      image: artWorkFile,
    });
  };

  const handleAudioFileChange = (event) => {
    const audioFile = event.target.files[0];
    setFormData({
      ...formData,
      audio: audioFile,
      url: URL.createObjectURL(audioFile),
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formDataToSend = new FormData();
    formDataToSend.append('title', formData.name);
    formDataToSend.append('artist', formData.description);
    formDataToSend.append('details', formData.detail);
    formDataToSend.append('image', formData.image);
    formDataToSend.append('audio', formData.audio);

  
    try {
      const response = await axios.post(`${BaseUrl}/addmantras`, formDataToSend, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
  
      if (response.status >= 200 && response.status < 201) {
        toast.success('Mantra added successfully');
        window.location.href = '/matraList';
      } else {
        toast.error('Failed to add mantra');
      }
    } catch (error) {
      console.error('Error adding mantra:', error);
      toast.error('Failed to add mantra');
    }
  };
  

  const handleShowMantra = () => {
    window.location.href = '/matraList';
  };

  return (
    <div className="add-supplier">
      <ToastContainer />
      <h2>Mantra Form</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label className="text-gray-400">Select Music (MP3 only)</label>
          <input
            type="file"
            accept=".mp3"
            onChange={handleAudioFileChange}
          />
        </div>
        <div>
          <label className="text-gray-400">Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            required
          />
        </div>

        <div>
          <label className="text-gray-400">Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            required
          ></textarea>
        </div>

        <div>
          <label className="text-gray-400">Image</label>
          <input type="file" onChange={handleArtWorkChange} />
        </div>

        <div>
          <label className="text-gray-400">Detail</label>
          <textarea
            name="detail"
            value={formData.detail}
            onChange={handleInputChange}
            required
          ></textarea>
        </div>

        <div className="buttons-container">
          <button type="submit">Submit</button>
          <button type="button" onClick={handleShowMantra}>
            Show Mantra
          </button>
        </div>
      </form>
      {formData.url && (
        <div>
          <p>Selected MP3 URL: {formData.url}</p>
        </div>
      )}
    </div>
  );
};

export default MantraForm;
