import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <div className="md:px-24 px-5 bg-grey flex justify-between items-center ">
      <div>
        <Link to={`/`}>
          <img src={"logo.png"} alt="logo" className="h-20 " />
        </Link>
      </div>
      <div className="flex gap-5 items-center">
        <div className="text-white">Admin Panel</div>
      </div>
    </div>
  );
};

export default Header;
