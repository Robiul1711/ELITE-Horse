import FilterHorse from '@/components/searchResults/FilterHorse';
import HorseCardSection from '@/components/searchResults/HorseCardSection';
import React, { useState } from 'react';

const SearchResultsPage = () => {
  const [FilterOpen, setFilterOpen] = useState(false);

  return (
    <>
      {/* Backdrop when filter is open on mobile */}
      <div
        className={`fixed inset-0 section-padding-x bg-black/30 backdrop-blur-sm transition-all duration-300 ease-in-out ${FilterOpen ? "opacity-100 visible" : "opacity-0 invisible"
          } xl:hidden z-50`}
        onClick={() => setFilterOpen(false)}
      ></div>

      <div className="min-h-screen flex gap-6 w-full section-padding-x py-10 lg:py-[100px] relative">
        {/* Sidebar */}
        <div
          className={`xlg:static fixed transition-all duration-300 ${FilterOpen
              ? `left-0 top-0 w-[300px] z-[220] shadow-lg bg-white overflow-y-auto`
              : `-left-full w-[75%] lg:w-[300px] xl:w-[25%]`
            } px-4 h-full`}
        >
          <FilterHorse FilterOpen={FilterOpen} setFilterOpen={setFilterOpen} />
        </div>

        {/* Main content */}
        <div className="xlg:w-[75%] w-full">
          <button
            onClick={() => setFilterOpen(!FilterOpen)}
            className="xlg:hidden  bg-black text-white p-2 rounded-full"
          >
            {FilterOpen ? 'Close Filter' : 'Open Filter'}
          </button>
          <HorseCardSection FilterOpen={FilterOpen} setFilterOpen={setFilterOpen} />
        </div>

        {/* Mobile button to open/close sidebar */}

      </div>
    </>
  );
};

export default SearchResultsPage;
