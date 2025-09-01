import React, { useEffect, useState } from "react";
import { BaseUrl } from "../BaseUrl";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import DataTable from "react-data-table-component";

function Home() {
  const [category, setCategory] = useState("");
  const [data, setData] = useState([]);

  const handleSubmit = () => {
    if (category !== "") {
      axios
        .post(`${BaseUrl}/addCategory`, { category_name: category })
        .then((response) => {
          if (response.status === 200 || 201) {
            toast.success("Category added successfully");
            setTimeout(() => {
              window.location.reload();
            }, 1000);
          }
        })
        .catch((error) => {
          toast.error("Oops! Check your network connection and try again");
        });
    } else {
      toast.error("Please enter a category");
    }
  };

  const handleDelete = (row) => {
    axios
      .post(`${BaseUrl}/deleteCategory/${row.category_id}`)
      .then((response) => {
        if (response.status === 200 || 201) {
          window.location.reload();
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };

  useEffect(() => {
    axios
      .get(`${BaseUrl}/getAllCategories`)
      .then((response) => {
        if (response.status === 200 || 201) {
          setData(response.data.data);
        } else {
          toast.error("Network issue");
        }
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  const columns = [
    {
      name: "Id",
      selector: (row) => row.category_id,
      sortable: true
    },
    {
      name: "Name",
      selector: (row) => row.category_name,
      sortable: true
    },
    {
      name: "Delete Category",
      cell: (row) => (
        <button
          className="bg-red-500 text-white"
          onClick={() => handleDelete(row)}
        >
          Delete
        </button>
      ),
      ignoreRowClick: true,
      allowOverflow: true,
      button: true
    }
  ];

  return (
    <div>
      <ToastContainer />
      <div className="w-[80vw] flex m-auto justify-center">
        <div className="bg-white mx-24 my-10 p-4 w-full">
          <div className="text-center text-gray-500">Category</div>
          <div className="flex gap-3 justify-center mt-5">
            <input
              className="border placeholder:text-sm px-3 focus:outline-none py-1"
              onChange={(e) => setCategory(e.target.value)}
              placeholder="Category"
            />
            <button
              onClick={handleSubmit}
              style={{ color: "blue", backgroundColor: "yellow" }}
            >
              +
            </button>
          </div>
        </div>
      </div>
      <div className="md:p-10 p-5 overflow-x-auto h-[27rem]">
        <div className="max-w-full overflow-x-auto">
          <DataTable title="Category Table" columns={columns} data={data} />
        </div>
      </div>
    </div>
  );
}

export default Home;
