import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { BaseUrl } from '../BaseUrl';
import { ToastContainer, toast } from 'react-toastify';
// import Nav from '../assets/Nav';
import { useParams } from 'react-router-dom';
import './EditPhysicalPooja.css';

function EditPhysicalPooja() {
  const { physicalPoojaId } = useParams();
  const [physicalPoojaDetails, setPhysicalPoojaDetails] = useState({
    physical_Pooja_id: null,
    name: '',
    price: null,
    image: null,
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(`${BaseUrl}/getPhysicalPooja/${physicalPoojaId}`);
        if (response.status === 200) {
          setPhysicalPoojaDetails(response.data.data);
        } else {
          console.error('Failed to fetch Physical Pooja details');
        }
      } catch (error) {
        console.error('Error fetching Physical Pooja details:', error);
      }
    };

    fetchData();
  }, [physicalPoojaId]);

  const handleFormSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.patch(
        `${BaseUrl}/updatePhysicalPooja/${physicalPoojaId}`,
        {
          name: physicalPoojaDetails.name,
          price: physicalPoojaDetails.price,
        }
      );

      if (response.status === 200 || response.status === 204) {
        window.location.href = '/showPhysicalPooja';
      } else {
        console.error('Failed to update Physical Pooja');
      }
    } catch (error) {
      console.error('Error updating Physical Pooja:', error);
    }
  };

  return (
    <div>
      <ToastContainer />
      {/* <Nav /> */}
      <div className="edit-physical-pooja-container">
        <h2>Edit ImPerson Pooja</h2>
        <form className="edit-physical-pooja-form" onSubmit={handleFormSubmit}>
          <div>
            <label>Name</label>
            <input type="text" value={physicalPoojaDetails.name} onChange={(e) => setPhysicalPoojaDetails({ ...physicalPoojaDetails, name: e.target.value })} />
          </div>
          <div>
            <label>Price</label>
            <input
              type="number"
              value={physicalPoojaDetails.price || ''}
              onChange={(e) =>
                setPhysicalPoojaDetails({
                  ...physicalPoojaDetails,
                  price: e.target.value,
                })
              }
            />
          </div>
          <div>
            <button type="submit">Save Changes</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditPhysicalPooja;
