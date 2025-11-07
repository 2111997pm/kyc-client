import React from "react";

const Button = ({ label, type = "submit", disabled }) => (
  <button
    type={type}
    disabled={disabled}
    className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition duration-200 disabled:bg-gray-400"
  >
    {label}
  </button>
);

export default Button;
