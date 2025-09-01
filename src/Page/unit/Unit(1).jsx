import React, { useState, useEffect } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import { BaseUrl } from '../../BaseUrl';
import DataTable from 'react-data-table-component';
// import Nav from '../../assets/Nav';
import axios from 'axios';

function Unit() {
  const [category, setCategory] = useState('');
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await axios.get(`${BaseUrl}/getAllUnit`);
      setData(response.data.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const handleSubmit = () => {
    if (category !== '') {
      axios.post(`${BaseUrl}/addUnit`, { unit: category })
        .then((response) => {
          if (response.status === 200 || response.status === 201) {
            toast.success('Unit added successfully');
            setCategory('');
            fetchData();
          } else {
            toast.error('Failed to add unit');
          }
        })
        .catch((error) => {
          console.error('Error adding unit:', error);
          toast.error('Failed to add unit');
        });
    } else {
      toast.error('Please enter category');
    }
  };

  const handleDelete = (row) => {
    axios.delete(`${BaseUrl}/deleteUnit/${row.unit_id}`)
      .then((response) => {
        if (response.status === 200 || response.status === 201) {
          window.location.reload();
        }
      })
      .catch((error) => {
      });
  };

  const handleEdit = (unit_id) => {
    window.location.href = `/editUnit/${unit_id}`;
  };

  const columns = [
    {
      name: 'Id',
      selector: row => row.unit_id,
      sortable: true,
    },
    {
      name: 'Name',
      selector: row => row.name,
      sortable: true,
    },
    {
      name: 'Delete Category',
      cell: (row) => (
        <button className='bg-red-500 text-white' onClick={() => handleDelete(row)}>Delete</button>
      ),
      ignoreRowClick: true,
      allowOverflow: true,
      button: true,
    },
    {
      name: 'Action',
      cell: (row) => (
        <div>
          <button className='bg-green-500 text-white' onClick={() => handleEdit(row.unit_id)}>
            Edit
          </button>
        </div>
      ),
      ignoreRowClick: true,
      allowOverflow: true,
      button: true,
    },
  ];

  return (
    <div className='h-screen'>
      <ToastContainer />
      <div className='w-[80vw]  flex  m-auto justify-center '>
        <div className='bg-white mx-24 my-10 p-4 w-full'>
          <div className='text-center text-gray-500'>ADD UNIT</div>
          <div className='flex gap-3 justify-center mt-5 '>
            <label className='text-gray-500'>Unit Name</label>
            <input
              className='border placeholder:text-sm px-3 focus:outline-none py-1'
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            />
            <button className='bg-green-500 text-white' onClick={handleSubmit}>
              Save
            </button>
          </div>
        </div>
      </div>

      <div className='md:p-10 p-5 '>
        <DataTable title={<>Unit List</>} columns={columns} data={data} />
      </div>
    </div>
  );
}

export default Unit;
