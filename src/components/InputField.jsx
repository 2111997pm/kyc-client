import React from "react";

const InputField = ({ label, name, type = "text", value, onChange, onBlur, error, touched }) => (
  <div className="mb-4">
    <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      onBlur={onBlur}
      className={`w-full px-3 py-2 border rounded-lg focus:outline-none ${
        error && touched ? "border-red-500" : "border-gray-300"
      }`}
    />
    {error && touched && <p className="text-red-500 text-xs mt-1">{error}</p>}
  </div>
);

export default InputField;
