import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { BaseUrl } from '../../BaseUrl';
import PanditList from './PanditList';

function PanditData() {
  const [panditData, setPanditData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(`${BaseUrl}/getAllPreist`);
        if (response.status === 200) {
          setPanditData(response.data.data);
        } else {
          console.error('Failed to fetch Pandit data');
        }
      } catch (error) {
        console.error('Error fetching Pandit data:', error);
      }
    };

    fetchData();
  }, []);

  return (
    <div>
      <PanditList panditData={panditData} />
    </div>
  );
}

export default PanditData;
