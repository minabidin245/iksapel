import React from "react";

const Header = ({ userName }) => {
  return (
    <div className="bg-green-600 text-white py-4 px-6 shadow-md">
      <h1 className="text-xl font-semibold">
        Assalamualaikum, {userName}
      </h1>
    </div>
  );
};

export default Header;
