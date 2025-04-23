import FilterHorse from '@/components/searchResults/FilterHorse';
import HorseCardSection from '@/components/searchResults/HorseCardSection';
import React, { useState } from 'react'

const SearchResultsPage = () => {
  const [FilterOpen, setFilterOpen] = useState(false);

  return (
   
        <>
      <div
        className={`fixed inset-0 section-padding-x bg-black/30 backdrop-blur-sm transition-all duration-300 ease-in-out ${
          FilterOpen ? "opacity-100 visible" : "opacity-0 invisible"
        } xl:hidden z-50`}
        onClick={() => setFilterOpen(false)}
      ></div>
      <div className=" min-h-screen flex gap-6 w-full section-padding-x py-[100px]">
        <div
          className={`xlg:static fixed transition-all duration-300 ${
            FilterOpen
              ? `left-0 top-0 w-[300px] z-[220] shadow-lg bg-white overflow-y-auto`
              : `-left-full w-[25%]`
          } px-4 h-full `}
        >
          <FilterHorse FilterOpen={FilterOpen} setFilterOpen={setFilterOpen} />
        </div>
        <div className=" xlg:w-[75%] w-full">
          <HorseCardSection FilterOpen={FilterOpen} setFilterOpen={setFilterOpen} />
        </div>
      </div>
    </>
 
  )
}

export default SearchResultsPage