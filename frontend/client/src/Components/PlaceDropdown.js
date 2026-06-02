import React from "react";

const PlaceDropdown = ({ value, onChange, options }) => {
  return (
    <select
      className="border p-2 rounded w-full"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
       <option value="" disabled selected>
    Select Place
  </option>

      {options?.map((item) => (
        <option key={item.id} value={item.id}>
          {item.name}
        </option>
      ))}
    </select>
  );
};

export default PlaceDropdown;