import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { BaseUrl } from '../../BaseUrl';
import { ToastContainer, toast } from 'react-toastify';
// import Nav from '../../assets/Nav';
import { useParams } from 'react-router-dom';

function EditUnit() {
  const { unit_id } = useParams();
  const [unitName, setUnitName] = useState('');

  useEffect(() => {
    const fetchUnitDetails = async () => {
      try {
        const response = await axios.get(`${BaseUrl}/getOneUnit/${unit_id}`);
        const unitDetails = response.data.data;
  
        if (unitDetails && unitDetails.name) {
          setUnitName(unitDetails.name);
        } else {
          console.error('Invalid API response format for unit details:', unitDetails);
        }
      } catch (error) {
      }
    };
  
    fetchUnitDetails();
  }, [unit_id]);

  const handleUpdate = async () => {
    try {
      const response = await axios.patch(`${BaseUrl}/updateUnit/${unit_id}`, {
        unit: unitName,
      });

      if (response.status === 200) {
        toast.success('Unit updated successfully');
        window.location.href = '/unit';
      } else {
        toast.error('Oops! Something went wrong');
      }
    } catch (error) {
      toast.error('Oops! Something went wrong');
    }
  };
  return (
    <div className='h-screen'>
      <ToastContainer />
      {/* <Nav /> */}
      <div className='w-screen flex m-auto justify-center'>
        <div className='bg-white mx-24 my-10 p-4 w-half'>
          <div className='text-center'>UPDATE UNIT</div>
          <div className='flex gap-3 justify-center mt-5 '>
            <label>Unit Name</label>
            <input
              type='text'
              className='border placeholder:text-sm px-3 focus:outline-none py-1'
              value={unitName}
              onChange={(e) => setUnitName(e.target.value)}
            />
            <button className='bg-green-500 text-white' onClick={handleUpdate}>
              Update
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EditUnit;
