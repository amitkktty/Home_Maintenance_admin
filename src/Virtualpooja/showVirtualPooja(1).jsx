import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { BaseUrl } from '../BaseUrl';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
// import Nav from '../assets/Nav';
import './showvirtual.css';

function ShowVirtualPooja() {
  const [virtualPoojaList, setVirtualPoojaList] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(`${BaseUrl}/getAllVirtualPoojas`);
        if (response.status === 200) {
          setVirtualPoojaList(response.data.data);
        } else {
          console.error('Failed to fetch virtual pooja data');
        }
      } catch (error) {
        console.error('Error fetching virtual pooja data:', error);
      }
    };

    fetchData();
  }, []);

  const handleEdits = (virtual_Pooja_id) => {
    console.log(virtual_Pooja_id,'virtualPoojaId');
    if (virtual_Pooja_id) {
      console.warn(virtual_Pooja_id, 'Invalid virtualPoojaId. Cannot edit virtual pooja.');
     window.location.href = `/editVirtualPooja/${virtual_Pooja_id}`;
      return;
    }
  };

  const handleDelete = async (virtualPoojaId) => {
    try {
      const response = await axios.delete(`${BaseUrl}/deleteVirtualPoojaById/${virtualPoojaId}`);
      if (response.status === 200 || response.status === 201) {
        toast.success('Virtual Pooja deleted successfully');
        setVirtualPoojaList((prevVirtualPoojaList) =>
          prevVirtualPoojaList.filter((virtualPooja) => virtualPooja.virtual_Pooja_id !== virtualPoojaId)
        );
      } else {
        console.error('Failed to delete Virtual Pooja');
      }
    } catch (error) {
      console.error('Error deleting Virtual Pooja:', error);
      toast.error('Failed to delete Virtual Pooja. Check your network connection.');
    }
  };

  return (
    <div>
      <ToastContainer />
      {/* <Nav /> */}
      <h2>Virtual Pooja List</h2>
      <div className="virtual-pooja-container">
        {virtualPoojaList.map((virtualPooja) => (
          <div key={virtualPooja.virtual_Pooja_id} className="virtual-pooja-item">
            <div className="virtual-pooja-card">
              {virtualPooja.image && (
                <img
                  src={`${virtualPooja.image}`}
                  alt={virtualPooja.name}
                  className="virtual-pooja-image"
                />
              )}
              <div className="virtual-pooja-details">
                <p className="virtual-pooja-name">Name: {virtualPooja.name}</p>
                <p className="virtual-pooja-price">Price: {virtualPooja.price}</p>
              </div>
              <div className="virtual-pooja-buttons">
                <button onClick={() => handleEdits(virtualPooja.virtual_Pooja_id)}>
                  Edit
                </button>
                <button onClick={() => handleDelete(virtualPooja.virtual_Pooja_id)}>
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
        {virtualPoojaList.length === 0 && <p>No virtual poojas available</p>}
      </div>
    </div>
  );
}

export default ShowVirtualPooja;
