import React, { useState, useEffect } from 'react'
import { BaseUrl } from '../BaseUrl';
import { ToastContainer, toast } from 'react-toastify';
import axios from 'axios';
// import Nav from '../assets/Nav';

function Pooja() {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);
  const [image, setImage] = useState(null);
  const [data, setData] = useState([]);
  const [category, setCategory] = useState('')
  const [instock, setInStock] = useState(1)
  useEffect(() => {
    axios.get(`${BaseUrl}/getAllCategories`)
      .then((response) => {
        // eslint-disable-next-line no-constant-condition
        if (response.status === 200 || 201) {

          setData(response.data.data)
        }
        else (toast.error('network issue'))
      }
      ).
      catch((error) => { console.log(error) })
  }, [])
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImage(e.target.files[0])
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setSelectedImage(event.target.result);
      };
      reader.readAsDataURL(file);
    }
  };
  const handleSubmit = () => {
    if (price !== '' && name !== '' && category !== '' && image !== '') {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("rs", price);
      formData.append("instock", instock);
      formData.append("image", image)

      axios.post(`${BaseUrl}/addProduct/${category}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        }
      }).then((response) => {
        if (response.status === 200 || response.status === 201) {
          toast.success('Pooja added sucsessfully')
          setTimeout(() => {
            window.location.reload()
          }, 1000)
        }
      })
        .catch((error) => { toast.error('check your network connection') })
    } else {
      toast.error('Fill all the section')
    }
  }
  return (
    <div className='p-5 min-h-screen'>
      <ToastContainer />
      {/* <Nav /> */}
      <div className='bg-white md:mx-20 p-4 '>
        Add Pooja

        <div className='flex flex-col gap-5 mt-4 m-auto md:w-96'>

          <select className="w-full bg-white p-1 border " required aria-label="select example" onChange={(e) => setCategory(e.target.value)} >
            <option className='text-gary-400'>select Category</option>
            {data.length !== 0 && data.map((info) => {

              return (
                // eslint-disable-next-line react/jsx-key
                <option value={info.category_id}>{info.category_name}</option>
              )
            })}


          </select>
          <select className="w-full bg-white p-1 border " required aria-label="select example" onChange={(e) => setInStock(e.target.value)} >
            <option value={1}>Available in Stock</option>
            <option value={0}>Out of Stock</option>

            <option></option>

          </select>

          <input className='border placeholder:text-sm px-3 focus:outline-none py-1' placeholder='Name' onChange={(e) => { setName(e.target.value) }} />
          <input className='border placeholder:text-sm px-3 focus:outline-none py-1' placeholder='Amount' onChange={(e) => { setPrice(e.target.value) }} />

          <input className='border placeholder:text-sm px-3 focus:outline-none py-1 mr-2' placeholder='Image'
            type="file" aria-label="file example"
            accept="image/*"
            onChange={handleImageChange}
          />
       {selectedImage && (
  <div>
    <img
      src={selectedImage}
      alt="Selected"
      style={{ maxWidth: '100%', maxHeight: '300px' }}
    />
  </div>
)}

</div>
<button className='mt-5' onClick={handleSubmit} style={{ color: 'blue' , backgroundColor: 'yellow'}}>+</button>
</div>

    </div>
  )
}

export default Pooja