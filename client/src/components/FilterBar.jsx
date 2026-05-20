import React from "react";

const FilterBar = ({ filter, setFilter }) => {
  return (
    <select
      className="filter-bar"
      value={filter}
      onChange={(e) => setFilter(e.target.value)}
    >
      <option value="All">All</option>
      <option value="Pending">Pending</option>
      <option value="Completed">Completed</option>
    </select>
  );
};

export default FilterBar;