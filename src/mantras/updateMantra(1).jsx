import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import './mantra.css';
import { BaseUrl } from '../BaseUrl';
import axios from 'axios';
// import Nav from '../assets/Nav';

function UpdateMantra() {
  const { mantras_id } = useParams();
  const [formData, setFormData] = useState({
    title: '',
    artist: '',
    details: '',
  });

  useEffect(() => {
    const fetchMantraDetails = async () => {
      try {
        const response = await axios.get(`${BaseUrl}/getMantra/${mantras_id}`);

        if (response.status === 200) {
          const { title, artist, details } = response.data.data;
          setFormData({ title, artist, details });
        } else {
          console.error('Failed to fetch mantra details');
        }
      } catch (error) {
        console.error('Error fetching mantra details:', error);
      }
    };

    fetchMantraDetails();
  }, [mantras_id]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.patch(`${BaseUrl}/updateMantras/${mantras_id}`, formData);

      if (response.status >= 200 && response.status < 201) {
        toast.success('Mantra updated successfully');
        window.location.href = '/matraList';
      } else {
        console.error('Failed to update mantra');
      }
    } catch (error) {
      console.error('Error updating mantra:', error);
      toast.error(error);
    }
  };

  const handleShowMantra = () => {
    window.location.href = '/matraList';
    fetchMantraDetails();
  };

  return (
    <div className="add-supplier">
          <ToastContainer />
      {/* <Nav /> */}
      <h2>Update Mantra</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Title</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleInputChange}
            required
          />
        </div>
        <div>
          <label>Artist</label>
          <input
            type="text"
            name="artist"
            value={formData.artist}
            onChange={handleInputChange}
            required
          />
        </div>
        <div>
          <label>Details</label>
          <textarea
            name="details"
            value={formData.details}
            onChange={handleInputChange}
            required
          ></textarea>
        </div>
        <div>
          <button type="submit">Update Mantra</button>
          <button type="button" onClick={handleShowMantra}>
            Show Mantra </button>
        </div>
      </form>
    </div>
  );
}

export default UpdateMantra;
