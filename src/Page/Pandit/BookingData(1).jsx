import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { BaseUrl } from '../../BaseUrl';
import Booking from './Booking';

function BookingData() {
  const [BookingData, setBookingData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(`${BaseUrl}/savePoojaBooking`);
        if (response.status === 200) {
          setBookingData(response.data.data);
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
      <Booking BookingData={BookingData} />
    </div>
  );
}

export default BookingData;

