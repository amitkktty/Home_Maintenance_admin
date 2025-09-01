import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { BaseUrl } from '../../BaseUrl';
import { useParams } from 'react-router-dom';
// import Nav from '../../assets/Nav';
import { ToastContainer } from 'react-toastify';
import './DetailPandit.css';

function DetailPandit() {
    const { id } = useParams();
  const [panditData, setPanditData] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(`${BaseUrl}/getPriestInfo/${id}`);
        setPanditData(response.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, []);

  return (
    <div>
    <ToastContainer />
      {/* <Nav /> */}
    <div className="container">
      {panditData ? (
        <div>
          <h2 style={{ fontWeight: 'bold', fontSize: '24px' }}>Pandit Details</h2>
          <ul>
            <li>
              <strong>ID:</strong> {panditData.id}
            </li>
            <li>
              <strong>Name:</strong> {panditData.name}
            </li>
            <li>
              <strong>House No:</strong> {panditData.House_no}
            </li>
            <li>
              <strong>Building:</strong> {panditData.building}
            </li>
            <li>
              <strong>Area:</strong> {panditData.area}
            </li>
            <li>
              <strong>City:</strong> {panditData.city}
            </li>
            <li>
              <strong>Pincode:</strong> {panditData.pincode}
            </li>
            <li>
              <strong>State:</strong> {panditData.state}
            </li>
          </ul>
        </div>
      ) : (
        <p>Loading...</p>
      )}
    </div>
    </div>
  );
}

export default DetailPandit;
