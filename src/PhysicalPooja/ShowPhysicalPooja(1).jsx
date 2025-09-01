import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { BaseUrl } from '../BaseUrl';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
// import Nav from '../assets/Nav';
import './ShowPhysicalPooja.css';

function ShowPhysicalPooja() {
  const [physicalPoojaList, setPhysicalPoojaList] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(`${BaseUrl}/getAllPhysicalPooja`);
        if (response.status === 200) {
          console.log(response,'responce');
          setPhysicalPoojaList(response.data.data);
        } else {
          console.error('Failed to fetch physical pooja data');
        }
      } catch (error) {
        console.error('Error fetching physical pooja data:', error);
      }
    };

    fetchData();
  }, []);


  const handleEdits = (physicalPoojaId) => {
    if (physicalPoojaId) {
      console.warn(physicalPoojaId, 'Invalid mantras_id. Cannot delete mantra.');
      window.location.href = `/editPhysicalPooja/${physicalPoojaId}`;
      return;
    }
  };

  const handleDelete = async (physicalPoojaId) => {
    try {
      const response = await axios.delete(`${BaseUrl}/deletePhysicalPooja/${physicalPoojaId}`);
      if (response.status === 200 || response.status === 201 ) {
        toast.success('Physical Pooja deleted successfully');
        setPhysicalPoojaList((prevPhysicalPoojaList) =>
          prevPhysicalPoojaList.filter((physicalPooja) => physicalPooja.physical_Pooja_id !== physicalPoojaId)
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
      <h2>ImPerson Pooja List</h2>
      <div className="physical-pooja-container">
        {physicalPoojaList.map((physicalPooja) => (
          <div key={physicalPooja.physical_Pooja_id} className="physical-pooja-item">
            <div className="physical-pooja-card">
              {physicalPooja.image && (
                <img
                  src={`${physicalPooja.image}`}
                  alt={physicalPooja.name}
                  className="physical-pooja-image"
                />
              )}
              <div className="physical-pooja-details">
                <p className="physical-pooja-name">Name: {physicalPooja.name}</p>
                <p className="physical-pooja-price">Price: {physicalPooja.price}</p>
              </div>
              <div className="physical-pooja-buttons">
                <button onClick={() => handleEdits(physicalPooja.physical_Pooja_id)}>
                  Edit
                </button>
                <button onClick={() => handleDelete(physicalPooja.physical_Pooja_id)}>
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
  {physicalPoojaList.length === 0 && <p>No virtual poojas available</p>}
      </div>
    </div>
  );
}

export default ShowPhysicalPooja;
