import React, { useState } from "react";
import { Title18, Title30, Title48 } from "../common/Title";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Thumbs } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/thumbs";
import { FeaturedData } from "../AllData";
import LocationIcon from "../common/icons/LocationIcon";
import ReactPaginate from "react-paginate";
import { ChevronsLeft, ChevronsRight } from "lucide-react";
import BlackHeart from "../common/icons/BlackHeart";
import StarBlack from "../common/icons/StarBlack";
import { Link } from "react-router-dom";
import SaveSearch from "./SaveSearch";

const HorseCardSection = () => {
  const [pageNumber, setPageNumber] = React.useState(0);
  const itemsPerPage = 4;
  const pagesVisited = pageNumber * itemsPerPage;

  const displayItems = FeaturedData.slice(
    pagesVisited,
    pagesVisited + itemsPerPage
  );

  const pageCount = Math.ceil(FeaturedData.length / itemsPerPage);

  const changePage = ({ selected }) => {
    setPageNumber(selected);
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-screen-2xl">
      <Title48 className="mb-4 text-3xl md:text-4xl lg:text-5xl">Search Result</Title48>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <Title18 className="text-base md:text-lg">
          Showing {pagesVisited + 1}-
          {Math.min(pagesVisited + itemsPerPage, FeaturedData.length)} of{" "}
          {FeaturedData.length} results
        </Title18>
        <SaveSearch />
      </div>

      <div className="flex flex-col gap-5">
        {displayItems.map((item, index) => {
          const [localThumbsSwiper, setLocalThumbsSwiper] = useState(null);

          return (
            <div key={index} className="bg-[#DFDFDF] rounded-3xl p-4 md:p-6 lg:p-8">
              <div className="flex flex-col xl:flex-row w-full gap-6">
                {/* Image Gallery Section - Now takes full width in column layout */}
                <div className="w-full xl:w-[55%]">
                  <div className="flex flex-col-reverse lg:flex-row-reverse gap-1 h-full">
                    {/* Thumbnail Swiper */}
                    <div className="w-full lg:w-[20%]   lg:h-[320px]">
                      <Swiper
                        onSwiper={setLocalThumbsSwiper}
                        spaceBetween={10}
                        slidesPerView={3}

                        watchSlidesProgress
                        freeMode
                        className="h-full cursor-pointer"
                        modules={[Thumbs]}
                        breakpoints={{
                          // When the screen width is smaller than 768px (on small screens)
                          768: {
                            direction: 'horizontal',  // Change to horizontal for smaller screens
                            slidesPerView: 3,         // Keep 3 slides visible
                          },

                          1024: {
                            direction: 'vertical',  // Change to horizontal for smaller screens
                            slidesPerView: 3,         // Keep 3 slides visible
                          },
                        }}
                      >
                        {item?.img?.map((image) => (
                          <SwiperSlide key={image.id}>
                            <img
                              src={image.img}
                              alt={`Thumbnail ${image.id}`}
                              className="w-full h-full object-cover rounded-tr-md border hover:border-black"
                            />
                          </SwiperSlide>
                        ))}
                      </Swiper>
                      <div
                        className={`${item.featured ? "bg-banner2" : "bg-[#EAEAEA]"
                          } p-1 max-h-[90px] h-full flex items-center justify-center rounded-br-xl`}
                      >
                        {item.featured && (
                          <h1 className="text-base md:text-lg font-medium flex flex-col items-center gap-1">
                            <StarBlack /> Featured
                          </h1>
                        )}
                      </div>
                    </div>

                    {/* Main Swiper - Takes remaining width */}


                    <div className="w-full lg:w-[80%] relative">
                      <Swiper
                        navigation={{
                          nextEl: `.swiper-button-next-${index}`,
                          prevEl: `.swiper-button-prev-${index}`,
                        }}
                        modules={[Navigation, Pagination, Thumbs]}
                        thumbs={{ swiper: localThumbsSwiper }}
                        pagination={{
                          clickable: true,
                          el: `.swiper-pagination-${index}`,
                        }}
                        loop={false}
                        className="w-full h-[300px] sm:h-[350px] md:h-[320px]"
                      >
                        {item?.img?.map((image) => (
                          <SwiperSlide key={image.id}>
                            <img
                              src={image.img}
                              className="w-full h-full object-cover"
                              alt={`Horse ${image.id}`}
                            />
                          </SwiperSlide>
                        ))}
                        <div
                          className={`swiper-pagination-${index} !bottom-2`}
                        ></div>
                        <div
                          className={`swiper-button-next-${index} absolute top-1/2 right-0 z-10 cursor-pointer !text-black after:text-xl`}
                        ></div>
                        <div
                          className={`swiper-button-prev-${index} absolute top-1/2 left-0 z-10 cursor-pointer !text-black after:text-xl`}
                        ></div>
                      </Swiper>

                      <div
                        className={`${item?.featured ? "bg-banner2" : "bg-[#EAEAEA]"
                          } p-4 md:p-5 max-h-[90px] h-full flex flex-col rounded-bl-xl`}
                      >
                        <h1 className="text-xl md:text-2xl font-bold">
                          {item.price} USD
                        </h1>
                        <p className="text-[#4E4E4E] text-sm md:text-base">Guide Price</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Details Section */}
                <div className="w-full xl:w-[45%] min-w-0">
                  <div className="mt-3.5 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <LocationIcon />
                        <Title18 className="truncate">{item.location}</Title18>
                      </div>
                    </div>
                    <Title30 className="text-xl md:text-2xl lg:text-3xl truncate">{item.name}</Title30>
                    <Title18 className="flex flex-wrap items-center gap-1.5 text-base md:text-lg">
                      <span className="truncate">{item.category}</span>,
                      <span className="truncate">{item.age}</span>,
                      <span className="truncate">{item.height}</span>,
                      <span className="truncate">{item.color}</span>
                    </Title18>
                    <p className="text-secondary text-sm md:text-base line-clamp-3">
                      {item.description}
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-between w-full gap-3 mt-4">
                      <Link
                        to='/proffesional-details'
                        className="bg-black text-white px-6 sm:px-8 md:px-12 py-2 rounded-full text-sm md:text-base w-full sm:w-auto text-center"
                      >
                        View Details
                      </Link>
                      <button className="flex gap-1 text-black bg-[#F5F5F5] justify-center items-center px-4 py-2 font-medium rounded-full text-sm md:text-base w-full sm:w-auto">
                        <BlackHeart />
                        Save
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Pagination */}
      <div className="flex mt-10 justify-center">
        <ReactPaginate
          breakLabel="..."
          nextLabel={<ChevronsRight className="w-5 h-5" />}
          previousLabel={<ChevronsLeft className="w-5 h-5" />}
          pageCount={pageCount}
          pageRangeDisplayed={3}
          marginPagesDisplayed={1}
          onPageChange={changePage}
          containerClassName="flex items-center gap-1 md:gap-3 flex-wrap justify-center"
          previousClassName="px-2 md:px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-black rounded-md cursor-pointer"
          nextClassName="px-2 md:px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-black rounded-md cursor-pointer"
          activeLinkClassName="font-bold bg-black rounded-lg text-white border-none"
          disabledClassName="bg-none cursor-not-allowed opacity-50"
          breakClassName="px-2 md:px-4 py-2 text-sm font-medium text-gray-700"
          pageLinkClassName="w-8 h-8 md:w-10 md:h-10 border border-primary flex justify-center items-center text-primary rounded-lg text-sm md:text-base"
        />
      </div>
    </div>
  );
};

export default HorseCardSection;