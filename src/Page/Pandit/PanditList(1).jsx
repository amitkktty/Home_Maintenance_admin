import React from 'react';
import './PanditList.css';
import axios from 'axios';
import { BaseUrl } from '../../BaseUrl';
// import Nav from '../../assets/Nav';
import { ToastContainer } from 'react-toastify';
import DataTable from 'react-data-table-component';

// eslint-disable-next-line react/prop-types
function PanditList({ panditData }) {
  const handleDelete = (row) => {
    axios.delete(`${BaseUrl}/deletePanditByAdmin/${row.id}`)
    .then((response) => {
      if (response.status === 200 || response.status === 201) {
        window.location.reload();
      }
    })
    .catch((error) => {
    });
  };

  const handleEdit = (id) => {
    window.location.href = `/panditEdit/${id}`;
  };

  const handleDetail = (id) => {
    window.location.href = `/detailPandit/${id}`;
  };

  const trimText = (text) => {
    return text.length > 10 ? `${text.substring(0, 10)}..` : text;
  };

  const columns = [
    {
      name: 'Id',
      selector: (row) => row.id,
      sortable: true,
    },
    {
      name: 'Name',
      selector: (row) => row.name,
      sortable: true,
    },
    {
      name: 'House No',
      selector: (row) => trimText(row.House_no),
      sortable: true,
    },
    {
      name: 'Building',
      selector: (row) => trimText(row.building),
      sortable: true,
    },
    {
      name: 'Area',
      selector: (row) => trimText(row.area),
      sortable: true,
    },
    {
      name: 'City',
      selector: (row) => row.city,
      sortable: true,
    },
    {
      name: 'Pincode',
      selector: (row) => row.pincode,
      sortable: true,
    },
    {
      name: 'State',
      selector: (row) => trimText(row.state),
      sortable: true,
    },
    {
      name: 'Detail Pandit',
      cell: (row) => (
        <button className='bg-blue-500 text-white' onClick={() => handleDetail(row.id)}>
          Detail
        </button>
      ),
      ignoreRowClick: true,
      allowOverflow: true,
      button: true,
    },
    {
      name: 'Delete Pandit',
      cell: (row) => (
        <button className='bg-red-500 text-white' onClick={() => handleDelete(row)}>
          Delete
        </button>
      ),
      ignoreRowClick: true,
      allowOverflow: true,
      button: true,
    },
    {
      name: 'Edit Pandit',
      cell: (row) => (
        <button className='bg-green-500 text-white' onClick={() => handleEdit(row.id)}>
          Edit
        </button>
      ),
      ignoreRowClick: true,
      allowOverflow: true,
      button: true,
    },
  ];

  return (
    <div>
      <ToastContainer />
      {/* <Nav /> */}
      <h2 style={{ fontWeight: 'bold', fontSize: '24px' }}>Pandit List</h2>
      <DataTable columns={columns} data={panditData} pagination highlightOnHover striped />
    </div>
  );
}

export default PanditList;
