import React from 'react';
import axios from 'axios';
// import { BaseUrl } from '../../BaseUrl';
// import Nav from '../../assets/Nav';
import { ToastContainer } from 'react-toastify';
import DataTable from 'react-data-table-component';

// eslint-disable-next-line react/prop-types
function Booking({ BookingData }) {
//   const handleDelete = (row) => {
//     axios.delete(`${BaseUrl}/deletePanditByAdmin/${row.id}`)
//     .then((response) => {
//       if (response.status === 200 || response.status === 201) {
//         window.location.reload();
//       }
//     })
//     .catch((error) => {
//     });
//   };

  const handleEdit = (id) => {
    // window.location.href = `/BookingEdit/${id}`;
  };

  const handleDetail = (id) => {
    // window.location.href = `/detailBooking/${id}`;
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
      name: 'UserId',
      selector: (row) => row.name,
      sortable: true,
    },
    {
      name: 'PanditId',
      selector: (row) => trimText(row.House_no),
      sortable: true,
    },
    {
      name: 'Date',
      selector: (row) => trimText(row.building),
      sortable: true,
    },
    {
      name: 'BookingNo',
      selector: (row) => trimText(row.building),
      sortable: true,
    },
    {
        name: 'VirtulPooja',
        selector: (row) => trimText(row.House_no),
        sortable: true,
      },
      {
        name: 'Imperson Pooja',
        selector: (row) => trimText(row.building),
        sortable: true,
      },
    {
      name: 'Accept',
      cell: (row) => (
        <button className='bg-blue-500 text-white' onClick={() => handleDetail(row.id)}>
          Accept
        </button>
      ),
      ignoreRowClick: true,
      allowOverflow: true,
      button: true,
    },
    {
      name: 'Reject',
      cell: (row) => (
        <button className='bg-red-500 text-white' onClick={() => handleDelete(row)}>
          Reject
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
      <h2 style={{ fontWeight: 'bold', fontSize: '24px' }}>Booking List</h2>
      <DataTable columns={columns} data={BookingData} pagination highlightOnHover striped />
    </div>
  );
}

export default Booking;

