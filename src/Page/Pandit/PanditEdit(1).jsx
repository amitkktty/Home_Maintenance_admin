import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { BaseUrl } from '../../BaseUrl';
// import Nav from '../../assets/Nav';
import { ToastContainer, toast } from 'react-toastify';
import { useParams } from 'react-router-dom';
import './PanditEdit.css'; 

function PanditEdit() {
  const { id } = useParams();
  const [formData, setFormData] = useState({
    name: '',
    House_no: '',
    building: '',
    area: '',
    city: '',
    pincode: '',
    state: '',
    skills: [],
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(`${BaseUrl}/getPriestInfo/${id}`);
        const { name, House_no, building, area, city, pincode, state, skills } = response.data;
        setFormData({
          name,
          House_no,
          building,
          area,
          city,
          pincode,
          state,
          skills,
        });
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSkillsChange = (e) => {
    setFormData({ ...formData, skills: e.target.value.split(',') });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.patch(`${BaseUrl}/updatePriestByAdmin/${id}`, formData);

      if (response.status === 200) {
        toast.success(response.message);
        window.location.href('/panditList')
      } else {
        toast.error('Failed to update Pandit');
      }
    } catch (error) {
      toast.error(error);
    }
  };

  return (
    <div className="add-supplier">
      <ToastContainer />
      {/* <Nav /> */}
      <h2>Edit Pandit</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Name</label>
          <input type="text" name="name" value={formData.name} onChange={handleChange} />
        </div>
        <div>
          <label>House No</label>
          <input type="text" name="House_no" value={formData.House_no} onChange={handleChange} />
        </div>
        <div>
          <label>Building</label>
          <input type="text" name="building" value={formData.building} onChange={handleChange} />
        </div>
        <div>
          <label>Area</label>
          <input type="text" name="area" value={formData.area} onChange={handleChange} />
        </div>
        <div>
          <label>City</label>
          <input type="text" name="city" value={formData.city} onChange={handleChange} />
        </div>
        <div>
          <label>Pincode</label>
          <input type="text" name="pincode" value={formData.pincode} onChange={handleChange} />
        </div>
        <div>
          <label>State</label>
          <input type="text" name="state" value={formData.state} onChange={handleChange} />
        </div>
        <div>
          <label>Skills</label>
          <input type="text" name="skills" value={formData.skills.join(',')} onChange={handleSkillsChange} />
        </div>
        <button type="submit">Update Pandit</button>
      </form>
    </div>
  );
}

export default PanditEdit;
