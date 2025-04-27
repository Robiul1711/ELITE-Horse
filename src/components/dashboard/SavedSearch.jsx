import Title from 'antd/es/skeleton/Title';
import React, { useState } from 'react';
import { Title48 } from '../common/Title';

const SavedSearch = () => {
  // Sample data based on your edited image
  const data = [
    { searchName: 'Horses for Sale', searchTime: 'lolaiz', pin: 'PIM', searchResult: '260 result found' },
    { searchName: 'Horses for Solo', searchTime: '2:30 PM', pin: 'N/N', searchResult: '580 result found' },
    { searchName: 'Horses for Solo', searchTime: 'twoke', pin: '', searchResult: '360 result found' },
    { searchName: 'Horses for Solo', searchTime: '2:20 PM', pin: 'N/N', searchResult: '360 result found' },
    { searchName: 'Horses for Solo', searchTime: 'brto', pin: 'GET HIS', searchResult: '360 result found' },
    { searchName: 'Horses for Solo', searchTime: '150 Pin', pin: '1N', searchResult: '260 result found' },
    { searchName: 'Horses for Solo', searchTime: '200 PM', pin: 'RT/WI', searchResult: '580 result found' },
  ];

  // State to track selected rows
  const [selectedRows, setSelectedRows] = useState([]);

  // Handle row selection
  const handleRowSelect = (index) => {
    if (selectedRows.includes(index)) {
      setSelectedRows(selectedRows.filter((rowIndex) => rowIndex !== index));
    } else {
      setSelectedRows([...selectedRows, index]);
    }
  };

  // Handle checkbox selection
  const handleCheckboxChange = (index) => {
    handleRowSelect(index);
  };

  return (
    <div >
        <Title48 className={`mt-6 mb-10`}>Saturday, March 29, 2025</Title48>
      <table className="min-w-full border-collapse">
        <thead>
          <tr className="bg-gray-100 text-xl">
            <th className="border px-4 py-2 text-start">Select</th>
            <th className="border px-4 py-2 text-start">Search name</th>
            <th className="border px-4 py-2 text-start">Search time</th>
            <th className="border px-4 py-2 text-start">Search result</th>
            <th className="border px-4 py-2 text-start"></th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => (
            <tr
              key={index}
              className={`border-b cursor-pointer text-lg ${selectedRows.includes(index) ? ' text-black ' : 'hover:bg-gray-50'}`}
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
                {row.pin && (
                  <span className="ml-2 inline-block bg-gray-200 text-gray-800 text-xs px-2 py-1 rounded">
                    {row.pin}
                  </span>
                )}
              </td>
              <td className="border px-4 py-2">{row.searchResult}</td>
              <td className="border px-4 py-2 text-center">⋮</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SavedSearch;