import React from "react";

export const Search = ({ searchTerm, setSearchTerm }) => {
  return (
    <div className="search text-white text-3xl">
      <div>
        <img src="./Search.svg" alt="Search Icon" />

        <input
          type="text"
          name="Search Bar"
          placeholder="Search through thousands of movies"
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
          }}
        />
      </div>
    </div>
  );
};
