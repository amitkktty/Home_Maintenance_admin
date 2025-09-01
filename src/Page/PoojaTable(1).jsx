import React,{useEffect, useState} from 'react'
import { BaseUrl } from '../BaseUrl'
import axios from 'axios'
import { ToastContainer, toast } from 'react-toastify';
import DataTable from 'react-data-table-component';
// import Nav from '../assets/Nav';


function PoojaTable() {
  const[data, setData]= useState([]);
  const[category, setCategory]= useState('');
  const[tableData, setTableData]= useState([]);
  useEffect(()=>{
    axios.get(`${BaseUrl}/getAllCategories`)
    .then((response)=>{
      if(response.status===200||201){ 
  
        setData(response.data.data)}
      else(toast.error('network issue'))
     }
      ).
    catch((error)=>{console.log(error)})
  },[])
  useEffect(()=>{
    if(category!==''){
      axios.get(`${BaseUrl}/getProductbyCategoryID/${category}`)
      .then((response)=>{setTableData(response.data.data)})
      .catch((error)=>{console.log(error)})
    }
   
  },[category])
  const handleDelete=(row)=>{
    axios.post(`${BaseUrl}/deleteProduct/${row.product_id}`).then((response)=>{
      if(response.status===200||response.status===201){
        toast.success('updated'),
       setInterval(()=>{window.location.reload()},500) 
      }
    }).catch((error)=>{console.log(error)})
  }
  const columns = [
    {
        name: 'Id',
        selector: row => row.product_id,
        sortable: true,
    },
    {
        name: 'Name',
        selector: row => row.name,
        sortable: true,
    },
    {
      name: 'Price',
      selector: row => row.rs,
      sortable: true,
  },
  {name:'Created At',
selector:row=>row.createdAt,
sortable:true
  },
  {
name:'Image',
selector:row=><>{row.image===null?'No Image':row.image}</>,

  },   
    {
      name:'Delete Pooja',
      cell:(row) => <button className='bg-red-500 text-white' onClick={()=>{handleDelete(row)}} id={row.ID}>delete</button>,
      ignoreRowClick: true,
      allowOverflow: true,
      button: true,
    },
  ];
  return (
    <div className='mx-24' >
      <ToastContainer/>
      {/* <Nav/> */}
      <div>
      <div className='w-full rounded-t-xl bg-white flex justify-between align-middle p-4 border-b border-gray-300'>
        <h4>Pooja Table</h4>
        <div>
        <select className="w-full bg-white p-1 border" required aria-label="select example" onChange={(e)=>setCategory(e.target.value)} >
      <option className='text-gary-400'>select Category</option>
        {data.length!==0 && data.map((info)=>{
           
          return(
            <option value={info.category_id}>{info.category_name}</option>
          )
        })}
        </select>
        </div>
       </div>
        <div className='w-full bg-white rounded-b-xl p-4'>
          {category===''?<h2>Please select Category</h2>:<DataTable
            columns={columns}
            data={tableData}
            responsive={true}
        />}

        </div>
      </div>
      

    </div>
  )
}

export default PoojaTable