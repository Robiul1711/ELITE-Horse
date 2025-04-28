import React, { useState } from 'react';
import { Title48 } from '../common/Title';

const SavedSearch = () => {
  const data = [
    { searchName: 'Horses for Sale', searchTime: 'lolaiz', pin: 'PIM', searchResult: '260 results found' },
    { searchName: 'Horses for Solo', searchTime: '2:30 PM', pin: 'N/N', searchResult: '580 results found' },
    { searchName: 'Horses for Solo', searchTime: 'twoke', pin: '', searchResult: '360 results found' },
    { searchName: 'Horses for Solo', searchTime: '2:20 PM', pin: 'N/N', searchResult: '360 results found' },
    { searchName: 'Horses for Solo', searchTime: 'brto', pin: 'GET HIS', searchResult: '360 results found' },
    { searchName: 'Horses for Solo', searchTime: '150 Pin', pin: '1N', searchResult: '260 results found' },
    { searchName: 'Horses for Solo', searchTime: '200 PM', pin: 'RT/WI', searchResult: '580 results found' },
  ];

  const [selectedRows, setSelectedRows] = useState([]);

  const handleRowSelect = (index) => {
    if (selectedRows.includes(index)) {
      setSelectedRows(selectedRows.filter((rowIndex) => rowIndex !== index));
    } else {
      setSelectedRows([...selectedRows, index]);
    }
  };

  const handleCheckboxChange = (index) => {
    handleRowSelect(index);
  };

  return (
    <div className="">
      <Title48 className="lg:mt-6 mb-5 lg:mb-10">Saturday, March 29, 2025</Title48>

      {/* Make table scrollable on small screens */}
      <div className="w-full overflow-x-auto bg-white rounded-lg shadow-sm">
        <table className="min-w-full border-collapse">
          <thead>
            <tr className="bg-gray-100 text-sm md:text-lg">
              <th className="border px-4 py-2 text-start">Select</th>
              <th className="border px-4 py-2 text-start">Search Name</th>
              <th className="border px-4 py-2 text-start">Search Time</th>
              <th className="border px-4 py-2 text-start">Search Result</th>
              <th className="border px-4 py-2 text-center"></th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, index) => (
              <tr
                key={index}
                className={`border-b cursor-pointer text-sm md:text-lg ${
                  selectedRows.includes(index) ? 'bg-gray-200 text-black' : 'hover:bg-gray-50'
                }`}
                onClick={() => handleRowSelect(index)}
              >
                <td className="border px-4 py-2">
                  <input
                    type="checkbox"
                    checked={selectedRows.includes(index)}
                    onChange={() => handleCheckboxChange(index)}
                    onClick={(e) => e.stopPropagation()} // Prevent row click from toggling checkbox
                  />
                </td>
                <td className="border px-4 py-2">{row.searchName}</td>
                <td className="border px-4 py-2">
                  <span>{row.searchTime}</span>
                 
                </td>
                <td className="border px-4 py-2">{row.searchResult}</td>
                <td className="border px-4 py-2 text-center">⋮</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SavedSearch;
