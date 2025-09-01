import React, { useState } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./Page/home";
import Nav from "./Header/Nav";
import Pooja from "./Page/Pooja";
import "react-toastify/dist/ReactToastify.css";
import PoojaTable from "./Page/PoojaTable";
import Unit from "../src/Page/unit/Unit";
import EditUnit from "../src/Page/unit/EditUnit";
import AddSupplier from "./supplier/AddSupplier";
import Mantra from "./mantras/Mantra";
import MatraList from "./mantras/MatraList";
import UpdateMantra from "./mantras/updateMantra";
import ShowSupplier from "./supplier/showSupplier";
import EditSupplier from "./supplier/EditSupplier";
import AddPhysicalPooja from "./PhysicalPooja/addPhysicalPooja";
import ShowPhysicalPooja from "./PhysicalPooja/ShowPhysicalPooja";
import EditPhysicalPooja from "./PhysicalPooja/editPhysicalPooja";
import Addproduct from "./Page/products/Addproduct";
import ShowProduct from "./Page/products/showProduct";
import UpdateProduct from "./Page/products/upadteProduct";
import PanditData from "./Page/Pandit/PanditData";
import PanditList from "./Page/Pandit/PanditList";
import PanditEdit from "./Page/Pandit/PanditEdit";
import DetailPandit from "./Page/Pandit/DetailPandit";
import Booking from "./Page/Pandit/Booking";
import AddVirtualPooja from "./Virtualpooja/addVirtualPooja";
import ShowVirtualPooja from "./Virtualpooja/showVirtualPooja";
import EditVirtualPooja from "./Virtualpooja/editVirtualPooja";
import AddMantraCategory from "./MantraCategory/AddMantraCategory";
import MantraCategoryList from "./MantraCategory/MantraCategoryList";
import MantraCategoryUpdate from "./MantraCategory/MantraCategoryUpdate";
import Header from "./Header/Header";

function App() {
  return (
    <Router>
    <Header/>
      <div className="bg-[#FAF9F8]  min-w-screen   flex">
        <div>
          <Nav />
        </div>
        <div className="w-[80vw]">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/pooja" element={<Pooja />} />
            <Route path="/poojaTable" element={<PoojaTable />} />
            <Route path="/unit" element={<Unit />} />
            <Route path="/editUnit/:unit_id" element={<EditUnit />} />
            <Route path="/addSupplier" element={<AddSupplier />} />
            <Route path="/showSupplier" element={<ShowSupplier />} />
            <Route
              path="/editSupplier/:supplierId"
              element={<EditSupplier />}
            />
            <Route path="/mantra" element={<Mantra />} />
            <Route path="/panditData" element={<PanditData />} />
            <Route path="/matraList" element={<MatraList />} />
            <Route path="/addproduct" element={<Addproduct />} />
            <Route path="/showProduct" element={<ShowProduct />} />
            <Route path="/panditList" element={<PanditList />} />
            <Route path="/updateProduct/:id" element={<UpdateProduct />} />
            <Route path="/panditEdit/:id" element={<PanditEdit />} />
            <Route path="/detailPandit/:id" element={<DetailPandit />} />
            <Route
              path="/updateMantra/:mantras_id"
              element={<UpdateMantra />}
            />
            <Route path="/addPhysicalPooja" element={<AddPhysicalPooja />} />
            <Route path="/showPhysicalPooja" element={<ShowPhysicalPooja />} />
            <Route
              path="/editPhysicalPooja/:physicalPoojaId"
              element={<EditPhysicalPooja />}
            />
            <Route path="/editPhysicalPooja" element={<EditPhysicalPooja />} />
            <Route path="/addVirtualPooja" element={<AddVirtualPooja />} />
            <Route path="/showVirtualPooja" element={<ShowVirtualPooja />} />
            <Route
              path="/editVirtualPooja/:virtualPoojaId"
              element={<EditVirtualPooja />}
            />
            <Route path="/addMantraCategory" element={<AddMantraCategory />} />
            <Route
              path="/mantraCategoryList"
              element={<MantraCategoryList />}
            />
            <Route
              path="/mantraCategoryUpdate/:MantraCategory"
              element={<MantraCategoryUpdate />}
            />
            <Route path="/booking" element={<Booking />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
