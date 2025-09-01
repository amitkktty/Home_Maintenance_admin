import { Link } from 'react-router-dom';

function Nav() {
  return (
    <div className='flex flex-col h-[89vh] overflow-y-auto justify-center items-center md:gap-10 py-3 md:text-lg text-xs bg-gray-200 '>
      <Link to={'/'} className='text-gray-600 mt-10 sm:mt-56'>Category</Link>
      <Link to={'/pooja'} className='text-gray-600 mt-10 sm:mt-0'>Add Pooja</Link>
      <Link to={'/unit'} className='text-gray-600 mt-10 sm:mt-0 '>Unit List</Link>
      <Link to={'/panditData'} className='text-gray-600 mt-10 sm:mt-0'>Pandits</Link>
      <Link to={'/booking'} className='text-gray-600 mt-10 sm:mt-0'>Booking List </Link>
      <Link to={'/'} className='text-gray-600 mt-10 sm:mt-0'>Orders</Link>
      <Link to={'/poojaTable'} className='text-gray-600 mt-10 sm:mt-0'>Pooja</Link>
      <Link to={'/addSupplier'} className='text-gray-600 mt-10 sm:mt-0'>Add Supplier</Link>
      <Link to={'/Mantra'} className='text-gray-600 mt-10 sm:mt-0'>Add Mantra</Link>
      <Link to={'/AddPhysicalPooja'} className='text-gray-600 mt-10 sm:mt-0'>ImPerson Pooja</Link>
      <Link to={'/addVirtualPooja'} className='text-gray-600 mt-10 sm:mt-0'>Virtual Pooja</Link>
      <Link to={'/addproduct'} className='text-gray-600 mt-10 sm:mt-0'>Add Product</Link>
      <Link to={'/addMantraCategory'} className='text-gray-600 mt-10 sm:mt-0'>Add Mantra Category</Link>
    </div>
  );
}

export default Nav;
