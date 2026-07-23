import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function SearchBar() {
  const [keyword, setKeyword] = useState('');
  const [location, setLocation] = useState('');
  const navigate = useNavigate();

  const handleSearch = () => {
    navigate(`/jobs?search=${keyword}&location=${location}`);
  };

  return (
    <div className="bg-white p-4 rounded-xl flex flex-col md:flex-row gap-4 shadow-xl">
      <input
        type="text"
        placeholder="Job title or keyword"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        className="flex-1 p-3 rounded border border-gray-300 text-black"
      />

      <input
        type="text"
        placeholder="Location"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        className="flex-1 p-3 rounded border border-gray-300 text-black"
      />

      <button
        onClick={handleSearch}
        className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700"
      >
        Search Jobs
      </button>
    </div>
  );
}

export default SearchBar;