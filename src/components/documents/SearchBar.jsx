import { useState } from "react";

const SearchBar = ({
  onSearch,
}) => {
  const [value, setValue] =
    useState("");

  const handleChange = (e) => {
    const text = e.target.value;

    setValue(text);

    onSearch(text);
  };

  return (
    <div className="mb-4">

      <div className="input-group">

        <span className="input-group-text">

          <i className="bi bi-search"></i>

        </span>

        <input
          className="form-control"
          placeholder="Search document..."
          value={value}
          onChange={handleChange}
        />

      </div>

    </div>
  );
};

export default SearchBar;